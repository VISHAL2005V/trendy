// server.js

const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // parse JSON requests

// ==================== MYSQL CONNECTION ====================
const con = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",       // XAMPP root password (blank if none)
  database: "test",   // your DB name
  port: 3307          // important! XAMPP MySQL port
});

// Connect to MySQL
con.connect(err => {
  if (err) {
    console.error("DB connection failed:", err);
  } else {
    console.log("DB Connected!");
  }
});

// ==================== TEST ROUTE ====================
app.get('/df', (req, res) => {
  res.send('A simple Node App is running on this server');
});

// ==================== REGISTER ====================
app.post('/register', (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.json({ success: false, message: 'All fields are required!' });
  }

  // Check if email already exists
  con.query('SELECT * FROM users WHERE email = ?', [email], (err, result) => {
    if (err) return res.json({ success: false, message: 'DB error' });

    if (result.length > 0) {
      return res.json({ success: false, message: 'Email already registered' });
    }

    // Insert user into DB (plain text password)
    con.query(
      'INSERT INTO users (name, email, password) VALUES (?, ?, ?)',
      [name, email, password],
      (err, result) => {
        if (err) return res.json({ success: false, message: 'Registration failed' });

        res.json({ success: true, message: 'User registered successfully!' });
      }
    );
  });
});

// ==================== LOGIN ====================
app.post('/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json({ success: false, message: 'All fields are required!' });
  }

  con.query('SELECT * FROM users WHERE email = ? AND password = ?', [email, password], (err, result) => {
    if (err) return res.json({ success: false, message: 'DB error' });

    if (result.length === 0) return res.json({ success: false, message: 'Invalid email or password' });

    const { password: pw, ...userWithoutPassword } = result[0];
    res.json({ success: true, message: 'Login successful!', user: userWithoutPassword });
  });
});

// ==================== LOGOUT ====================
app.post('/logout', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.json({ success: false, message: 'Email and password required!' });
  }

  // First check if user exists
  con.query(
    "SELECT * FROM users WHERE email = ? AND password = ?",
    [email, password],
    (err, result) => {
      if (err) return res.json({ success: false, message: "DB error" });

      if (result.length === 0) {
        return res.json({ success: false, message: "Invalid credentials" });
      }

      // ✅ Delete the user from DB
      con.query(
        "DELETE FROM users WHERE email = ? AND password = ?",
        [email, password],
        (err, deleteResult) => {
          if (err)
            return res.json({ success: false, message: "Failed to delete user" });

          return res.json({ success: true, message: "User logged out & deleted" });
        }
      );
    }
  );
});


// ==================== START SERVER ====================
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));


