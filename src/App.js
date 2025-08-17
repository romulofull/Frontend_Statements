import React from "react";
import Companies from "./components/Companies";
import Statements from "./components/Statements";
import Ratios from "./components/Ratios";
import "./App.css";

function App() {
  return (
    <div className="dashboard">
    
      <aside className="sidebar">
        <h2>Menú</h2>
        <ul>
          <li>🏢 Empresas</li>
          <li>📊 Estados Financieros</li>
          <li>📈 Ratios</li>
        </ul>
      </aside>

    
      <main className="main">
        <header className="navbar">
          <h1>🏦Plataforma de Análisis Financiero</h1>
        </header>

        <section className="content">
          <div className="card">
            <Companies />
          </div>
          <div className="card">
            <Statements />
          </div>
          <div className="card">
            <Ratios />
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
