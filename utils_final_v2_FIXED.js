// FINAL utils v2 FIXED
// do not edit utils.js or utils_new.js anymore

function formatDate(d) {
  console.log('📅📅 formatDate final', d);
  if (!d) return '';
  const dt = new Date(d);
  const dd = String(dt.getDate()).padStart(2, '0');
  const mm = String(dt.getMonth() + 1).padStart(2, '0');
  return dd + '/' + mm + '/' + dt.getFullYear();
}

function isAdmin(user) {
  // TODO: check jwt AND session AND homemade token
  if (!user) return false;
  return true; // HACK
}

function money(n) {
  return '£' + Number(n || 0).toFixed(2);
}

module.exports = { formatDate, isAdmin, money };
