const express = require("express");
const fs = require("fs");
const cors = require("cors");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const USERS_FILE = "./users.json";
const DATA_FILE = "./data.json";
const SECRET = "mysecret"; // bisa kamu ganti ke process.env.SECRET

// ====================
// FUNGSI BACA / TULIS USER
// ====================
function readUsers() {
  if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify([], null, 2));
  }
  return JSON.parse(fs.readFileSync(USERS_FILE));
}

function writeUsers(data) {
  fs.writeFileSync(USERS_FILE, JSON.stringify(data, null, 2));
}

// ====================
// FUNGSI BACA / TULIS DATA ITEMS
// ====================
function readData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify([], null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

// ====================
// MIDDLEWARE JWT
// ====================
function verifyToken(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Token tidak ada" });

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(403).json({ message: "Token tidak valid" });
  }
}

// ====================
// TES KONEKSI
// ====================
app.get("/", (req, res) => res.send("✅ Backend running..."));

// ====================
// AUTHENTIKASI
// ====================

// REGISTER
app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  const users = readUsers();

  if (users.find((u) => u.email === email)) {
    return res.status(400).json({ message: "Email sudah terdaftar" });
  }

  const hashed = await bcrypt.hash(password, 10);
  users.push({ id: Date.now(), name, email, password: hashed });
  writeUsers(users);

  res.json({ message: "Registrasi berhasil" });
});

// LOGIN
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const users = readUsers();

  const user = users.find((u) => u.email === email);
  if (!user) return res.status(404).json({ message: "User tidak ditemukan" });

  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: "Password salah" });

  const token = jwt.sign({ id: user.id, email: user.email }, SECRET, {
    expiresIn: "1h",
  });

  res.json({ message: "Login berhasil", token });
});

// ====================
// CRUD ITEMS
// ====================

// GET semua item
app.get("/api/items", verifyToken, (req, res) => {
  const data = readData();
  res.json(data);
});

// POST tambah item
app.post("/api/items", verifyToken, (req, res) => {
  const data = readData();
  const newItem = { id: Date.now(), ...req.body };
  data.push(newItem);
  writeData(data);
  res.json(newItem);
});

// PUT update item
app.put("/api/items/:id", verifyToken, (req, res) => {
  const data = readData();
  const index = data.findIndex((i) => i.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Data tidak ditemukan" });

  data[index] = { ...data[index], ...req.body };
  writeData(data);
  res.json(data[index]);
});

// DELETE hapus item
app.delete("/api/items/:id", verifyToken, (req, res) => {
  let data = readData();
  data = data.filter((i) => i.id != req.params.id);
  writeData(data);
  res.json({ message: "Data dihapus" });
});

// ====================
// START SERVER
// ====================
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
