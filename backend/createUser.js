require('dotenv').config();
const mongoose = require('mongoose');
const User = require('./src/models/User');

async function createUser() {
  try {
    // Conectar a la base de datos
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/inman');
    
    // Crear un nuevo usuario
    const user = new User({
      name: 'Usuario de Prueba',
      email: 'test@example.com',
      password: 'password123'  // Se encriptará automáticamente
    });

    // Guardar el usuario en la base de datos
    await user.save();
    
    console.log('✅ Usuario creado exitosamente:');
    console.log(`Nombre: ${user.name}`);
    console.log(`Email: ${user.email}`);
    
    // Cerrar la conexión
    await mongoose.connection.close();
  } catch (error) {
    console.error('❌ Error al crear el usuario:', error.message);
    if (error.code === 11000) {
      console.log('El correo electrónico ya está en uso');
    }
    process.exit(1);
  }
}

// Ejecutar la función
createUser();
