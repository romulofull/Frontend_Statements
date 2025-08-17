import React, { useEffect, useState } from "react";
import { getCompanies } from "../services/api";
import "../App.css";

function Companies() {
  const [companies, setCompanies] = useState([]);

  useEffect(() => {
    getCompanies().then(setCompanies).catch(console.error);
  }, []);

  return (
    <div className="table-container">
      <h2>🏢 Compañías</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Tax ID</th>
            <th>Sector</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.tax_id}</td>
              <td>{c.sector}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Companies;

