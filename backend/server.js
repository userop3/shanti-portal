const express = require('express');
const path = require('path');
const bodyParser = require('body-parser');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;

// Connect to MongoDB
mongoose.connect('mongodb://localhost:27017/shantiDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log("MongoDB Connected"))
  .catch(err => console.error("MongoDB Error:", err));

// Define User schema
const userSchema = new mongoose.Schema({
  email: String,
  password: String
});

const User = mongoose.model('User', userSchema);

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// Static file serving (CSS/JS/images)
app.use(express.static(path.join(__dirname, '..')));

// Route to serve login.html
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'models', 'login.html'));
});

// Handle form submission
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    // Save to MongoDB
    const newUser = new User({ email, password });
    await newUser.save();

    // Redirect to homepage
    res.redirect('/Shanti/index.html');
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).send('Login failed');
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
