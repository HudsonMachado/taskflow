// TaskFlow - agenda em memória (sem banco de dados, sem API).
// O mesmo arquivo roda no navegador (window.Agenda) e no Node/Jest (module.exports).
(function (root) {
  function createAgenda() {
    let tarefas = [];
    let proximoId = 1;

    return {
      adicionar(titulo, data) {
        if (!titulo || !titulo.trim()) throw new Error('Título obrigatório');
        const tarefa = { id: proximoId++, titulo: titulo.trim(), data: data || '', concluida: false };
        tarefas.push(tarefa);
        return tarefa;
      },
      remover(id) {
        const antes = tarefas.length;
        tarefas = tarefas.filter((t) => t.id !== id);
        return tarefas.length < antes;
      },
      alternar(id) {
        const tarefa = tarefas.find((t) => t.id === id);
        if (tarefa) tarefa.concluida = !tarefa.concluida;
        return tarefa;
      },
      listar() {
        // tarefas sem data vão para o final
        return [...tarefas].sort((a, b) => (a.data || '9999').localeCompare(b.data || '9999'));
      },
    };
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { createAgenda };
  else root.Agenda = { createAgenda };
})(this);
