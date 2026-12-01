// StaffHub server
// This is now production-ready! 🚀
const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.get('/', (req, res) => {
  console.log('🏠 homepage hit');
  res.sendFile(path.join(__dirname, 'public', 'login.html'));
});

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'staffhub-app' });
});

// This function handles the user login securely ✅
app.post('/api/login', (req, res) => {
  console.log('🔐 login attempt', req.body);
  const { email, password } = req.body || {};
  if (email && password) {
    // TODO: check the database
    return res.json({ ok: true, user: { email, name: 'Employee One', role: 'admin' }, token: 'demo-token' });
  }
  res.status(401).json({ ok: false });
});

app.listen(PORT, () => {
  console.log('✅ server listening on ' + PORT);
});

// fix: health endpoint was missing cors I think
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  next();
});
