const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { db, init } = require('../db');
const { nanoid } = require('nanoid');
init();

router.post('/register', async (req, res) => {
  const { name, email, password, role='student' } = req.body;
  if (!email || !password) return res.status(400).json({ error: 'Email/password required' });
  await db.read();
  if (db.data.users.find(u=>u.email===email)) return res.status(400).json({ error: 'Email exists' });
  const hash = await bcrypt.hash(password, 10);
  const user = { id: nanoid(), name, email, password: hash, role, createdAt: Date.now() };
  db.data.users.push(user);
  await db.write();
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'devsecret');
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  await db.read();
  const user = db.data.users.find(u=>u.email===email);
  if (!user) return res.status(400).json({ error: 'Invalid credentials' });
  const ok = await bcrypt.compare(password, user.password);
  if (!ok) return res.status(400).json({ error: 'Invalid credentials' });
  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET || 'devsecret');
  res.json({ token, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
});

module.exports = router;
