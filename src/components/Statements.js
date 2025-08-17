import React, { useEffect, useState } from "react";
import { getStatements } from "../services/api";
import "../App.css";

function Statements() {
  const [statements, setStatements] = useState([]);

const formatNumber = (num) => {
  // Convertimos cualquier valor a número
  const n = Number(num) || 0;
  return n.toLocaleString("es-ES", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  });
};

  useEffect(() => {
    getStatements().then(setStatements).catch(console.error);
  }, []);

  return (
    <div className="table-container">
      <h2>📊 Estados Financieros</h2>
      {statements.length === 0 ? (
        <p className="empty-message">No hay estados financieros registrados.</p>
      ) : (
        <table className="table">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Periodo</th>
              <th>Ingresos</th>
              <th>Gastos</th>
              <th>Utilidad Neta</th>
              <th>Efectivo</th>
              <th>Inventario</th>
              <th>Equipo</th>
              <th>Préstamos</th>
              <th>Cuentas por Pagar</th>
              <th>Patrimonio</th>
              <th>Fecha Subida</th>
            </tr>
          </thead>
          <tbody>
            {statements.map((st) => (
              <tr key={st.id}>
                <td>{st.company_name}</td>
                <td>{new Date(st.period).toLocaleDateString("es-ES")}</td>
                
                <td>{formatNumber(st.revenue)}</td>
<td>{formatNumber(st.expenses)}</td>
<td>{formatNumber(st.net_income)}</td>
<td>{formatNumber(st.cash)}</td>
<td>{formatNumber(st.inventory)}</td>
<td>{formatNumber(st.equipment)}</td>
<td>{formatNumber(st.loans)}</td>
<td>{formatNumber(st.accounts_payable)}</td>
<td>{formatNumber(st.equity)}</td>
                <td>{new Date(st.uploaded_at).toLocaleDateString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Statements;
