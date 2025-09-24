<template>
    <div class="register-view">
      <div class="register-container">
        <div class="logo-container">
          <img src="@/assets/Logoinmansinfondo.png" alt="Inman Logo" class="logo">
        </div>
        <h2>Crear Cuenta</h2>
        <form @submit.prevent="handleSubmit" class="register-form">
          <div class="form-group">
            <label for="name">Nombre Completo:</label>
            <input 
              type="text" 
              id="name" 
              v-model="registerForm.name" 
              required
            >
          </div>
          <div class="form-group">
            <label for="email">Correo Electrónico:</label>
            <input 
              type="email" 
              id="email" 
              v-model="registerForm.email" 
              required
            >
          </div>
          <div class="form-group">
            <label for="username">Nombre de Usuario:</label>
            <input 
              type="text" 
              id="username" 
              v-model="registerForm.username" 
              required
            >
          </div>
          <div class="form-group">
            <label for="password">Contraseña:</label>
            <input 
              type="password" 
              id="password" 
              v-model="registerForm.password" 
              required
              minlength="6"
            >
          </div>
          <div class="form-group">
            <label for="confirmPassword">Confirmar Contraseña:</label>
            <input 
              type="password" 
              id="confirmPassword" 
              v-model="registerForm.confirmPassword" 
              required
              minlength="6"
            >
          </div>
          <div class="form-group">
            <label for="role">Rol:</label>
            <select 
              id="role" 
              v-model="registerForm.role" 
              required
            >
              <option value="">Seleccione un rol</option>
              <option value="instructor">Instructor</option>
              <option value="ingeniero">Ingeniero</option>
              <option value="aprendiz">Aprendiz</option>
            </select>
          </div>
          <button type="submit" :disabled="isLoading">
            {{ isLoading ? 'Registrando...' : 'Registrarse' }}
          </button>
          <p v-if="error" class="error-message">{{ error }}</p>
          <p class="login-link">
            ¿Ya tienes una cuenta? <router-link to="/login">Inicia sesión aquí</router-link>
          </p>
        </form>
      </div>
    </div>
  </template>
  
  <script setup lang="ts">
  import { ref } from 'vue';
  import { useRouter } from 'vue-router';
  
  interface RegisterForm {
    name: string;
    email: string;
    username: string;
    password: string;
    confirmPassword: string;
    role: string;
  }
  
  const router = useRouter();
  const isLoading = ref(false);
  const error = ref('');
  
  const registerForm = ref<RegisterForm>({
    name: '',
    email: '',
    username: '',
    password: '',
    confirmPassword: '',
    role: ''
  });
  
  const validateForm = (): boolean => {
    if (registerForm.value.password !== registerForm.value.confirmPassword) {
      error.value = 'Las contraseñas no coinciden';
      return false;
    }
    if (registerForm.value.password.length < 6) {
      error.value = 'La contraseña debe tener al menos 6 caracteres';
      return false;
    }
    return true;
  };
  
  const handleSubmit = async (): Promise<void> => {
    if (!validateForm()) return;

    try {
      isLoading.value = true;
      error.value = '';
      
      const form = {
        name: registerForm.value.name,
        email: registerForm.value.email,
        password: registerForm.value.password,
        username: registerForm.value.username,
        role: registerForm.value.role
      };

      console.log('URL de la petición:', 'http://localhost:5000/api/auth/register');
      console.log('Datos a enviar:', form);
      
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(form)
      });

      console.log('Respuesta del servidor:', response);
      
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        console.error('Error en la respuesta:', errorData);
        throw new Error(errorData.msg || 'Error en el registro');
      }

      const data = await response.json();

      if (data.token) {
        localStorage.setItem('token', data.token);
      }
      
      // Redirigir después del registro exitoso
      await router.push('/login');
      
    } catch (err: unknown) {
      error.value = err instanceof Error 
        ? err.message 
        : 'Error en el registro. Por favor, inténtalo de nuevo.';
      console.error('Error en el registro:', err);
    } finally {
      isLoading.value = false;
    }
  };
  </script>
  
  <style scoped>
  .register-view {
    display: flex;
    justify-content: center;
    align-items: center;
    min-height: 100vh;
    background-color: #f4f4f4;
    padding: 1rem;
  }
  
  .register-container {
    max-width: 500px;
    width: 100%;
    padding: 2rem;
    background: white;
    border-radius: 8px;
    box-shadow: 0 0 10px rgba(0,0,0,0.1);
  }
  
  .logo-container {
    text-align: center;
    margin-bottom: 1.5rem;
  }
  
  .logo {
    max-width: 150px;
    height: auto;
  }
  
  h2 {
    text-align: center;
    color: #333;
    margin-bottom: 1.5rem;
  }
  
  .form-group {
    margin-bottom: 1rem;
  }
  
  label {
    display: block;
    margin-bottom: 0.5rem;
    color: #555;
  }
  
  input[type="text"],
  input[type="email"],
  input[type="password"],
  select {
    width: 100%;
    padding: 0.75rem;
    border: 1px solid #ddd;
    border-radius: 4px;
    font-size: 1rem;
    box-sizing: border-box;
  }
  
  button {
    width: 100%;
    padding: 0.75rem;
    background-color: #4CAF50;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 1rem;
    cursor: pointer;
    margin-top: 1rem;
  }
  
  button:disabled {
    background-color: #cccccc;
    cursor: not-allowed;
  }
  
  button:hover:not(:disabled) {
    background-color: #45a049;
  }
  
  .error-message {
    color: #ff3860;
    margin-top: 1rem;
    text-align: center;
  }
  
  .login-link {
    text-align: center;
    margin-top: 1rem;
    color: #555;
  }
  
  .login-link a {
    color: #4CAF50;
    text-decoration: none;
    font-weight: bold;
  }
  
  .login-link a:hover {
    text-decoration: underline;
  }
  </style>