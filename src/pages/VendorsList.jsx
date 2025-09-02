// src/pages/VendorsList.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { fetchVendors } from "../features/vendors/vendorsService";

export default function VendorsList() {
  const [vendors, setVendors] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchVendors();
      setVendors(Array.isArray(data) ? data : (data?.result || []));
      // some APIs return list as data, others wrap it - adapt as needed
    } catch (err) {
      console.error(err);
      setError("Failed to load vendors.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Vendors</h1>
        <Link to="/add" className="px-4 py-2 bg-blue-600 text-white rounded">+ Add Vendor</Link>
      </div>

      {loading && <div>Loading vendors...</div>}
      {error && <div className="text-red-500">{error}</div>}

      {!loading && vendors.length === 0 && <div>No vendors found.</div>}

      {!loading && vendors.length > 0 && (
        <table className="w-full mt-4 border">
          <thead>
            <tr className="bg-gray-200">
              <th className="p-2 border">Name</th>
              <th className="p-2 border">Code</th>
              <th className="p-2 border">Email</th>
              <th className="p-2 border">Phone</th>
              <th className="p-2 border">Status</th>
              <th className="p-2 border">Actions</th>
            </tr>
          </thead>
          <tbody>
            {vendors.map((v) => (
              <tr key={v.id}>
                <td className="p-2 border">{v.name || v.vendorName || "-"}</td>
                <td className="p-2 border">{v.code || v.vendorCode || "-"}</td>
                <td className="p-2 border">{v.email || "-"}</td>
                <td className="p-2 border">{v.phone || v.mobile || "-"}</td>
                <td className="p-2 border">{v.status ?? v.active ? "Active" : "Inactive"}</td>
                <td className="p-2 border">
                  <Link to={`/details/${v.id}`} className="text-blue-600 mr-2">View</Link>
                  <Link to={`/edit/${v.id}`} className="text-green-600">Edit</Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
