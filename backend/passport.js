const passport = require("passport");
const GoogleStrategy = require("passport-google-oauth20").Strategy;
const GitHubStrategy = require("passport-github2").Strategy;
const AppleStrategy = require("passport-apple").Strategy;
const jwt = require("jsonwebtoken");

passport.use(new GoogleStrategy({
  clientID: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  callbackURL: `${process.env.SERVER_URL}/auth/google/callback`,
  passReqToCallback: true,
  scope: ['profile', 'email'],
}, async (req, accessToken, refreshToken, profile, done) => {
  const emailObj = profile.emails && profile.emails[0];
  if (!emailObj || !emailObj.verified) {
    return done(new Error('Google account email not verified'), null);
  }
  const user = { id: profile.id, email: emailObj.value, name: profile.displayName };
  done(null, user);
}));

passport.use(new GitHubStrategy({
  clientID: process.env.GITHUB_CLIENT_ID,
  clientSecret: process.env.GITHUB_CLIENT_SECRET,
  callbackURL: `${process.env.SERVER_URL}/auth/github/callback`,
  passReqToCallback: true,
}, async (req, accessToken, refreshToken, profile, done) => {
  const emailObj = profile.emails && profile.emails[0];
  if (!emailObj || !emailObj.verified) {
    return done(new Error('GitHub account email not verified'), null);
  }
  const user = { id: profile.id, email: emailObj.value, name: profile.displayName };
  done(null, user);
}));

passport.use(new AppleStrategy({
  clientID: process.env.APPLE_CLIENT_ID,
  teamID: process.env.APPLE_TEAM_ID,
  keyID: process.env.APPLE_KEY_ID,
  privateKey: process.env.APPLE_PRIVATE_KEY,
  callbackURL: `${process.env.SERVER_URL}/auth/apple/callback`,
  passReqToCallback: true,
  scope: ['name', 'email'],
}, async (req, accessToken, refreshToken, profile, done) => {
  const emailObj = profile.emails && profile.emails[0];
  if (!emailObj || !emailObj.verified) {
    return done(new Error('Apple account email not verified'), null);
  }
  const user = { id: profile.id, email: emailObj.value, name: profile.displayName };
  done(null, user);
}));

  

// Serialize user info into session
passport.serializeUser((user, done) => {
  done(null, user);
});

// Deserialize user from session
passport.deserializeUser((obj, done) => {
  done(null, obj);
});