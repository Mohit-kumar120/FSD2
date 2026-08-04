// Mock user database
const users = [
  {
    username: "admin",
    password: "1234",
    role: "Admin",
  },
  {
    username: "editor",
    password: "1234",
    role: "Editor",
  },
  {
    username: "viewer",
    password: "1234",
    role: "Viewer",
  },
];

// Login function
export const login = (username, password) => {

  const user = users.find(
    (u) =>
      u.username === username &&
      u.password === password
  );

  if (!user) return false;

  // Mock JWT Token
  const token = btoa(
    JSON.stringify({
      username: user.username,
      role: user.role,
      time: Date.now(),
    })
  );

  localStorage.setItem("token", token);
  localStorage.setItem("role", user.role);
  localStorage.setItem("username", user.username);

  return true;
};

// Logout
export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  localStorage.removeItem("username");
};

// Get Token
export const getToken = () => {
  return localStorage.getItem("token");
};

// Get Role
export const getRole = () => {
  return localStorage.getItem("role");
};

// Get Username
export const getUsername = () => {
  return localStorage.getItem("username");
};

// Check Login
export const isAuthenticated = () => {
  return !!localStorage.getItem("token");
};