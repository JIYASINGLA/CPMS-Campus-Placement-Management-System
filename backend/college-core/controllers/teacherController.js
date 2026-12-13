import bcrypt from "bcrypt";
import query from "../utils/dbQuery.js";

const teacherProfile = async (userId) => {
  const rows = await query(
    `SELECT tp.id AS teacherId, tp.teacher_code AS teacherCode,
            tp.full_name AS name, tp.department,
            u.email
     FROM teacher_profiles tp JOIN users u ON u.id=tp.user_id
     WHERE tp.user_id=?`, [userId]
  );
  if (!rows.length) return null;
  const assignments = await query(
    `SELECT class_name AS className, section, group_no AS groupNo, semester
     FROM mentor_assignments WHERE teacher_id=? ORDER BY class_name,section,group_no`,
    [rows[0].teacherId]
  );
  return { ...rows[0], assignments };
};

const scopeForTeacher = async (userId, requested) => {
  const profile = await teacherProfile(userId);
  if (!profile) return { profile: null, scopes: [] };
  const scopes = profile.assignments.filter(a =>
    a.className === requested.className &&
    a.section === requested.section &&
    (a.groupNo === "All" || a.groupNo === requested.group)
  );
  return { profile, scopes };
};

export const getTeacherMe = async (req,res) => {
  try {
    const teacher = await teacherProfile(req.user.id);
    if (!teacher) return res.status(404).json({success:false,message:"Mentor profile is not configured. Ask the TPO to create your mentor account."});
    res.json({success:true,teacher});
  } catch(e) { console.error("getTeacherMe",e); res.status(500).json({success:false,message:"Unable to load mentor profile"}); }
};

export const getTeacherDrives = async (req,res) => {
  try {
    const drives = await query(
      `SELECT id, company_name, job_role, package_lpa, deadline, min_cgpa,
              min_tenth, min_twelfth, max_backlogs, status, location
       FROM placement_drives WHERE status='ACTIVE' ORDER BY deadline ASC`
    );
    res.json({success:true,drives});
  } catch(e) { console.error("getTeacherDrives",e); res.status(500).json({success:false,message:"Unable to load placement drives"}); }
};

