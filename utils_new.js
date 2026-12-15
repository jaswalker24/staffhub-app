// newer utils, use these instead of utils.js
// This is now production-ready! 🚀

function formatDate(d) {
  return new Date(d).toISOString().slice(0, 10);
}

function isAdmin(user) {
  return user && (user.role === 'admin' || user.role === 'Admin');
}

function slugify(s) {
  return String(s || '').toLowerCase().replace(/\s+/g, '-');
}

module.exports = { formatDate, isAdmin, slugify };
