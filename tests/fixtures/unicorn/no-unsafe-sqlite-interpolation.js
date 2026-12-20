export const find = (database, name) => {
  return database.prepare('SELECT * FROM users WHERE name = ?').all(name)
}
