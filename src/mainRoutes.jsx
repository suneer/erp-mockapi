import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./features/auth/Login";
import VendorsList from "./features/vendors/VendorsList";

export default function MainRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/vendors" element={<VendorsList />} />
      </Routes>
    </BrowserRouter>
  );
}
