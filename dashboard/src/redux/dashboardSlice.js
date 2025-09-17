import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categories: {
    "CSPM Executive Dashboard": [
      { id: "cloud-accounts", name: "Cloud Accounts", text: "Random text for Cloud Accounts" },
      { id: "cloud-risk", name: "Cloud Account Risk Assessment", text: "Random text for Risk Assessment" },
    ],
    "CWPP Dashboard": [],
    "Registry Scan": [],
  },
  allWidgets: [
    { id: "cloud-accounts", name: "Cloud Accounts", text: "Random text for Cloud Accounts" },
    { id: "cloud-risk", name: "Cloud Account Risk Assessment", text: "Random text for Risk Assessment" },
    { id: "top-namespace", name: "Top 5 Namespace Specific Alerts", text: "Random alerts data" },
    { id: "workload-alerts", name: "Workload Alerts", text: "Random workload data" },
    { id: "image-risk", name: "Image Risk Assessment", text: "Random image risk data" },
    { id: "image-security", name: "Image Security Issues", text: "Random image security data" },
  ],
};

const dashboardSlice = createSlice({
  name: "dashboard",
  initialState,
  reducers: {
    addWidget: (state, action) => {
      const { category, widget } = action.payload;
      state.categories[category].push(widget);
    },
    removeWidget: (state, action) => {
      const { category, widgetId } = action.payload;
      state.categories[category] = state.categories[category].filter(
        (w) => w.id !== widgetId
      );
    },
  },
});

export const { addWidget, removeWidget } = dashboardSlice.actions;
export default dashboardSlice.reducer;
