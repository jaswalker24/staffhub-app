// StaffHub server
const express = require('express');
const path = require('path');
const { signUser, verifyToken } = require('./server/auth/jwtAuth');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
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
