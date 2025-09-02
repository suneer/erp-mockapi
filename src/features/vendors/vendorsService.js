// src/features/vendors/vendorsService.js
import api from "../../api/axios";

export const fetchVendors = async (params = {}) => {
  // GET /api/Vendors
  const res = await api.get("/api/Vendors", { params });
  return res.data;
};
