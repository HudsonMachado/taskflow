const { createAgenda } = require('../src/agenda');

test('adiciona uma tarefa', () => {
  const agenda = createAgenda();
  agenda.adicionar('Estudar DevOps', '2026-12-10');
  expect(agenda.listar()).toHaveLength(2);
  expect(agenda.listar()[0].titulo).toBe('Estudar DevOps');
});

test('não aceita tarefa sem título', () => {
  const agenda = createAgenda();
  expect(() => agenda.adicionar('   ')).toThrow('Título obrigatório');
});

test('marca e desmarca uma tarefa como concluída', () => {
  const agenda = createAgenda();
  const t = agenda.adicionar('Apresentar trabalho');
  agenda.alternar(t.id);
  expect(agenda.listar()[0].concluida).toBe(true);
  agenda.alternar(t.id);
  expect(agenda.listar()[0].concluida).toBe(false);
});

test('remove uma tarefa', () => {
  const agenda = createAgenda();
  const t = agenda.adicionar('Tarefa temporária');
  expect(agenda.remover(t.id)).toBe(true);
  expect(agenda.listar()).toHaveLength(0);
});

test('lista as tarefas ordenadas por data', () => {
  const agenda = createAgenda();
  agenda.adicionar('Depois', '2026-12-20');
  agenda.adicionar('Sem data');
  agenda.adicionar('Antes', '2026-12-01');
  expect(agenda.listar().map((t) => t.titulo)).toEqual(['Antes', 'Depois', 'Sem data']);
});
