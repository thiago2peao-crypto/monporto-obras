import { useState, useEffect } from "react";

export default function App() {
  const [tarefas, setTarefas] = useState(() => JSON.parse(localStorage.getItem("tarefas")) || []);
  const [novaTarefa, setNovaTarefa] = useState("");
  const [prazo, setPrazo] = useState("");

  useEffect(() => {
    localStorage.setItem("tarefas", JSON.stringify(tarefas));
  }, [tarefas]);

  const addTarefa = () => {
    if (!novaTarefa || !prazo) return;
    setTarefas([...tarefas, { nome: novaTarefa, prazo, status: "Pendente" }]);
    setNovaTarefa("");
    setPrazo("");
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Monporto Obras</h1>

      <input
        placeholder="Tarefa"
        value={novaTarefa}
        onChange={(e) => setNovaTarefa(e.target.value)}
      />
      <input
        type="date"
        value={prazo}
        onChange={(e) => setPrazo(e.target.value)}
      />
      <button onClick={addTarefa}>Adicionar</button>

      <ul>
        {tarefas.map((t, i) => (
          <li key={i}>
            {t.nome} - {t.prazo} - {t.status}
          </li>
        ))}
      </ul>
    </div>
  );
}