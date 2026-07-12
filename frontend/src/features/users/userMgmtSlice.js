import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const fetchEngineersList = createAsyncThunk("userMgmt/fetchEngineersList", async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get("/users/engineers");
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Failed to parse staff matrix ledger.");
  }
});

export const addEngineerProfile = createAsyncThunk(
  "userMgmt/addEngineerProfile",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.post("/users/engineers", userData);

      return response.data.data;

    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Profile creation failed."
      );
    }
  }
);

export const modifyEngineerProfile = createAsyncThunk("userMgmt/modifyEngineerProfile", async ({ id, userData }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/users/engineers/${id}`, userData);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Modification transmission rejected.");
  }
});

export const deleteEngineer = createAsyncThunk("userMgmt/deleteEngineer", async (id, { rejectWithValue }) => {
  try {
    await axiosInstance.delete(`/users/engineers/${id}`);
    return id;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Purge execution rejected.");
  }
});

const userMgmtSlice = createSlice({
  name: "userMgmt",
  initialState: { engineers: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchEngineersList.pending, (state) => { state.loading = true; })
      .addCase(fetchEngineersList.fulfilled, (state, action) => { state.loading = false; state.engineers = action.payload; })
      .addCase(fetchEngineersList.rejected, (state, action) => { state.loading = false; state.error = action.payload; })
      .addCase(addEngineerProfile.fulfilled, (state, action) => {
    if (action.payload) {
        state.engineers.unshift(action.payload);
    }
})
      .addCase(modifyEngineerProfile.fulfilled, (state, action) => {
        const index = state.engineers.findIndex((e) => e._id === action.payload.id || e._id === action.payload._id);
        if (index !== -1) state.engineers[index] = { ...state.engineers[index], ...action.payload };
      })
      .addCase(deleteEngineer.fulfilled, (state, action) => {
        state.engineers = state.engineers.filter((e) => e._id !== action.payload);
      });
  }
});

export default userMgmtSlice.reducer;