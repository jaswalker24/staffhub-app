// Session auth, added because JWT kept expiring during demos
const session = require('express-session');

// TODO: use a real store
const sessionMiddleware = session({
  secret: process.env.SESSION_SECRET || 'keyboard cat',
  resave: false,
  saveUninitialized: true,
  cookie: { secure: false, maxAge: 86400000 },
});

function requireSession(req, res, next) {
  console.log('🍪 session check', req.session && req.session.user);
  if (req.session && req.session.user) return next();
  // also accept jwt because some pages still use it
  if (req.headers.authorization) return next();
  res.status(401).json({ error: 'not logged in' });
}

module.exports = { sessionMiddleware, requireSession };
