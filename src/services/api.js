import axios from "axios";
import AxiosMockAdapter from "axios-mock-adapter";

const api = axios.create({
  baseURL: "/api", // base mock endpoint
});

// Setup mock adapter
const mock = new AxiosMockAdapter(api, { delayResponse: 500 });

// Mock login
mock.onPost("/login").reply((config) => {
  const { username, password } = JSON.parse(config.data);

  if (username === "admin" && password === "admin123#") {
    return [
      200,
      {
        apiAuthTokens: { token: "mock-token-123456" },
        user: { id: 1, name: "Admin User" },
      },
    ];
  }

  return [401, { message: "Invalid credentials" }];
});

// Mock vendors list
mock.onGet("/vendors").reply(200, [
  { id: 1, name: "Vendor One", code: "V001", email: "one@example.com", phone: "1234567890", status: "Active" },
  { id: 2, name: "Vendor Two", code: "V002", email: "two@example.com", phone: "0987654321", status: "Inactive" },
]);

export const login = (username, password) =>
  api.post("/login", { username, password });

export const getVendors = () => api.get("/vendors");

export default api;
