import axiosInstance from '../../api/axiosInstance';

/**
 * Thin API layer for auth endpoints. Kept separate from the Redux slice
 * so the HTTP details can be swapped/tested independently of state logic.
 */
const authAPI = {
  login: async (credentials) => {
    const { data } = await axiosInstance.post('/auth/login', credentials);
    return data;
  },

  logout: async () => {
    const { data } = await axiosInstance.post('/auth/logout');
    return data;
  },

  getMe: async () => {
    const { data } = await axiosInstance.get('/auth/me');
    return data;
  },

  updatePassword: async (payload) => {
    const { data } = await axiosInstance.put('/auth/update-password', payload);
    return data;
  },
};

export default authAPI;
