import React, { useEffect, useState } from "react";
import { getRatios } from "../services/api";
import "../App.css";

function Ratios() {
  const [ratios, setRatios] = useState([]);

  useEffect(() => {
    getRatios().then(setRatios).catch(console.error);
  }, []);

  return (
    <div className="table-container">
      <h2>📈 Ratios Financieros</h2>
      <table className="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Periodo</th>
            <th>ROE</th>
            <th>EBITDA Margin</th>
            <th>Debt/Equity</th>
            <th>Current Ratio</th>
            <th>Interest Coverage</th>
          </tr>
        </thead>
        <tbody>
          {ratios.map((r) => (
            <tr key={r.id}>
              <td>{r.company_name}</td>
          
              <td>{new Date(r.period).toLocaleDateString("es-ES")}</td>
              <td>{Number(r.roe).toFixed(2)}</td>
              <td>{Number(r.ebitda_margin).toFixed(2)}</td>
              <td>{Number(r.debt_to_equity).toFixed(2)}</td>
              <td>{Number(r.current_ratio).toFixed(2)}</td>
              <td>{Number(r.interest_coverage).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Ratios;

