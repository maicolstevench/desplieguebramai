<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { useRouter } from 'vue-router';
import Sidebar from '@/components/Sidebar.vue';

const router = useRouter();
const userEmail = ref('');
const userRole = ref('');

onMounted(() => {
  // Verificar autenticación
  const isAuthenticated = localStorage.getItem('isAuthenticated');
  if (!isAuthenticated) {
    router.push('/login');
    return;
  }
  
  // Obtener datos del usuario
  userEmail.value = localStorage.getItem('userEmail') || '';
  userRole.value = localStorage.getItem('userRole') || '';
});

const formatRole = (role: string) => {
  const roles: { [key: string]: string } = {
    'instructor': 'Instructor',
    'ingeniero': 'Ingeniero',
    'aprendiz': 'Aprendiz'
  };
  return roles[role] || role;
};
</script>

<template>
  <div class="dashboard-container">
    <Sidebar />
    
    <div class="main-content">
      <header class="dashboard-header">
        <h1>Bienvenido al Dashboard</h1>
        <div class="user-info">
          <span>{{ userEmail }}</span>
          <span class="user-role">{{ formatRole(userRole) }}</span>
        </div>
      </header>
      
      <div class="dashboard-content">
        <div class="welcome-card">
          <h2>Hola, {{ userEmail.split('@')[0] }}</h2>
          <p>Bienvenido al panel de control de Inman. Aquí podrás administrar tu cuenta y acceder a todas las funcionalidades.</p>
          
          <div class="quick-actions">
            <router-link to="/profile" class="action-card">
              <i class="fas fa-user-edit"></i>
              <span>Editar Perfil</span>
            </router-link>
            
            <router-link to="/documents" class="action-card">
              <i class="fas fa-file-alt"></i>
              <span>Documentos</span>
            </router-link>
            
            <router-link to="/settings" class="action-card">
              <i class="fas fa-cog"></i>
              <span>Configuración</span>
            </router-link>
          </div>
        </div>
        
        <!-- Aquí podrías agregar más secciones del dashboard -->
      </div>
    </div>
  </div>
</template>

<style scoped>
body, html {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}

.dashboard-container {
  display: flex;
  min-height: 100vh;
  width: 100%;
  background-color: #f5f7fa;
  margin: 0;
  padding: 0;
}

.main-content {
  flex: 1;
  margin-left: 280px;
  padding: 2rem 3rem;
  width: calc(100% - 280px);
  max-width: none;
  box-sizing: border-box;
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #e2e8f0;
}

.user-info {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
}

.user-role {
  background-color: #e3f2fd;
  color: #1976d2;
  padding: 0.25rem 0.75rem;
  border-radius: 1rem;
  font-size: 0.875rem;
  margin-top: 0.25rem;
}

.welcome-card {
  background: white;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  margin-bottom: 2.5rem;
  width: 100%;
  max-width: none;
  box-sizing: border-box;
}

.welcome-card h2 {
  color: #2c3e50;
  margin-bottom: 1rem;
}

.welcome-card p {
  color: #64748b;
  margin-bottom: 2rem;
  max-width: 600px;
}

.quick-actions {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  gap: 2rem;
  margin-top: 2.5rem;
}

.action-card {
  background: #f8fafc;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  color: #334155;
  transition: all 0.3s ease;
}

.action-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  border-color: #cbd5e1;
}

.action-card i {
  font-size: 1.5rem;
  margin-bottom: 0.75rem;
  color: #3b82f6;
}

.action-card span {
  font-weight: 500;
  text-align: center;
}
</style>
