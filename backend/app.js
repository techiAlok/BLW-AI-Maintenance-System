const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const cookieParser = require('cookie-parser');
const xss = require('xss-clean');
const rateLimit = require('express-rate-limit');

const { notFound, errorHandler } = require('./middleware/error.middleware');
const authRoutes = require('./routes/auth.routes');
// Future modules will be added here as they're built:
const ticketRoutes = require('./routes/ticket.routes');
// const userRoutes = require('./routes/user.routes');
// const dashboardRoutes = require('./routes/dashboard.routes');
// const reportRoutes = require('./routes/report.routes');
// const notificationRoutes = require('./routes/notification.routes');
// const aiRoutes = require('./routes/ai.routes');

const app = express();

// ------------------ Security & Core Middleware ------------------
app.use(helmet()); // sets secure HTTP headers
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(xss()); // sanitizes user input against XSS

// Rate limiting on auth routes to slow down brute-force attempts
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 50,
  message: {
    success: false,
    message: 'Too many requests from this IP. Please try again later.',
  },
});

if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// Serve uploaded files (ticket attachments etc.) statically
app.use('/uploads', express.static('uploads'));

// ------------------ Health Check ------------------
app.get('/api/v1/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'BLW AI Maintenance Ticket System API is running',
    timestamp: new Date().toISOString(),
  });
});

// ------------------ Routes ------------------
app.use('/api/v1/auth', authLimiter, authRoutes);
app.use('/api/v1/tickets', ticketRoutes);
// app.use('/api/v1/users', userRoutes);
// app.use('/api/v1/dashboard', dashboardRoutes);
// app.use('/api/v1/reports', reportRoutes);
// app.use('/api/v1/notifications', notificationRoutes);
// app.use('/api/v1/ai', aiRoutes);

// ------------------ Error Handling ------------------
app.use(notFound);
app.use(errorHandler);

module.exports = app;
