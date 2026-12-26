const express = require('express');
const multer = require('multer');
const cors = require('cors');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, '..', 'frontend')));

const uploadFolder = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadFolder)) fs.mkdirSync(uploadFolder);

const storage = multer.diskStorage({
  destination: uploadFolder,
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const upload = multer({ storage });

app.post('/upload', upload.single('photo'), (req, res) => {
  console.log("Nayi photo aayi:", req.file.filename);
  res.json({ message: "Photo backend me save ho gayi!" });
});

app.get('/photos', (req, res) => {
  res.json(fs.readdirSync(uploadFolder));
});

app.use('/uploads', express.static(uploadFolder));

// Ye 2 linein online link ke liye hain
app.use(express.static(path.join(__dirname, '../frontend')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log("Backend chal raha hai port " + PORT + " par"));
