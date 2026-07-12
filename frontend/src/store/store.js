import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import ticketReducer from "../features/tickets/ticketSlice";
import reportReducer from "../features/reports/reportSlice";
import userMgmtReducer from "../features/users/userMgmtSlice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tickets: ticketReducer,
    reports: reportReducer,
    userMgmt: userMgmtReducer
  },
});