export const getTeacherStudents = async (req,res) => {
  try {
    const { className, section, group="All", driveId } = req.query;
    if (!className || !section) return res.status(400).json({success:false,message:"Class and section are required"});
    const {profile,scopes}=await scopeForTeacher(req.user.id,{className,section,group});
    if (!profile) return res.status(403).json({success:false,message:"Mentor account is not configured"});
    if (!scopes.length) return res.status(403).json({success:false,message:"You are not assigned to this class, section or group"});
    const values=[className,section];
    let groupSql="";
    if(group!=="All") { groupSql=" AND COALESCE(sp.group_no,a.group_no,'')=?"; values.push(group); }
    let driveJoin="";
    let driveSelect="'NOT_SELECTED' AS applicationStatus, 0 AS registered, 0 AS eligible";
    if(driveId) {
      driveJoin=`LEFT JOIN applications ap ON ap.student_id=sp.id AND ap.drive_id=?
                 LEFT JOIN drive_eligibility de ON de.student_id=sp.id AND de.drive_id=?`;
      values.unshift(Number(driveId),Number(driveId));
      driveSelect=`COALESCE(ap.status,'NOT_APPLIED') AS applicationStatus,
                   IF(ap.id IS NULL,0,1) AS registered, IF(de.id IS NULL,0,1) AS eligible`;
    }
    const students=await query(
      `SELECT a.id AS authorizedStudentId, sp.id AS studentId,
              COALESCE(sp.full_name,a.name) AS name,
              COALESCE(sp.roll_no,a.roll_no) AS rollNo,
              a.email, COALESCE(sp.class_name,a.class_name,sp.course) AS className,
              COALESCE(sp.branch,a.branch) AS branch,
              COALESCE(sp.section,a.section) AS section,
              COALESCE(sp.group_no,a.group_no) AS groupNo,
              COALESCE(sp.semester,a.semester) AS semester,
              IF(u.id IS NULL,0,1) AS accountRegistered,
              IF(sp.profile_completed=1,1,0) AS profileCompleted,
              sp.cgpa, sp.tenth_percentage, sp.twelfth_percentage, sp.active_backlogs AS activeBacklogs,
              ${driveSelect}
       FROM authorized_students a
       LEFT JOIN users u ON u.email=a.email
       LEFT JOIN student_profiles sp ON sp.user_id=u.id
       ${driveJoin}
       WHERE COALESCE(sp.class_name,a.class_name,sp.course)=? AND COALESCE(sp.section,a.section)=? ${groupSql}
       ORDER BY COALESCE(sp.roll_no,a.roll_no)`, values
    );
    let drive = null;
    let eligibleBranches = [];
    if (driveId) {
      const driveRows = await query(
        `SELECT min_tenth,min_twelfth,min_cgpa,max_backlogs FROM placement_drives WHERE id=?`,
        [Number(driveId)]
      );
      drive = driveRows[0] || null;
      eligibleBranches = (await query(`SELECT branch FROM drive_branches WHERE drive_id=?`, [Number(driveId)])).map(x=>String(x.branch).toUpperCase());
    }
    const normalized = students.map(s => {
      const eligible = Boolean(s.eligible);
      let eligibilityReason = eligible ? "Meets drive criteria" : "Not eligible for this drive";
      if (driveId && !eligible) {
        if (!s.accountRegistered || !s.profileCompleted) eligibilityReason = "Student must register and complete the CPMS profile";
        else if (eligibleBranches.length && !eligibleBranches.includes(String(s.branch||"").toUpperCase())) eligibilityReason = "Branch is not included in this drive";
        else if (drive && Number(s.tenth_percentage||0) < Number(drive.min_tenth||0)) eligibilityReason = `Class 10 marks below ${drive.min_tenth}%`;
        else if (drive && Number(s.twelfth_percentage||0) < Number(drive.min_twelfth||0)) eligibilityReason = `Class 12 marks below ${drive.min_twelfth}%`;
        else if (drive && Number(s.cgpa||0) < Number(drive.min_cgpa||0)) eligibilityReason = `CGPA below ${drive.min_cgpa}`;
        else if (drive && Number(s.activeBacklogs||0) > Number(drive.max_backlogs||0)) eligibilityReason = `Active backlogs exceed ${drive.max_backlogs}`;
        else if (!s.studentId) eligibilityReason = "Student has not created a CPMS account";
      }
      return {...s,registered:Boolean(s.registered),eligible,eligibilityReason,
        accountRegistered:Boolean(s.accountRegistered),profileCompleted:Boolean(s.profileCompleted)};
    });
    res.json({success:true,students:normalized});
  } catch(e) { console.error("getTeacherStudents",e); res.status(500).json({success:false,message:"Unable to load class students"}); }
};

export const getTeacherSummary = async (req,res) => {
  try {
    const {className,section,group="All",driveId}=req.query;
    if(!driveId) return res.json({success:true,summary:{totalStudents:0,registered:0,notRegistered:0,eligible:0,notEligible:0,percentage:0}});
    const {profile,scopes}=await scopeForTeacher(req.user.id,{className,section,group});
    if(!profile || !scopes.length) return res.status(403).json({success:false,message:"You are not assigned to this class, section or group"});
    const params=[className,section,Number(driveId)]; let groupSql="";
    if(group!=="All") {groupSql=" AND COALESCE(sp.group_no,a.group_no,'')=?";params.push(group);}
    const rows=await query(
      `SELECT COUNT(*) totalStudents,
       SUM(CASE WHEN ap.id IS NOT NULL THEN 1 ELSE 0 END) registered,
       SUM(CASE WHEN de.id IS NOT NULL THEN 1 ELSE 0 END) eligible
       FROM authorized_students a
       LEFT JOIN users u ON u.email=a.email
       LEFT JOIN student_profiles sp ON sp.user_id=u.id
       LEFT JOIN applications ap ON ap.student_id=sp.id AND ap.drive_id=?
       LEFT JOIN drive_eligibility de ON de.student_id=sp.id AND de.drive_id=?
       WHERE COALESCE(sp.class_name,a.class_name,sp.course)=? AND COALESCE(sp.section,a.section)=? ${groupSql}`,
      [Number(driveId),Number(driveId),className,section,...(group!=="All"?[group]:[])]
    );
    const r=rows[0]||{}; const total=Number(r.totalStudents||0), registered=Number(r.registered||0), eligible=Number(r.eligible||0);
    res.json({success:true,summary:{totalStudents:total,registered,notRegistered:Math.max(0,total-registered),eligible,notEligible:Math.max(0,total-eligible),percentage:total?Number((registered/total*100).toFixed(1)):0}});
  } catch(e) {console.error("getTeacherSummary",e);res.status(500).json({success:false,message:"Unable to calculate registration summary"});}
};

