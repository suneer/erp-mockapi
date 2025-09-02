import MockAdapter from "axios-mock-adapter";
import api from "./api";

const mock = new MockAdapter(api, { delayResponse: 500 });

// Fake login
mock.onPost("/login").reply((config) => {
  const { username, password } = JSON.parse(config.data);
  if (username === "admin" && password === "admin123#") {
    return [200, { token: "fake-jwt-token" }];
  }
  return [401, { message: "Invalid credentials" }];
});

// Vendors data
let vendors = [
  { id: 1, name: "Vendor A", email: "a@test.com" },
  { id: 2, name: "Vendor B", email: "b@test.com" },
  { id: 3, name: "Vendor C", email: "c@test.com" },
];

// Get vendors
mock.onGet("/Vendors").reply(200, vendors);

// Create vendor
mock.onPost("/Vendors").reply((config) => {
  const newVendor = JSON.parse(config.data);
  newVendor.id = vendors.length + 1;
  vendors.push(newVendor);
  return [200, newVendor];
});

// Update vendor
mock.onPut(/\/Vendors\/\d+/).reply((config) => {
  const id = parseInt(config.url.split("/").pop());
  const updated = JSON.parse(config.data);
  vendors = vendors.map((v) => (v.id === id ? { ...v, ...updated } : v));
  return [200, updated];
});

export default mock;
