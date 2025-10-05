const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { db, init } = require('../db');
init();

router.get('/', auth(['admin']), async (req, res) => { await db.read(); res.json(db.data.users.map(u=>({ id:u.id, name:u.name, email:u.email, role:u.role }))); });
router.get('/:id', auth(), async (req, res) => { await db.read(); const u = db.data.users.find(x=>x.id===req.params.id); if(!u) return res.status(404).json({error:'Not found'}); if(req.user.role!=='admin' && req.user.id!==u.id) return res.status(403).json({error:'Forbidden'}); res.json({id:u.id,name:u.name,email:u.email,role:u.role}); });
module.exports = router;
