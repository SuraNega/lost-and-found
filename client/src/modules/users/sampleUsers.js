// Sample data for this week. New accounts are lost when the page is refreshed.
const users = [
  { id: 1, name: 'Sara', email: 'sara@example.com', role: 'student' },
];

export function emailExists(email) {
  return users.some((user) => user.email === email.toLowerCase());
}

// The password is not saved, because there is no database yet.
export function addUser(name, email) {
  users.push({
    id: users.length + 1,
    name,
    email: email.toLowerCase(),
    role: 'student',
  });
}
