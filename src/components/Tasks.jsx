import { useState, useEffect } from "react";

// Importa as operações do Firestore
import {
  escutarTarefas,
  adicionarTarefa,
  alternarTarefa,
  deletarTarefa,
} from "../services/tarefas";

// Importa os estilos
import "../styles/Tasks.css";

// Filtros disponíveis
const FILTROS = ["todas", "pendentes", "concluídas"];

export default function Tasks() {

  // Lista de tarefas recebida do Firestore em tempo real
  const [tarefas, setTarefas] = useState([]);

  // Texto da nova tarefa
  const [texto, setTexto] = useState("");

  // Data de vencimento da nova tarefa (opcional)
  const [vencimento, setVencimento] = useState("");

  // Filtro ativo
  const [filtro, setFiltro] = useState("todas");

  // Estado de loading inicial
  const [loading, setLoading] = useState(true);

  // Estado de erro
  const [error, setError] = useState(null);

  // Estado de loading ao adicionar
  const [adicionando, setAdicionando] = useState(false);

  // useEffect: escuta as tarefas em tempo real ao montar o componente.
  // A função retornada (unsubscribe) cancela a escuta ao desmontar.
  useEffect(() => {
    const unsubscribe = escutarTarefas((dados) => {
      setTarefas(dados);
      setLoading(false);
    });

    // Cancela a escuta quando o componente for removido da tela
    return () => unsubscribe();
  }, []);

  // Adiciona uma nova tarefa
  const handleAdicionar = async () => {
    if (!texto.trim() || !vencimento) {
      setError("Preencha a tarefa e a data de vencimento.");
      return;
    }

    setAdicionando(true);
    setError(null);

    try {
      await adicionarTarefa(texto.trim(), vencimento);
      // Limpa os campos após adicionar
      setTexto("");
      setVencimento("");
    } catch (e) {
      setError("Erro ao adicionar tarefa. Verifique sua conexão.");
    } finally {
      setAdicionando(false);
    }
  };

  // Permite adicionar pressionando Enter
  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleAdicionar();
  };

  // Alterna concluída/pendente
  const handleAlternar = async (id, concluida) => {
    try {
      await alternarTarefa(id, concluida);
    } catch (e) {
      setError("Erro ao atualizar tarefa.");
    }
  };

  // Deleta uma tarefa
  const handleDeletar = async (id) => {
    try {
      await deletarTarefa(id);
    } catch (e) {
      setError("Erro ao deletar tarefa.");
    }
  };

  // Filtra as tarefas de acordo com o filtro ativo
  const tarefasFiltradas = tarefas.filter((t) => {
    if (filtro === "pendentes")  return !t.concluida;
    if (filtro === "concluídas") return t.concluida;
    return true; // "todas"
  });

  // Conta tarefas pendentes para exibir no header
  const pendentes = tarefas.filter((t) => !t.concluida).length;

  // Formata a data de vencimento e verifica se está vencida
  const formatarVencimento = (vencimento) => {
    if (!vencimento) return null;

    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);
    const dataVenc = new Date(vencimento + "T00:00:00");
    const vencida = dataVenc < hoje;

    const label = dataVenc.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
    });

    return { label, vencida };
  };

  return (
    <div className="app">

      {/* Header com título e contagem */}
      <div className="header">
        <div className="header-top">
          <h1 className="app-title">Gerenciador de <em>Tarefas</em></h1>
          <span className="task-count">
            <span>{pendentes}</span> pendente{pendentes !== 1 ? "s" : ""}
          </span>
        </div>
      </div>

      {/* Formulário de adicionar tarefa */}
      <div className="add-form">
        <div className="add-row">
          <input
            className="task-input"
            type="text"
            placeholder="Nova tarefa..."
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="add-btn"
            onClick={handleAdicionar}
            disabled={adicionando || !texto.trim()}
          >
            {adicionando ? "..." : "+ Add"}
          </button>
        </div>
        {/* Campo de data de vencimento */}
        <input
          className="date-input"
          type="date"
          value={vencimento}
          onChange={(e) => setVencimento(e.target.value)}
          title="Data de vencimento (opcional)"
        />
      </div>

      {/* Mensagem de erro */}
      {error && <p className="error-msg">{error}</p>}

      {/* Botões de filtro */}
      <div className="filters">
        {FILTROS.map((f) => (
          <button
            key={f}
            className={`filter-btn ${filtro === f ? "active" : ""}`}
            onClick={() => setFiltro(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Lista de tarefas */}
      {loading ? (
        <p className="loading">Carregando...</p>
      ) : tarefasFiltradas.length === 0 ? (
        <div className="empty">
          {filtro === "todas" ? "Nenhuma tarefa ainda." : `Nenhuma tarefa ${filtro}.`}
        </div>
      ) : (
        <div className="task-list">
          {tarefasFiltradas.map((tarefa) => {
            const venc = formatarVencimento(tarefa.vencimento);
            return (
              <div
                key={tarefa.id}
                className={`task-item ${tarefa.concluida ? "concluida" : ""}`}
              >
                {/* Checkbox customizado */}
                <div
                  className={`checkbox ${tarefa.concluida ? "checked" : ""}`}
                  onClick={() => handleAlternar(tarefa.id, tarefa.concluida)}
                />

                {/* Texto e vencimento */}
                <div className="task-content">
                  <p className="task-texto">{tarefa.texto}</p>
                  {venc && (
                    <p className={`task-vencimento ${venc.vencida && !tarefa.concluida ? "vencida" : "ok"}`}>
                      {venc.vencida && !tarefa.concluida ? "⚠ " : ""}vence {venc.label}
                    </p>
                  )}
                </div>

                {/* Botão de deletar */}
                <button
                  className="delete-btn"
                  onClick={() => handleDeletar(tarefa.id)}
                  title="Deletar tarefa"
                >
                  ✕
                </button>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}