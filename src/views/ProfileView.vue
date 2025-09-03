<template>
  <div class="profile-container">
    <Sidebar />
    <div class="main-content">
      <div class="profile-header">
        <h1>Mi Perfil</h1>
        <p>Administra tu información personal y preferencias</p>
      </div>

      <div class="profile-card">
        <div class="profile-avatar-container">
          <div class="avatar-wrapper">
            <img :src="user.avatar || '@/assets/Logoinmansinfondo.png'" alt="Foto de perfil" class="profile-avatar">
            <button class="edit-avatar-btn" @click="triggerFileInput">
              <i class="fas fa-camera"></i>
            </button>
            <input 
              type="file" 
              ref="fileInput" 
              @change="handleFileUpload" 
              accept="image/*" 
              style="display: none;"
            >
          </div>
          <h2>{{ user.fullName || 'Usuario' }}</h2>
          <p class="user-role">{{ formatRole(user.role) }}</p>
        </div>

        <div class="profile-details">
          <div class="detail-row">
            <div class="detail-group">
              <label>Nombre Completo</label>
              <input 
                type="text" 
                v-model="editableUser.fullName" 
                class="form-input"
                :disabled="!isEditing"
              >
            </div>
            <div class="detail-group">
              <label>Correo Electrónico</label>
              <input 
                type="email" 
                v-model="editableUser.email" 
                class="form-input"
                :disabled="!isEditing"
              >
            </div>
          </div>

          <div class="detail-row">
            <div class="detail-group">
              <label>Teléfono</label>
              <input 
                type="tel" 
                v-model="editableUser.phone" 
                class="form-input"
                :disabled="!isEditing"
              >
            </div>
            <div class="detail-group">
              <label>Rol</label>
              <select 
                v-model="editableUser.role" 
                class="form-select"
                :disabled="!isEditing"
              >
                <option value="instructor">Instructor</option>
                <option value="ingeniero">Ingeniero</option>
                <option value="aprendiz">Aprendiz</option>
              </select>
            </div>
          </div>

          <div class="form-actions">
            <template v-if="!isEditing">
              <button class="btn btn-primary" @click="startEditing">
                <i class="fas fa-edit"></i> Editar Perfil
              </button>
            </template>
            <template v-else>
              <button class="btn btn-secondary" @click="cancelEdit">
                <i class="fas fa-times"></i> Cancelar
              </button>
              <button class="btn btn-primary" @click="saveChanges">
                <i class="fas fa-save"></i> Guardar Cambios
              </button>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useUserStore } from '@/stores/user';
import Sidebar from '@/components/Sidebar.vue';

const userStore = useUserStore();
const user = userStore.user;
const editableUser = ref({ ...user });
const isEditing = ref(false);
const fileInput = ref(null);


onMounted(() => {
  userStore.loadUser();
  resetForm();
});

const formatRole = (role) => {
  const roles = {
    'instructor': 'Instructor',
    'ingeniero': 'Ingeniero',
    'aprendiz': 'Aprendiz'
  };
  return roles[role] || 'Usuario';
};

const startEditing = () => {
  isEditing.value = true;
};

const cancelEdit = () => {
  resetForm();
  isEditing.value = false;
};

const saveChanges = async () => {
  try {

    userStore.setUser(editableUser.value);
    isEditing.value = false;
  } catch (error) {
    console.error('Error al guardar los cambios:', error);
  }
};

const resetForm = () => {
  editableUser.value = { ...user };
};

const triggerFileInput = () => {
  if (fileInput.value) {
    fileInput.value.click();
  }
};

const handleFileUpload = (event) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    
    editableUser.value.avatar = e.target.result;
  };
  reader.readAsDataURL(file);
};
</script>

<style scoped>
body, html {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow-x: hidden;
}

.profile-container {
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

.profile-header {
  margin-bottom: 2rem;
}

.profile-header h1 {
  font-size: 2rem;
  color: #2c3e50;
  margin: 0 0 0.5rem 0;
}

.profile-header p {
  color: #7f8c8d;
  margin: 0;
}

.profile-card {
  background: white;
  border-radius: 12px;
  padding: 2.5rem;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.05);
  margin-bottom: 2.5rem;
  width: 100%;
  max-width: 1000px;
  margin: 0 auto;
  box-sizing: border-box;
}

.profile-avatar-container {
  text-align: center;
  margin-bottom: 2rem;
}

.avatar-wrapper {
  position: relative;
  display: inline-block;
  margin-bottom: 1rem;
}

.profile-avatar {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #3498db;
}

.edit-avatar-btn {
  position: absolute;
  bottom: 5px;
  right: 5px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 50%;
  width: 36px;
  height: 36px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.user-role {
  color: #7f8c8d;
  margin: 0.5rem 0 0 0;
}

.detail-row {
  display: flex;
  gap: 2rem;
  margin-bottom: 2rem;
  width: 100%;
}

.detail-group {
  flex: 1;
  min-width: 0;
}

.detail-group {
  flex: 1;
  margin-bottom: 1rem;
}

label {
  display: block;
  margin-bottom: 0.5rem;
  color: #2c3e50;
  font-weight: 500;
}

.form-input,
.form-select {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s;
}

.form-input:focus,
.form-select:focus {
  outline: none;
  border-color: #3498db;
  box-shadow: 0 0 0 2px rgba(52, 152, 219, 0.2);
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  gap: 1rem;
  margin-top: 2rem;
  padding-top: 1.5rem;
  border-top: 1px solid #eee;
}

.btn {
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: 6px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s;
}

.btn-primary {
  background-color: #3498db;
  color: white;
}

.btn-primary:hover {
  background-color: #2980b9;
}

.btn-secondary {
  background-color: #f1f2f6;
  color: #2c3e50;
}

.btn-secondary:hover {
  background-color: #dfe4ea;
}
</style>
