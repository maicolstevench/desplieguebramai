const express = require('express');
const cors = require('cors');
const path = require('path');
const cookieParser = require('cookie-parser');
const logger = require('morgan');

// Import routes
const authRouter = require('./routes/auth');

// Create Express app
const app = express();

// Lista de orígenes permitidos
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:5174',
  'http://127.0.0.1:5173',
  'http://127.0.0.1:5174'
];

// Configuración de CORS
const corsOptions = {
  origin: function (origin, callback) {
    // Permitir solicitudes sin origen (como aplicaciones móviles o curl)
    if (!origin) return callback(null, true);
    
    if (allowedOrigins.indexOf(origin) === -1) {
      const msg = 'El origen no está permitido por la política CORS';
      return callback(new Error(msg), false);
    }
    return callback(null, true);
  },
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200 // Algunos navegadores antiguos (IE11, varios SmartTVs) se bloquean con 204
};

// Middleware
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());

// Aplicar CORS antes de las rutas
app.use(cors(corsOptions));

// Manejar solicitudes OPTIONS (preflight)
app.options('*', cors(corsOptions));

// API Routes
app.use('/api/auth', authRouter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ 
    status: 'ok', 
    message: 'API is running and healthy',
    timestamp: new Date().toISOString()
  });
});

// API Documentation
app.get('/', (req, res) => {
  const docs = {
    title: 'Inman Backend API',
    message: 'Welcome to the Inman backend service',
    status: 'API is running and healthy',
    endpoints: [
      {
        method: 'GET',
        path: '/health',
        description: 'Health check endpoint to verify the API is running.'
      },
      {
        method: 'POST',
        path: '/api/auth/register',
        description: 'Register a new user. Requires name, email, password, username, and role.'
      },
      {
        method: 'POST',
        path: '/api/auth/login',
        description: 'Authenticate a user. Requires email and password.'
      },
      {
        method: 'GET',
        path: '/api/auth/me',
        description: 'Get current user\'s profile. Requires authentication.'
      }
    ]
  };
  res.json(docs);
});

// Catch 404 and forward to error handler
app.use((req, res, next) => {
  const error = new Error('Not Found');
  error.status = 404;
  next(error);
});

// Error handler
app.use((err, req, res, next) => {
  // Set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // Send the error as JSON
  res.status(err.status || 500);
  res.json({
    error: {
      message: err.message,
      ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
    }
  });
});

module.exports = app;
