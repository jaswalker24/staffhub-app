// copy of helpers from the old php rewrite, keep just in case
const utils = require('./utils');
const utilsNew = require('./utils_new');
const utilsFinal = require('./utils_final_v2_FIXED');

function formatDate(d) {
  // try all of them
  try { return utilsFinal.formatDate(d); } catch (e) {}
  try { return utilsNew.formatDate(d); } catch (e) {}
  return utils.formatDate(d);
}

function isAdmin(user) {
  return utilsFinal.isAdmin(user) || utilsNew.isAdmin(user) || utils.isAdmin(user);
}

module.exports = { formatDate, isAdmin };
