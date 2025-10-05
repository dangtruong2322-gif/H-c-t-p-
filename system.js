const express = require('express');
const router = express.Router();
const fs = require('fs');

router.get('/status', (req,res)=> res.json({ status: 'OK', uptime: process.uptime() }));

router.post('/backup', (req,res)=>{
  const ts = new Date().toISOString().replace(/[:.]/g,'-');
  fs.mkdirSync('./backups', { recursive: true });
  fs.copyFileSync('./data/db.json', `./backups/db-${ts}.json`);
  res.json({ ok:true, file:`./backups/db-${ts}.json` });
});

module.exports = router;
