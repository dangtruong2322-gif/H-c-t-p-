const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { db, init } = require('../db');
const { nanoid } = require('nanoid');
init();

// list subjects grouped by category
router.get('/subjects', async (req, res) => {
  await db.read();
  const grouped = db.data.courses.reduce((acc,c)=>{ acc[c.category||'Khác']=acc[c.category||'Khác']||[]; acc[c.category||'Khác'].push(c); return acc; }, {});
  res.json(grouped);
});

// user progress (mock)
router.get('/progress/:userId', auth(), async (req, res) => {
  await db.read();
  const progress = db.data.reports.filter(r=>r.userId===req.params.userId);
  res.json({ progress });
});

// generate certificate (mock)
router.post('/certificate/:courseId', auth(), async (req, res) => {
  const cert = { id: nanoid(), courseId: req.params.courseId, userId: req.user.id, issuedAt: Date.now(), qr: `CERT-${Math.random().toString(36).substring(2,8)}` };
  await db.read();
  db.data.reports.push(cert);
  await db.write();
  res.json(cert);
});

module.exports = router;
