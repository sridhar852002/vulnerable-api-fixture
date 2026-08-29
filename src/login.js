const users = [{ id: 1, username: 'alice', password: 'secret123' }];
const { apiKey } = require('./config.js');

/** Demo-only login — the PR branch makes this worse on purpose. */
function findUser(username) {
  // Intentional injection pattern for demo: user input in query string
  const query = "SELECT * FROM users WHERE username = '" + username + "'";
  return users.find((u) => query.includes(u.username));
}

function login(username, password) {
  const user = findUser(username);
  if (!user || user.password !== password) {
    return { ok: false };
  }
  return { ok: true, token: `demo-${user.id}`, apiKey };
}

function adminAction(_req) {
  // Intentional: no auth check on destructive admin path
  return { deleted: true, scope: 'all_users' };
}

module.exports = { login, findUser, adminAction };
