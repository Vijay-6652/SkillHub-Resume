const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const bodyParser = require('body-parser');
const PDFDocument = require('pdfkit');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'your_jwt_secret_key';

app.use(cors());
app.use(bodyParser.json());

mongoose.connect('mongodb://localhost:27017/skillhub', { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.error(err));

const LogSchema = new mongoose.Schema({
  message: String,
  timestamp: { type: Date, default: Date.now },
});
const Log = mongoose.model('Log', LogSchema);

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
});
const User = mongoose.model('User', UserSchema);

const authenticateToken = (req, res, next) => {
  const token = req.headers['authorization']?.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'Access denied' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

app.post('/register', async (req, res) => {
  const { username, email, password } = req.body;
  try {
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: 'User already exists' });

    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = new User({ username, email, password: hashedPassword });
    await newUser.save();

    await new Log({ message: `User registered: ${email}` }).save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: user._id }, JWT_SECRET, { expiresIn: '1h' });
    await new Log({ message: `User logged in: ${email}` }).save();
    res.json({ token, user: { id: user._id, username: user.username, email: user.email } });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/save-resume', authenticateToken, async (req, res) => {
  const resumeData = req.body;
  console.log('Received resume data:', resumeData);
  res.status(200).json({ message: 'Resume saved successfully', data: resumeData });
});

