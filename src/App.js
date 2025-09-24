import React, { useEffect, useState } from "react";
import { buscarTodos, criar, remover } from "./services/agendamentos";

function App() {
  const [agendamentos, setAgendamentos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [erro, setErro] = useState("");
  const [form, setForm] = useState({
    descricao: "",
    data: "",
    // ajuste os campos conforme seu modelo: profissionalId, horario, etc.
  });

  const carregar = async () => {
    try {
      setLoading(true);
      const lista = await buscarTodos();
      setAgendamentos(lista);
      setErro("");
    } catch (e) {
      console.error(e);
      setErro("Não foi possível carregar os agendamentos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    carregar();
  }, []);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      // Ajuste os nomes dos campos para bater com seu Agendamento.java
      await criar({
        descricao: form.descricao,
        data: form.data, // se no backend for LocalDate/LocalDateTime, envie no formato esperado
      });
      setForm({ descricao: "", data: "" });
      await carregar();
    } catch (e) {
      console.error(e);
      setErro("Erro ao criar agendamento.");
    }
  };

  const onDelete = async (id) => {
    if (!window.confirm("Excluir este agendamento?")) return;
    try {
      await remover(id);
      await carregar();
    } catch (e) {
      console.error(e);
      setErro("Erro ao excluir.");
    }
  };

  return (
    <div style={{ maxWidth: 900, margin: "40px auto", fontFamily: "system-ui" }}>
      <h1>AgendeLimpeza • Agendamentos</h1>

      <section style={{ margin: "24px 0", padding: 16, border: "1px solid #eee", borderRadius: 8 }}>
        <h2>Novo agendamento</h2>
        <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 520 }}>
          <label>
            Descrição
            <input
              type="text"
              name="descricao"
              value={form.descricao}
              onChange={onChange}
              placeholder="Ex.: Limpeza pós-obra — Apto 304"
              required
              style={{ width: "100%", padding: 8 }}
            />
          </label>

          <label>
            Data
            <input
              type="date"
              name="data"
              value={form.data}
              onChange={onChange}
              style={{ width: "100%", padding: 8 }}
            />
          </label>

          <button type="submit" style={{ padding: "10px 16px", cursor: "pointer" }}>
            Salvar
          </button>
        </form>
      </section>

      <section style={{ marginTop: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <h2 style={{ margin: 0 }}>Lista</h2>
          <button onClick={carregar} disabled={loading} style={{ padding: "6px 10px", cursor: "pointer" }}>
            {loading ? "Atualizando..." : "Atualizar"}
          </button>
        </div>

        {erro && <p style={{ color: "crimson" }}>{erro}</p>}

        <table width="100%" cellPadding="8" style={{ borderCollapse: "collapse", marginTop: 12 }}>
          <thead>
            <tr style={{ background: "#f7f7f7" }}>
              <th align="left">ID</th>
              <th align="left">Descrição</th>
              <th align="left">Data</th>
              <th align="left">Ações</th>
            </tr>
          </thead>
          <tbody>
            {agendamentos.length === 0 && (
              <tr><td colSpan="4" align="center">Nenhum agendamento.</td></tr>
            )}
            {agendamentos.map((ag) => (
              <tr key={ag.id} style={{ borderBottom: "1px solid #eee" }}>
                <td>{ag.id}</td>
                <td>{ag.descricao ?? "-"}</td>
                <td>{ag.data ?? "-"}</td>
                <td>
                  <button onClick={() => onDelete(ag.id)} style={{ padding: "6px 10px", cursor: "pointer" }}>
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

export default App;
