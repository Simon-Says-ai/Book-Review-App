require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

const bookRoutes = require('./routes/bookRoutes');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// --- Core middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// --- Session (assignment asks for Session + JWT)
// NOTE: MemoryStore is OK for this assignment/demo. Not for production.
app.use(
  session({
    name: 'bookshop.sid',
    secret: process.env.SESSION_SECRET || 'dev_session_secret',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 60 * 60 * 1000 } // 1 hour
  })
);

// --- Routes
app.use('/api/books', bookRoutes);
app.use('/api/users', userRoutes);

// --- Health check
app.get('/', (req, res) => {
  res.json({ status: 'ok', msg: 'Bookshop API is running' });
});

// --- Errors
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));