export const getTeacherActivity = async (req,res) => {
  try {
    const {className,section,group="All",driveId}=req.query;
    const {profile,scopes}=await scopeForTeacher(req.user.id,{className,section,group});
    if(!profile || !scopes.length) return res.status(403).json({success:false,message:"You are not assigned to this class, section or group"});
    const values=[Number(driveId),className,section]; let groupSql="";
    if(group!=="All"){groupSql=" AND COALESCE(sp.group_no,a.group_no,'')=?";values.push(group);}
    const activities=await query(
      `SELECT ap.id, COALESCE(sp.full_name,a.name) studentName,
              a.roll_no rollNo, pd.company_name companyName,
              ap.status, ap.applied_at activityAt
       FROM applications ap JOIN student_profiles sp ON sp.id=ap.student_id
       JOIN users u ON u.id=sp.user_id JOIN authorized_students a ON a.email=u.email
       JOIN placement_drives pd ON pd.id=ap.drive_id
       WHERE ap.drive_id=? AND COALESCE(sp.class_name,a.class_name,sp.course)=? AND COALESCE(sp.section,a.section)=? ${groupSql}
       ORDER BY ap.applied_at DESC LIMIT 20`,values
    );
    res.json({success:true,activities});
  } catch(e){console.error("getTeacherActivity",e);res.status(500).json({success:false,message:"Unable to load recent activity"});}
};

// TPO-only endpoint: create a mentor login and assign their class scope.
export const createMentor = async (req,res) => {
  try {
    const {name,email,password,teacherCode,department,className,section,group="All",semester}=req.body;
    if(!name||!email||!password||!className||!section) return res.status(400).json({success:false,message:"Name, email, password, class and section are required"});
    if(String(password).length<8) return res.status(400).json({success:false,message:"Mentor password must be at least 8 characters"});
    const normalized=String(email).trim().toLowerCase();
    const existing=await query("SELECT id FROM users WHERE email=?",[normalized]);
    if(existing.length) return res.status(409).json({success:false,message:"An account with this email already exists"});
    const hash=await bcrypt.hash(password,10);
    const result=await query("INSERT INTO users(email,password,role) VALUES(?,?,'TEACHER')",[normalized,hash]);
    const tp=await query("INSERT INTO teacher_profiles(user_id,teacher_code,full_name,department) VALUES(?,?,?,?)",[result.insertId,teacherCode||null,name,department||null]);
    await query("INSERT INTO mentor_assignments(teacher_id,class_name,section,group_no,semester) VALUES(?,?,?,?,?)",[tp.insertId,className,section,group,semester||null]);
    res.status(201).json({success:true,message:"Mentor account and class assignment created",mentorId:tp.insertId});
  } catch(e){console.error("createMentor",e);res.status(500).json({success:false,message:"Unable to create mentor"});}
};


export const listMentors = async (req,res) => {
  try {
    const mentors=await query(
      `SELECT tp.id AS id,tp.teacher_code AS teacherId,tp.full_name AS name,
              tp.department,u.email,ma.class_name AS className,ma.section,
              ma.group_no AS groupNo,ma.semester
       FROM teacher_profiles tp JOIN users u ON u.id=tp.user_id
       LEFT JOIN mentor_assignments ma ON ma.teacher_id=tp.id
       ORDER BY tp.full_name,ma.class_name,ma.section,ma.group_no`
    );
    res.json({success:true,mentors});
  } catch(e){console.error("listMentors",e);res.status(500).json({success:false,message:"Unable to load mentors"});}
};
