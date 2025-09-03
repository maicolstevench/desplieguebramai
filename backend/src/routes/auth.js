const express = require('express');
const router = express.Router();
const { register, login, getMe } = require('../controllers/authController.js');
const { auth } = require('../middleware/auth');

// Ruta para registrar un nuevo usuario
router.post('/register', register);

// Ruta para iniciar sesión
router.post('/login', login);

// Ruta para obtener los datos del usuario actual (protegida)
router.get('/me', auth, getMe);

module.exports = router;
