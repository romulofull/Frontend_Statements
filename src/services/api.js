const API_URL = "http://localhost:8000/api";  // tu backend

export async function getCompanies() {
  const res = await fetch(`${API_URL}/companies/`);
  if (!res.ok) throw new Error("Error al obtener compañías");
  return res.json();
}

export async function getStatements() {
  const res = await fetch(`${API_URL}/statements/`);
  if (!res.ok) throw new Error("Error al obtener estados financieros");
  return res.json();
}

export async function getRatios() {
  const res = await fetch(`${API_URL}/ratios/`);
  if (!res.ok) throw new Error("Error al obtener ratios");
  return res.json();
}


