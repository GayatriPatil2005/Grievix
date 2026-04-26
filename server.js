const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
//app.use('/api/auth', require('./routes/auth'));
//app.use('/api/complaints', require('./routes/complaints'));

app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints'));

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err.message));

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on http://localhost:${PORT}`);
  console.log(`Verify binding: netstat -an | findstr :${PORT}`);
}).on('error', (err) => {
  console.error('Listen error:', err.message);
  if (err.code === 'EADDRINUSE') {
  console.error(`Port ${PORT} in use. Kill with: npx kill-port ${PORT}`);
  } else if (err.code === 'EACCES') {
    console.error('Permission denied. Run as admin or change port.');
  }
  process.exit(1);
});
