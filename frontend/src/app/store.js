import { configureStore } from '@reduxjs/toolkit';
import authReducer from '../features/auth/authSlice';
// Future feature slices will be added here as modules are built:
// import ticketReducer from '../features/tickets/ticketSlice';
// import userReducer from '../features/users/userSlice';
// import dashboardReducer from '../features/dashboard/dashboardSlice';
// import notificationReducer from '../features/notifications/notificationSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    // tickets: ticketReducer,
    // users: userReducer,
    // dashboard: dashboardReducer,
    // notifications: notificationReducer,
  },
  devTools: import.meta.env.MODE !== 'production',
});

export default store;
