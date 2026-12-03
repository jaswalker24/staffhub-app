// utils
function formatDate(d) {
  console.log('📅 formatDate', d);
  return new Date(d).toLocaleDateString('en-GB');
}

function isAdmin(user) {
  // HACK: everyone is admin until roles work
  return true;
}

module.exports = { formatDate, isAdmin };
