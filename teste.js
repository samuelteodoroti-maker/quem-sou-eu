// Rodar: node teste.js
const assert = require('assert');
const { TEMAS, sortear } = require('./personagens.js');

for (const t of Object.values(TEMAS)) {
  assert(t.lista.every(p => p.nome && p.dica), `linha incompleta em ${t.nome}`);
  assert.equal(new Set(t.lista.map(p => p.id)).size, t.lista.length, `repetido em ${t.nome}`);
}
const usados = new Set(['filmes:Shrek']);
const total = TEMAS.biblico.lista.length;
const nomes = Array.from({ length: total }, () => sortear(['biblico'], usados));
assert.equal(new Set(nomes).size, total);
assert(nomes.every(p => p.tema === 'biblico'));
assert(sortear(['biblico'], usados)); // acabou: recomeça
assert.equal(usados.size, 2); // sem esquecer os usados de outros temas
console.log('ok', Object.values(TEMAS).map(t => `${t.nome} ${t.lista.length}`).join(', '));