app.post('/api/generate-pdf', authenticateToken, (req, res) => {
  const doc = new PDFDocument({ margin: 30 });
  const filename = 'resume.pdf';
  const { template = 'classic', name, email, phone, summary, experience = [], education = [], skills = [] } = req.body;

  console.log('Generating PDF with template:', template);

  res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
  res.setHeader('Content-Type', 'application/pdf');
  doc.pipe(res);

  if (template === 'classic') {
    doc.font('Times-Roman');
    doc.fillColor('black').fontSize(20).text(name || 'Your Name', { align: 'center' });
    doc.fontSize(10).text(`${email || 'email@example.com'} | ${phone || '123-456-7890'}`, { align: 'center' });
    doc.moveDown();
    doc.lineWidth(1).strokeColor('black').moveTo(30, doc.y).lineTo(582, doc.y).stroke();
    doc.moveDown();

    doc.fontSize(14).text('Summary', { underline: true });
    doc.fontSize(10).text(summary || 'A brief professional summary...', 30, doc.y);
    doc.moveDown();

    doc.fontSize(14).text('Experience', { underline: true });
    experience.forEach((exp) => {
      doc.fontSize(12).text(`${exp.title || 'Job Title'} - ${exp.company || 'Company'}`, 30, doc.y);
      doc.fontSize(10).text(exp.duration || 'Duration', 30, doc.y);
      doc.text(exp.description || 'Description', 30, doc.y);
      doc.moveDown();
    });

    doc.fontSize(14).text('Education', { underline: true });
    education.forEach((edu) => {
      doc.fontSize(12).text(edu.degree || 'Degree', 30, doc.y);
      doc.fontSize(10).text(`${edu.school || 'School'} - ${edu.year || 'Year'}`, 30, doc.y);
      doc.moveDown();
    });

    doc.fontSize(14).text('Skills', { underline: true });
    skills.forEach((skill) => {
      doc.fontSize(10).text(`- ${skill || 'Skill'}`, 30, doc.y);
      doc.moveDown(0.5);
    });
  } else if (template === 'modern') {
    doc.font('Helvetica');
    // Sidebar
    doc.fillColor('#005b96').rect(0, 0, 180, 792).fill();
    doc.fillColor('white').fontSize(18).text(name || 'Your Name', 20, 20, { width: 140 });
    doc.fontSize(10).text(email || 'email@example.com', 20, 60, { width: 140 });
    doc.text(phone || '123-456-7890', 20, 80, { width: 140 });
    doc.fontSize(12).text('Skills', 20, 120);
    skills.forEach((skill, i) => {
      doc.fontSize(10).text(`- ${skill || 'Skill'}`, 20, 140 + i * 15, { width: 140 });
    });

    // Content
    doc.fillColor('black').fontSize(14).text('Summary', 200, 20);
    doc.fontSize(10).text(summary || 'A brief professional summary...', 200, 40, { width: 362 });
    doc.moveDown();

    doc.fontSize(14).text('Experience', 200, doc.y);
    experience.forEach((exp) => {
      doc.fontSize(12).text(`${exp.title || 'Job Title'} - ${exp.company || 'Company'}`, 200, doc.y);
      doc.fontSize(10).text(exp.duration || 'Duration', 200, doc.y);
      doc.text(exp.description || 'Description', 200, doc.y, { width: 362 });
      doc.moveDown();
    });

    doc.fontSize(14).text('Education', 200, doc.y);
    education.forEach((edu) => {
      doc.fontSize(12).text(edu.degree || 'Degree', 200, doc.y);
      doc.fontSize(10).text(`${edu.school || 'School'} - ${edu.year || 'Year'}`, 200, doc.y);
      doc.moveDown();
    });
  } else if (template === 'creative') {
    doc.font('Helvetica-Bold');
    // Header
    doc.fillColor('#ff6f61').rect(0, 0, 612, 80).fill();
    doc.fillColor('white').fontSize(20).text(name || 'Your Name', 30, 20);
    doc.fontSize(10).text(`${email || 'email@example.com'} | ${phone || '123-456-7890'}`, 30, 50);
    doc.lineWidth(5).strokeColor('#d35400').moveTo(30, 80).lineTo(100, 80).stroke();

    // Content
    doc.fillColor('#d35400').fontSize(14).text('Summary', 30, 100);
    doc.fillColor('black').font('Helvetica').fontSize(10).text(summary || 'A brief professional summary...', 30, 120);
    doc.moveDown();

    doc.fillColor('#d35400').font('Helvetica-Bold').fontSize(14).text('Experience', 30, doc.y);
    experience.forEach((exp) => {
      doc.fillColor('black').font('Helvetica').fontSize(12).text(`${exp.title || 'Job Title'} - ${exp.company || 'Company'}`, 40, doc.y);
      doc.fontSize(10).text(exp.duration || 'Duration', 40, doc.y);
      doc.text(exp.description || 'Description', 40, doc.y);
      doc.moveDown();
    });

    doc.fillColor('#d35400').font('Helvetica-Bold').fontSize(14).text('Education', 30, doc.y);
    education.forEach((edu) => {
      doc.fillColor('black').font('Helvetica').fontSize(12).text(edu.degree || 'Degree', 40, doc.y);
      doc.fontSize(10).text(`${edu.school || 'School'} - ${edu.year || 'Year'}`, 40, doc.y);
      doc.moveDown();
    });

    doc.fillColor('#d35400').font('Helvetica-Bold').fontSize(14).text('Skills', 30, doc.y);
    skills.forEach((skill) => {
      doc.fillColor('black').font('Helvetica').fontSize(10).text(`- ${skill || 'Skill'}`, 40, doc.y);
      doc.moveDown(0.5);
    });
  } else {
    console.warn('Unknown template, using classic');
    doc.font('Times-Roman');
    doc.fillColor('black').fontSize(20).text(name || 'Your Name', { align: 'center' });
    doc.fontSize(10).text(`${email || 'email@example.com'} | ${phone || '123-456-7890'}`, { align: 'center' });
    doc.moveDown();
    doc.lineWidth(1).strokeColor('black').moveTo(30, doc.y).lineTo(582, doc.y).stroke();
    doc.moveDown();

    doc.fontSize(14).text('Summary', { underline: true });
    doc.fontSize(10).text(summary || 'A brief professional summary...', 30, doc.y);
    doc.moveDown();

    doc.fontSize(14).text('Experience', { underline: true });
    experience.forEach((exp) => {
      doc.fontSize(12).text(`${exp.title || 'Job Title'} - ${exp.company || 'Company'}`, 30, doc.y);
      doc.fontSize(10).text(exp.duration || 'Duration', 30, doc.y);
      doc.text(exp.description || 'Description', 30, doc.y);
      doc.moveDown();
    });

    doc.fontSize(14).text('Education', { underline: true });
    education.forEach((edu) => {
      doc.fontSize(12).text(edu.degree || 'Degree', 30, doc.y);
      doc.fontSize(10).text(`${edu.school || 'School'} - ${edu.year || 'Year'}`, 30, doc.y);
      doc.moveDown();
    });

    doc.fontSize(14).text('Skills', { underline: true });
    skills.forEach((skill) => {
      doc.fontSize(10).text(`- ${skill || 'Skill'}`, 30, doc.y);
      doc.moveDown(0.5);
    });
  }

  doc.end();
});

app.listen(PORT, async () => {
  console.log(`Server running on port ${PORT}`);
  await new Log({ message: `Server started on port ${PORT}` }).save();
});