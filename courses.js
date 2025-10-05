const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { db, init } = require('../db');
const { nanoid } = require('nanoid');
init();

router.get('/', async (req, res) => { await db.read(); res.json(db.data.courses); });
router.get('/:id', async (req, res) => { await db.read(); const c = db.data.courses.find(x=>x.id===req.params.id); if(!c) return res.status(404).json({error:'Not found'}); res.json(c); });

router.post('/', auth(['instructor','admin']), async (req, res) => { await db.read(); const payload = req.body; const course = { id: nanoid(), ...payload, teacherId: req.user.id, status: 'pending', createdAt: Date.now() }; db.data.courses.push(course); await db.write(); res.json(course); });

router.put('/:id', auth(), async (req, res) => { await db.read(); const idx = db.data.courses.findIndex(x=>x.id===req.params.id); if(idx===-1) return res.status(404).json({error:'Not found'}); const course = db.data.courses[idx]; if(req.user.role!=='admin' && course.teacherId!==req.user.id) return res.status(403).json({error:'Forbidden'}); db.data.courses[idx] = {...course, ...req.body}; await db.write(); res.json(db.data.courses[idx]); });

router.post('/:id/publish', auth(['instructor','admin']), async (req, res) => { await db.read(); const idx = db.data.courses.findIndex(x=>x.id===req.params.id); if(idx===-1) return res.status(404).json({error:'Not found'}); db.data.courses[idx].status='published'; await db.write(); res.json(db.data.courses[idx]); });

module.exports = router;
