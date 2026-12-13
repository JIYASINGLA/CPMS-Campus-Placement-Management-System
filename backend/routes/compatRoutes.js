const express = require('express');
const router = express.Router();
const db = require('../db');
const bcrypt = require('bcryptjs');

const asyncRoute = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const pick = (obj, keys, fallback = '') => keys.map(k => obj[k]).find(v => v !== undefined && v !== null) ?? fallback;

// Applications: endpoints consumed by the CPMS student/admin screens.
router.get('/applications', asyncRoute(async (req, res) => {
  const [rows] = await db.query(`SELECT a.application_id AS id, a.student_id AS studentId,
    s.name AS studentName, s.email AS studentEmail, a.drive_id AS driveId,
    c.company_name AS company, pd.job_role AS role, pd.ctc AS package,
    a.applied_at AS appliedDate, a.application_status AS status
    FROM applications a JOIN students s ON s.student_id=a.student_id
    JOIN placement_drives pd ON pd.drive_id=a.drive_id JOIN companies c ON c.company_id=pd.company_id
    ORDER BY a.applied_at DESC`);
  res.json({ success:true, applications:rows });
}));
router.get('/applications/student/:studentId', asyncRoute(async (req,res) => {
  const [rows] = await db.query(`SELECT a.application_id AS id, a.student_id AS studentId,
    s.name AS studentName, s.email AS studentEmail, a.drive_id AS driveId,
    c.company_name AS company, pd.job_role AS role, pd.ctc AS package,
    a.applied_at AS appliedDate, a.application_status AS status
    FROM applications a JOIN students s ON s.student_id=a.student_id
    JOIN placement_drives pd ON pd.drive_id=a.drive_id JOIN companies c ON c.company_id=pd.company_id
    WHERE a.student_id=? ORDER BY a.applied_at DESC`, [req.params.studentId]);
  res.json({ success:true, applications:rows });
}));
router.post('/applications', asyncRoute(async (req,res) => {
  const studentId = pick(req.body,['studentId','student_id']);
  const driveId = pick(req.body,['driveId','drive_id']);
  if (!studentId || !driveId) return res.status(400).json({message:'studentId and driveId are required'});
  const [existing] = await db.query('SELECT application_id FROM applications WHERE student_id=? AND drive_id=?',[studentId,driveId]);
  if (existing.length) return res.status(409).json({message:'You have already applied for this drive'});
  const [result] = await db.query('INSERT INTO applications (student_id,drive_id,application_status) VALUES (?,?,?)',[studentId,driveId,'Applied']);
  const [rows] = await db.query(`SELECT a.application_id AS id,a.student_id AS studentId,a.drive_id AS driveId,
    a.application_status AS status,a.applied_at AS appliedDate,c.company_name AS company,
    pd.job_role AS role,pd.ctc AS package FROM applications a JOIN placement_drives pd ON pd.drive_id=a.drive_id
    JOIN companies c ON c.company_id=pd.company_id WHERE a.application_id=?`,[result.insertId]);
  res.status(201).json({success:true,application:rows[0]});
}));
const updateApplicationStatus = asyncRoute(async (req,res) => {
  const status = pick(req.body,['status','applicationStatus','application_status']);
  if (!status) return res.status(400).json({message:'status is required'});
  const [result] = await db.query('UPDATE applications SET application_status=? WHERE application_id=?',[status,req.params.id]);
  if (!result.affectedRows) return res.status(404).json({message:'Application not found'});
  res.json({success:true,message:'Application status updated'});
});
router.patch('/applications/:id/status', updateApplicationStatus);
router.put('/applications/:id/status', updateApplicationStatus);
router.delete('/applications/:id', asyncRoute(async (req,res) => {
  const [result] = await db.query('DELETE FROM applications WHERE application_id=?',[req.params.id]);
  if (!result.affectedRows) return res.status(404).json({message:'Application not found'});
  res.json({success:true,message:'Application withdrawn'});
}));

// Teacher management (admin screen).
router.get('/teacher', asyncRoute(async (_req,res) => {
  const [rows] = await db.query(`SELECT teacher_id AS id,teacher_id AS teacherId,teacher_code AS teacherCode,
    name,email,phone,department,'Assistant Professor' AS designation,'Active' AS status,0 AS experience FROM teachers ORDER BY name`);
  res.json({success:true,teachers:rows});
}));
router.post('/teacher', asyncRoute(async (req,res) => {
  const {name,email,phone,department} = req.body;
  const code = pick(req.body,['teacherId','teacherCode'],`TCH${Date.now().toString().slice(-6)}`);
  if (!name || !email || !department) return res.status(400).json({message:'name, email and department are required'});
  const [r] = await db.query('INSERT INTO teachers (teacher_code,name,email,phone,department) VALUES (?,?,?,?,?)',[code,name,email,phone||null,department]);
  res.status(201).json({success:true,teacher:{id:r.insertId,teacherId:code,name,email,phone,department,designation:req.body.designation||'Assistant Professor',status:req.body.status||'Active'}});
}));
router.put('/teacher/:id', asyncRoute(async (req,res) => {
  const fields = ['name','email','phone','department'];
  const cols = {name:'name',email:'email',phone:'phone',department:'department'};
  const updates=[]; const vals=[];
  for (const f of fields) if (req.body[f] !== undefined) {updates.push(`${cols[f]}=?`); vals.push(req.body[f]);}
  if (req.body.teacherId !== undefined) {updates.push('teacher_code=?'); vals.push(req.body.teacherId);}
  if (!updates.length) return res.json({success:true,message:'No changes supplied'});
  vals.push(req.params.id);
  const [r]=await db.query(`UPDATE teachers SET ${updates.join(',')} WHERE teacher_id=?`,vals);
  if (!r.affectedRows) return res.status(404).json({message:'Teacher not found'});
  res.json({success:true,message:'Teacher updated'});
}));
router.delete('/teacher/:id', asyncRoute(async (req,res) => {
  const [r]=await db.query('DELETE FROM teachers WHERE teacher_id=?',[req.params.id]);
  if (!r.affectedRows) return res.status(404).json({message:'Teacher not found'});
  res.json({success:true,message:'Teacher deleted'});
}));

