import axios from "axios";

// Usa proxy do CRA se existir; senão cai no localhost:8080
const baseURL = process.env.REACT_APP_API_URL || "";

export const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || "", // use proxy ou .env
  headers: { "Content-Type": "application/json" },
});
