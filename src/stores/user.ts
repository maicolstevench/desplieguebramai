import { defineStore } from 'pinia';
import { ref } from 'vue';

const DEFAULT_AVATAR = '/src/assets/Logoinmansinfondo.png';

export const useUserStore = defineStore('user', () => {
  const user = ref({
    id: null as number | null,
    fullName: '',
    email: '',
    phone: '',
    role: '',
    avatar: ''
  });

  const setUser = (userData: any) => {
    // Si no hay avatar, establecer el avatar por defecto
    const avatar = userData.avatar || DEFAULT_AVATAR;
    user.value = { 
      ...user.value, 
      ...userData, 
      avatar: avatar.startsWith('data:image') ? avatar : DEFAULT_AVATAR 
    };
    localStorage.setItem('user', JSON.stringify(user.value));
  };

  const updateAvatar = (avatarDataUrl: string) => {
    user.value.avatar = avatarDataUrl;
    localStorage.setItem('user', JSON.stringify(user.value));
  };

  const loadUser = () => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);

      if (!parsedUser.avatar || !parsedUser.avatar.startsWith('data:image')) {
        parsedUser.avatar = DEFAULT_AVATAR;
      }
      user.value = parsedUser;
    }
  };

  const clearUser = () => {
    user.value = {
      id: null,
      fullName: '',
      email: '',
      phone: '',
      role: '',
      avatar: DEFAULT_AVATAR
    };
    localStorage.removeItem('user');
  };

  return {
    user,
    setUser,
    updateAvatar,
    loadUser,
    clearUser
  };
});
