const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(cors({
  origin: "*", // For development - change in production
  credentials: true
}));

const USERS_FILE = path.join(__dirname, "users.json");

// Ensure users.json exists
if (!fs.existsSync(USERS_FILE)) {
  fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
}

// SIGNUP
app.post("/signup", (req, res) => {
  try {
    const users = JSON.parse(fs.readFileSync(USERS_FILE));
    const newUser = req.body;

    if (!newUser.email || !newUser.password || !newUser.name) {
      return res.status(400).json({
        success: false,
        message: "Name, email and password are required"
      });
    }

    const exists = users.find(u => u.email === newUser.email);
    if (exists) {
      return res.status(409).json({
        success: false,
        message: "User already exists"
      });
    }

    // Don't save plain password in real app (use bcrypt)
    users.push({
      ...newUser,
      id: Date.now(),
      createdAt: new Date().toISOString()
    });

    fs.writeFileSync(USERS_FILE, JSON.stringify(users, null, 2));

    res.json({
      success: true,
      message: "Signup successful"
    });
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// LOGIN
app.post("/login", (req, res) => {
  try {
    const users = JSON.parse(fs.readFileSync(USERS_FILE));
    const { email, password } = req.body;

    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      // Remove password before sending
      const { password: _, ...safeUser } = user;
      res.json({
        success: true,
        user: safeUser
      });
    } else {
      res.status(401).json({
        success: false,
        message: "Invalid credentials"
      });
    }
  } catch (err) {
    res.status(500).json({ success: false, message: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});