const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'users.json');

app.use(express.json());

/* ==============================
   Utility Functions
============================== */

// Read Users
const readUsers = () => {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data);
  } catch (error) {
    console.error("Error reading users file:", error.message);
    return [];
  }
};

// Write Users
const writeUsers = (users) => {
  try {
    fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error("Error writing users file:", error.message);
  }
};

/* ==============================
   Routes
============================== */

// Root Route
app.get('/', (req, res) => {
  res.status(200).json({
    message: "Mock Server is Running 🚀",
    endpoints: {
      getAll: "GET /users",
      getById: "GET /users/:id",
      create: "POST /users",
      updateFull: "PUT /users/:id",
      updatePartial: "PATCH /users/:id",
      delete: "DELETE /users/:id"
    }
  });
});

// GET All Users
app.get('/users', (req, res) => {
  const users = readUsers();
  res.status(200).json(users);
});

// GET User By ID
app.get('/users/:id', (req, res) => {
  const users = readUsers();
  const user = users.find(u => u.id === parseInt(req.params.id));

  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }

  res.status(200).json(user);
});

// CREATE User
app.post('/users', (req, res) => {
  const users = readUsers();

  if (!req.body.name || !req.body.email || !req.body.city) {
    return res.status(400).json({ message: "Name, Email and City are required" });
  }

  const newUser = {
    id: users.length ? users[users.length - 1].id + 1 : 1,
    name: req.body.name,
    email: req.body.email,
    city: req.body.city
  };

  users.push(newUser);
  writeUsers(users);

  res.status(201).json(newUser);
});

// UPDATE Full User (PUT)
app.put('/users/:id', (req, res) => {
  const users = readUsers();
  const index = users.findIndex(u => u.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  if (!req.body.name || !req.body.email || !req.body.city) {
    return res.status(400).json({ message: "Name, Email and City are required" });
  }

  users[index] = {
    id: parseInt(req.params.id),
    name: req.body.name,
    email: req.body.email,
    city: req.body.city
  };

  writeUsers(users);
  res.status(200).json(users[index]);
});

// UPDATE Partial User (PATCH)
app.patch('/users/:id', (req, res) => {
  const users = readUsers();
  const index = users.findIndex(u => u.id === parseInt(req.params.id));

  if (index === -1) {
    return res.status(404).json({ message: "User not found" });
  }

  users[index] = { ...users[index], ...req.body };
  writeUsers(users);

  res.status(200).json(users[index]);
});

// DELETE User
app.delete('/users/:id', (req, res) => {
  const users = readUsers();
  const filteredUsers = users.filter(u => u.id !== parseInt(req.params.id));

  if (users.length === filteredUsers.length) {
    return res.status(404).json({ message: "User not found" });
  }

  writeUsers(filteredUsers);
  res.status(200).json({ message: "User deleted successfully" });
});

/* ==============================
   Start Server
============================== */

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});