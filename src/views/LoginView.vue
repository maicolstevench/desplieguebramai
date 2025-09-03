<template>
  <div class="login-container">
    <div class="login-box">
      <div class="logo-container">
        <img src="@/assets/Logoinmansinfondo.png" alt="Logo de la aplicación" class="login-logo">
      </div>
      <h2>Iniciar Sesión</h2>
      <form @submit.prevent="handleLogin" class="login-form">
        <div class="form-group">
          <label for="email">Correo Electrónico</label>
          <input 
            id="email" 
            v-model="email" 
            type="email" 
            class="form-control" 
            required 
            placeholder="Ingrese su correo"
          >
        </div>
        
        <div class="form-group">
          <label for="password">Contraseña</label>
          <input 
            id="password" 
            v-model="password" 
            type="password" 
            class="form-control" 
            required 
            placeholder="Ingrese su contraseña"
          >
        </div>
        
        <div class="form-group">
          <label for="role">Seleccione su rol</label>
          <select 
            id="role" 
            v-model="selectedRole" 
            class="form-control" 
            required
          >
            <option value="" disabled>Seleccione un rol</option>
            <option value="instructor">Instructor</option>
            <option value="ingeniero">Ingeniero</option>
            <option value="aprendiz">Aprendiz</option>
          </select>
        </div>
        
        <button type="submit" class="login-button">
          Iniciar Sesión
        </button>
      </form>

      <p class="register-link">
  ¿No tienes una cuenta? <router-link to="/register">Regístrate aquí</router-link>
</p>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';

const email = ref('');
const password = ref('');
const selectedRole = ref('');
const router = useRouter();
const userStore = useUserStore();

const handleLogin = async () => {
  // Validar que los campos no estén vacíos
  if (!email.value || !password.value || !selectedRole.value) {
    alert('Por favor complete todos los campos');
    return;
  }

  try {
  
    const userData = {
      id: Date.now(), 
      fullName: email.value.split('@')[0], 
      email: email.value,
      phone: '', 
      role: selectedRole.value,
      avatar: ''
    };

   
    userStore.setUser(userData);
    
    
    localStorage.setItem('isAuthenticated', 'true');
    
  
    router.push('/');
  } catch (error) {
    console.error('Error al iniciar sesión:', error);
    alert('Ocurrió un error al iniciar sesión. Por favor intente de nuevo.');
  }
};
</script>

<style scoped>
.logo-container {
  text-align: center;
  margin-bottom: 1.5rem;
}

.login-logo {
  width: 120px;
  height: auto;
  margin: 0 auto;
  display: block;
}

.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20px;
}

.login-box {
  background: white;
  padding: 2rem;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
}

h2 {
  text-align: center;
  color: #333;
  margin-bottom: 1.5rem;
}

.form-group {
  margin-bottom: 1.2rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
  color: #444;
}

.form-control {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-control:focus {
  outline: none;
  border-color: #4a90e2;
  box-shadow: 0 0 0 2px rgba(74, 144, 226, 0.2);
}

select.form-control {
  appearance: none;
  background-image: url("data:image/svg+xml;charset=UTF-8,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3e%3cpolyline points='6 9 12 15 18 9'%3e%3c/polyline%3e%3c/svg%3e");
  background-repeat: no-repeat;
  background-position: right 0.7em top 50%;
  background-size: 1em auto;
  padding-right: 2.5em;
  cursor: pointer;
}

.login-button {
  width: 100%;
  padding: 0.75rem;
  background-color: #4a90e2;
  color: white;
  border: none;
  border-radius: 4px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.3s;
}

.login-button:hover {
  background-color: #357abd;
}

.register-link {
  text-align: center;
  margin-top: 1rem;
  color: #555;
}

.register-link a {
  color: #4CAF50;
  text-decoration: none;
  font-weight: bold;
}

.register-link a:hover {
  text-decoration: underline;
}
</style>
