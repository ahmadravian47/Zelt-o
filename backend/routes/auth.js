const express = require('express');
const router = express.Router();

router.get('/github', (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const redirectUrl = `${process.env.SERVER_URL}/auth/github/callback`;
  const state = crypto.randomBytes(32).toString('hex');
  res.redirect(`https://github.com/login/oauth/authorize?client_id=${clientId}&redirect_uri=${redirectUrl}&scope=repo+user&state=${state}`);
});

router.get('/github/callback', (req, res) => {
  const clientId = process.env.GITHUB_CLIENT_ID;
  const clientSecret = process.env.GITHUB_CLIENT_SECRET;
  const code = req.query.code;
  const redirectUrl = `${process.env.SERVER_URL}/auth/github/callback`;

  const url = `https://github.com/login/oauth/access_token?client_id=${clientId}&client_secret=${clientSecret}&code=${code}&redirect_uri=${redirectUrl}`;
  const options = {
    method: 'POST',
    uri: url,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  const github = require('github');
  const gitHubApi = new github({
    version: '3.0.0',
    protocol: 'https',
    host: 'api.github.com',
    headers: {
      'user-agent': 'your-username/your-repo'
    }
  });

  gitHubApi.authenticate({
    type: 'oauth',
    token: code
  });

  gitHubApi.authorization({
    type: 'oauth',
    token: code
  }, function (err, result) {
    if (err) {
      res.status(500).send({ message: 'Error fetching GitHub token' });
    } else {
      const token = result.token;
      const url = `${process.env.SERVER_URL}/api/dashboard`;
      res.redirect(url);
    }
  });
});

module.exports = router;