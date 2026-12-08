const express = require('express');
const router = express.Router();

router.get('/github', (req, res) => {
  res.json({ success: true });
});

router.get('/github/callback', (req, res) => {
  res.json({ success: true });
});

module.exports = router;