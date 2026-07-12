import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const triggerFileDownloadStream = createAsyncThunk(
  "reports/triggerFileDownloadStream",
  async ({ type, format }, { rejectWithValue }) => {
    try {
      const response = await axiosInstance.get(`/reports/export?type=${type}&format=${format}`, {
        responseType: "blob" // Capture incoming raw file stream buffer arrays
      });
      
      const fileBlob = new Blob([response.data], {
        type: format === "PDF" ? "application/pdf" : "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      });
      
      const downloadUrl = window.URL.createObjectURL(fileBlob);
      const linkElement = document.createElement("a");
      linkElement.href = downloadUrl;
      linkElement.setAttribute("download", `BLW_${type}_Report_${Date.now()}.${format.toLowerCase()}`);
      document.body.appendChild(linkElement);
      linkElement.click();
      linkElement.remove();
      
      return true;
    } catch (error) {
      return rejectWithValue("System report compilation stream interrupted.");
    }
  }
);

const reportSlice = createSlice({
  name: "reports",
  initialState: { compiling: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(triggerFileDownloadStream.pending, (state) => { state.compiling = true; state.error = null; })
      .addCase(triggerFileDownloadStream.fulfilled, (state) => { state.compiling = false; })
      .addCase(triggerFileDownloadStream.rejected, (state, action) => { state.compiling = false; state.error = action.payload; });
  }
});

export default reportSlice.reducer;