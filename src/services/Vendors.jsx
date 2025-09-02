import { useEffect, useState } from "react";
import { getVendors } from "../../services/api";

function Vendors() {
  const [vendors, setVendors] = useState([]);

  useEffect(() => {
    getVendors().then((res) => setVendors(res.data));
  }, []);

  return (
    <div>
      <h2>Vendors List</h2>
      <ul>
        {vendors.map((v) => (
          <li key={v.id}>
            {v.name} - {v.contact}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Vendors;
