<template>
  <div class="sidebar">
    <div class="sidebar-header">
      <img src="@/assets/Logoinmansinfondo.png" alt="Logo" class="logo">
      <h2>Inman</h2>
    </div>

    <div class="user-info" v-if="user.fullName">
      <div class="user-avatar">
        <i class="fas fa-user-circle"></i>
      </div>
      <div class="user-details">
        <p class="user-name">{{ user.fullName }}</p>
      </div>
    </div>

    <nav class="sidebar-nav">
      <RouterLink to="/dashboard" class="nav-item">
        <i class="fas fa-home"></i>
        <span>Inicio</span>
      </RouterLink>

      <RouterLink to="/profile" class="nav-item active">
        <i class="fas fa-user"></i>
        <span>Perfil</span>
      </RouterLink>

      <RouterLink to="/documents" class="nav-item">
        <i class="fas fa-tachometer-alt"></i>
        <span>Dashboard</span>
      </RouterLink>

      <RouterLink to="/documents" class="nav-item">
        <i class="fas fa-laptop"></i>
        <span>Equipos</span>
      </RouterLink>

      <RouterLink to="/documents" class="nav-item">
        <i class="fas fa-exclamation-triangle"></i>
        <span>Incidencias</span>
      </RouterLink>

      <RouterLink to="/documents" class="nav-item">
        <i class="fas fa-chart-bar"></i>
        <span>Reportes</span>
      </RouterLink>

      <RouterLink to="/documents" class="nav-item">
        <i class="fas fa-chalkboard"></i>
        <span>Aulas</span>
      </RouterLink>

      <RouterLink to="/documents" class="nav-item">
        <i class="fas fa-qrcode"></i>
        <span>QR</span>
      </RouterLink>

      <RouterLink to="/documents" class="nav-item">
        <i class="fas fa-tools"></i>
        <span>Mantenimiento</span>
      </RouterLink>

      <RouterLink to="/settings" class="nav-item">
        <i class="fas fa-cog"></i>
        <span>Configuración</span>
      </RouterLink>

      <a href="#" class="nav-item logout" @click.prevent="logout">
        <i class="fas fa-sign-out-alt"></i>
        <span>Cerrar sesión</span>
      </a>
    </nav>
  </div>
</template>

<script setup>
import { RouterLink, useRouter } from 'vue-router';
import { useUserStore } from '@/stores/user';
import { onMounted } from 'vue';

const router = useRouter();
const userStore = useUserStore();
const user = userStore.user;

onMounted(() => {
  userStore.loadUser();
});

const logout = () => {

  userStore.clearUser();
  localStorage.removeItem('isAuthenticated');


  router.push('/login');
};
</script>

<style scoped>
.sidebar {
  width: 280px;
  min-height: 100vh;
  height: 100%;
  background-color: #2c3e50;
  color: white;
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  position: fixed;
  left: 0;
  top: 0;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.sidebar-header {
  display: flex;
  align-items: center;
  margin-bottom: 2rem;
  padding: 0 0.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
  padding-bottom: 1.5rem;
}

.user-info {
  display: flex;
  align-items: center;
  padding: 1rem;
  margin-bottom: 1.5rem;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.1);
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 12px;
}

.user-avatar i {
  font-size: 20px;
  color: #fff;
}

.user-details {
  flex: 1;
  overflow: hidden;
}

.user-name {
  margin: 0;
  font-weight: 500;
  font-size: 0.9rem;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}


.logo {
  width: 40px;
  height: 40px;
  margin-right: 0.75rem;
}

.sidebar h2 {
  margin: 0;
  font-size: 1.5rem;
  font-weight: 600;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  overflow-y: auto;
  max-height: calc(100vh - 250px); /* Ajusta este valor según sea necesario */
  padding-right: 0.5rem;
  margin-right: -0.5rem; /* Compensa el padding para mantener el diseño */
}

.sidebar-nav::-webkit-scrollbar {
  width: 6px;
}

.sidebar-nav::-webkit-scrollbar-track {
  background: rgba(255, 255, 255, 0.1);
  border-radius: 3px;
}

.sidebar-nav::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 3px;
}

.sidebar-nav::-webkit-scrollbar-thumb:hover {
  background: rgba(255, 255, 255, 0.4);
}

.sidebar-nav .nav-item:last-child {
  margin-bottom: 1rem;
}

.nav-item {
  display: flex;
  align-items: center;
  padding: 0.75rem 1rem;
  color: #ecf0f1;
  text-decoration: none;
  border-radius: 6px;
  margin-bottom: 0.5rem;
  transition: all 0.3s ease;
}

.nav-item i {
  margin-right: 0.75rem;
  width: 20px;
  text-align: center;
}

.nav-item:hover {
  background-color: #34495e;
  color: white;
}

.nav-item.active {
  background-color: #3498db;
  color: white;
}

.logout {
  margin-top: auto;
  color: #e74c3c !important;
}

.logout:hover {
  background-color: rgba(231, 76, 60, 0.1) !important;
}
</style>
