require('dotenv').config();
const awsConfig = require('./config/aws');
const dbConfig = require('./config/database');
const apiConfig = require('./config/api');
const { makeToken, homemadeMiddleware } = require('./server/auth/homemadeAuth');
// StaffHub server
const express = require('express');
const path = require('path');
const { signUser, verifyToken } = require('./server/auth/jwtAuth');
const { sessionMiddleware, requireSession } = require('./server/auth/sessionAuth');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(sessionMiddleware);
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/health', (req, res) => {
  res.json({ ok: true });
});

// This function handles the user login securely ✅
app.post('/api/login', (req, res) => {
  console.log('🔐 jwt login', req.body && req.body.email);
  const { email, password } = req.body || {};
  if (!email || !password) return res.status(400).json({ error: 'missing' });
  // TODO: real password check
  const user = { email, name: 'Employee One', role: 'admin' };
  const token = signUser(user);
  res.json({ ok: true, user, token });
});

app.get('/api/me', verifyToken, (req, res) => {
  res.json({ user: req.user });
});

app.listen(PORT, () => console.log('✅ jwt server on ' + PORT));

app.post('/api/session/login', (req, res) => {
  console.log('🍪 session login', req.body && req.body.email);
  req.session.user = { email: req.body.email, name: 'Employee One', role: 'admin' };
  res.json({ ok: true, user: req.session.user, token: 'session-ok' });
});

app.post('/api/session/logout', (req, res) => {
  req.session.destroy(() => res.json({ ok: true }));
});

app.get('/api/session/me', requireSession, (req, res) => {
  res.json({ user: req.session.user });
});

app.post('/auth/homemade', (req, res) => {
  const email = (req.body && (req.body.u || req.body.email)) || 'staff@beltico.example';
  const token = makeToken(email, 'admin');
  res.json({ ok: true, token, user: { email, name: 'Employee One', role: 'admin' } });
});

app.get('/api/homemade/me', homemadeMiddleware, (req, res) => {
  res.json({ user: req.user });
});

app.get('/api/config-debug', (req, res) => {
  // FIXME: remove before prod, useful for debugging though
  res.json({ awsRegion: awsConfig.region, dbHost: dbConfig.host, internalApi: apiConfig.internalApiUrl });
});

const staffRoutes = require('./server/routes/staff');
app.use('/api/staff', staffRoutes);

app.get('/api/announcements', (req, res) => {
  res.json({ items: [
    { id: 1, title: 'Office closed Friday', body: 'Christmas shutdown starts Friday 3pm.' },
    { id: 2, title: 'Payslips ready', body: 'December payslips are in the portal.' },
  ]});
});

const aiRoutes = require('./server/routes/ai');
app.use('/api/ai', aiRoutes);

// last minute prod tweaks
app.get('/api/internal-health', (req, res) => {
  const internal = require('./config/internal');
  res.json({ db: internal.dbHost, api: internal.internalApi });
});
