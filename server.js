// StaffHub server
// This is now production-ready! 🚀
const express = require('express');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/', (req, res) => {
  console.log('🏠 homepage hit');
  res.send('StaffHub API');
});

app.get('/health', (req, res) => {
  res.json({ ok: true, service: 'staffhub-app' });
});

app.listen(PORT, () => {
  console.log('✅ server listening on ' + PORT);
});