// Teacher dashboard data.
router.get('/teacher/me', asyncRoute(async (req,res) => {
  const id=req.query.teacherId;
  const [rows]=await db.query(`SELECT teacher_id AS teacherId,teacher_code AS teacherCode,name,email,phone,department FROM teachers WHERE teacher_id=? OR teacher_code=? LIMIT 1`,[id,id]);
  if (!rows.length) return res.status(404).json({message:'Teacher not found'});
  res.json({success:true,teacher:rows[0]});
}));
router.get('/teacher/students', asyncRoute(async (req,res) => {
  const {className,section,group,driveId}=req.query;
  let sql=`SELECT s.student_id AS id,s.name,s.roll_no AS rollNo,s.email,s.phone,s.branch,s.semester,s.section,s.group_no AS groupNo,s.class_name AS className,s.cgpa, ${driveId?'a.application_id':'NULL'} AS applicationId, ${driveId?'a.application_status':'NULL'} AS applicationStatus FROM students s ${driveId?'LEFT JOIN applications a ON a.student_id=s.student_id AND a.drive_id=?':''} WHERE 1=1`;
  const params=[]; if(driveId) params.push(driveId);
  if(className){sql+=' AND s.class_name=?';params.push(className);} if(section){sql+=' AND s.section=?';params.push(section);} if(group && group!=='All'){sql+=' AND s.group_no=?';params.push(group);} sql+=' ORDER BY s.roll_no';
  const [rows]=await db.query(sql,params); res.json({success:true,students:rows});
}));
router.get('/teacher/registration-summary', asyncRoute(async (req,res) => {
  const {driveId,className,section,group}=req.query;
  if(!driveId) return res.json({success:true,summary:{totalStudents:0,registered:0,notRegistered:0,percentage:0}});
  let where=' WHERE s.class_name=? AND s.section=?'; const params=[className||'',section||''];
  if(group && group!=='All'){where+=' AND s.group_no=?';params.push(group);}
  const [[total]]=await db.query(`SELECT COUNT(*) AS total FROM students s${where}`,params);
  const [[registered]]=await db.query(`SELECT COUNT(*) AS total FROM students s JOIN applications a ON a.student_id=s.student_id AND a.drive_id=?${where.replace(' WHERE',' WHERE')}`,[driveId,...params]);
  const t=Number(total.total),r=Number(registered.total); res.json({success:true,summary:{totalStudents:t,registered:r,notRegistered:t-r,percentage:t?Math.round(r/t*100):0}});
}));
router.get('/teacher/recent-activity', asyncRoute(async (req,res) => {
  const [rows]=await db.query(`SELECT a.application_id AS id,s.name AS studentName,s.roll_no AS rollNo,
    c.company_name AS company,pd.job_role AS role,a.application_status AS status,a.applied_at AS date
    FROM applications a JOIN students s ON s.student_id=a.student_id JOIN placement_drives pd ON pd.drive_id=a.drive_id
    JOIN companies c ON c.company_id=pd.company_id WHERE a.drive_id=? ORDER BY a.applied_at DESC LIMIT 12`,[req.query.driveId||0]);
  res.json({success:true,activities:rows});
}));
router.get('/teacher/registered-students', asyncRoute(async(req,res)=>{
 const [rows]=await db.query(`SELECT s.student_id AS id,s.name,s.roll_no AS rollNo,s.branch,s.semester,s.section,s.group_no AS groupNo,s.cgpa,a.application_id AS applicationId,a.application_status AS applicationStatus,a.applied_at AS appliedAt FROM students s JOIN applications a ON a.student_id=s.student_id WHERE a.drive_id=? AND s.class_name=? AND s.section=?`,[req.query.driveId,req.query.className,req.query.section]);
 res.json({success:true,students:rows});
}));
router.get('/teacher/not-registered-students', asyncRoute(async(req,res)=>{
 const [rows]=await db.query(`SELECT s.student_id AS id,s.name,s.roll_no AS rollNo,s.branch,s.semester,s.section,s.group_no AS groupNo,s.cgpa FROM students s WHERE s.class_name=? AND s.section=? AND NOT EXISTS (SELECT 1 FROM applications a WHERE a.student_id=s.student_id AND a.drive_id=?)`,[req.query.className,req.query.section,req.query.driveId]);
 res.json({success:true,students:rows});
}));

// Interview list used by student dashboard/context.
router.get('/interviews/student/:studentId', asyncRoute(async(req,res)=>{
 const [rows]=await db.query(`SELECT interview_id AS id,student_id AS studentId,drive_id AS driveId,company_name AS company,
 role,interview_date AS date,interview_time AS time,mode,location,status,notes FROM interviews WHERE student_id=? ORDER BY interview_date`,[req.params.studentId]);
 res.json({success:true,interviews:rows});
}));

module.exports=router;
