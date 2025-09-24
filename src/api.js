import axios from "axios";

// Usa proxy do CRA se existir; senão cai no localhost:8080
const baseURL = process.env.REACT_APP_API_URL || "";

export const api = axios.create({
  baseURL: baseURL, // com proxy: "" (chame "/api/..."); sem proxy: defina REACT_APP_API_URL="http://localhost:8080"
  headers: { "Content-Type": "application/json" },
});
