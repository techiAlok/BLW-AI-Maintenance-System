import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const fetchMetrics = createAsyncThunk("tickets/fetchMetrics", async (_, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.get("/tickets/metrics");
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Metrics parsing failure");
  }
});

export const fetchTicketsList = createAsyncThunk("tickets/fetchTicketsList", async (filters = {}, { rejectWithValue }) => {
  try {
    const params = new URLSearchParams(filters).toString();
    const response = await axiosInstance.get(`/tickets?${params}`);
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Records compilation exception");
  }
});

export const createNewTicket = createAsyncThunk("tickets/createNewTicket", async (formData, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.post("/tickets", formData, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Ticket processing fault");
  }
});

export const updateTicketRecord = createAsyncThunk("tickets/updateTicketRecord", async ({ id, data }, { rejectWithValue }) => {
  try {
    const response = await axiosInstance.put(`/tickets/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" }
    });
    return response.data.data;
  } catch (error) {
    return rejectWithValue(error.response?.data?.message || "Modification transmission fault");
  }
});

const ticketSlice = createSlice({
  name: "tickets",
  initialState: {
    tickets: [],
    metrics: { totals: {}, distribution: [], timeline: [] },
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMetrics.pending, (state) => { state.loading = true; })
      .addCase(fetchMetrics.fulfilled, (state, action) => { state.loading = false; state.metrics = action.payload; })
      .addCase(fetchTicketsList.fulfilled, (state, action) => { state.tickets = action.payload; })
      .addCase(createNewTicket.fulfilled, (state, action) => { state.tickets.unshift(action.payload); });
  }
});

export default ticketSlice.reducer;