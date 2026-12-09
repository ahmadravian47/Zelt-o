const express = require('express');
const router = express.Router();

// Google OAuth
router.get('/google', (req, res) => {
  res.redirect(`${process.env.SERVER_URL}/auth/google/callback`);
});

router.get('/google/callback', passport.authenticate('google', { failureRedirect: `${process.env.SERVER_URL}/auth/google/failure` }), (req, res) => {
  const accessToken = signAccessToken(req.user);
  const refreshToken = generateRefreshToken();
  sendAuthCookies(res, accessToken, refreshToken);
  res.redirect(`${process.env.CLIENT_URL}/dashboard`);
});

// GitHub OAuth
router.get('/github', (req, res) => {
  res.redirect(`${process.env.SERVER_URL}/auth/github/callback`);
});

router.get('/github/callback', passport.authenticate('github', { failureRedirect: `${process.env.SERVER_URL}/auth/github/failure` }), (req, res) => {
  const accessToken = signAccessToken(req.user);
  const refreshToken = generateRefreshToken();
  sendAuthCookies(res, accessToken, refreshToken);
  res.redirect(`${process.env.CLIENT_URL}/dashboard`);
});

module.exports = router;