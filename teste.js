// Rodar: node teste.js
const assert = require('assert');
const { TEMAS, sortear, rodadaDaSala } = require('./personagens.js');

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
const r1 = rodadaDaSala(123, ['biblico'], 6, 1);
assert.deepEqual(r1, rodadaDaSala(123, ['biblico'], 6, 1)); // todos os celulares veem o mesmo
assert.notDeepEqual(r1, rodadaDaSala(124, ['biblico'], 6, 1));
const nove = Array.from({ length: 9 }, (_, i) => rodadaDaSala(123, ['biblico'], 6, i + 1)).flat();
assert.equal(new Set(nove).size, 54); // sem repetir até acabar a lista
assert.equal(new Set(rodadaDaSala(123, ['biblico'], 20, 3)).size, 20); // nem dentro da rodada que dá a volta
console.log('ok', Object.values(TEMAS).map(t => `${t.nome} ${t.lista.length}`).join(', '));
