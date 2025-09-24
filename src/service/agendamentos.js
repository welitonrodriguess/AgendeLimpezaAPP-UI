import { api } from "../api";

const base = "/api/agendamentos";

export const buscarTodos = () => api.get(base).then(r => r.data);

export const criar = (agendamento) =>
  api.post(base, agendamento).then(r => r.data);

export const atualizar = (id, agendamento) =>
  api.put(`${base}/${id}`, agendamento).then(r => r.data);

export const remover = (id) =>
  api.delete(`${base}/${id}`).then(r => r.data);
