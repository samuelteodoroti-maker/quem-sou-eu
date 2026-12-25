// Cada linha: nome|dica (a dica aparece pequena, para quem está vendo a tela).
const TEMAS = {
  biblico: { nome: 'Bíblico', cor: '#ffd23f', lista: `
Adão|O primeiro homem
Eva|A primeira mulher
Caim|Matou o irmão Abel
Noé|Construiu a arca
Abraão|Pai da fé
Sara|Mãe de Isaque
Isaque|Filho de Abraão e Sara
Jacó|Pai das doze tribos
Esaú|Trocou a primogenitura por um guisado
José do Egito|Vendido pelos irmãos
Moisés|Abriu o Mar Vermelho
Arão|Irmão de Moisés
Miriã|Irmã de Moisés
Faraó|Não deixava o povo sair do Egito
Josué|Conquistou Jericó
Raabe|Escondeu os espias em Jericó
Débora|Juíza de Israel
Gideão|Venceu com 300 homens
Sansão|A força estava nos cabelos
Dalila|Traiu Sansão
Rute|Nora de Noemi
Ana|Orou por um filho e teve Samuel
Samuel|Ungiu Saul e Davi
Saul|Primeiro rei de Israel
Davi|Venceu Golias
Golias|O gigante filisteu
Salomão|O rei sábio
Elias|Subiu ao céu num redemoinho
Eliseu|Sucessor de Elias
Jezabel|Rainha que perseguiu Elias
Ester|Rainha que salvou seu povo
Jó|Exemplo de paciência
Daniel|Na cova dos leões
Nabucodonosor|Rei da Babilônia
Jonas|Engolido pelo grande peixe
Neemias|Reconstruiu os muros de Jerusalém
Isaías|Profeta que anunciou o Messias
Maria|Mãe de Jesus
João Batista|Batizou Jesus
Herodes|Rei que tentou matar o menino Jesus
Pedro|Andou sobre as águas
Judas Iscariotes|Traiu Jesus por 30 moedas
Tomé|Precisou ver para crer
Mateus|Era cobrador de impostos
Zaqueu|Subiu na árvore para ver Jesus
Lázaro|Ressuscitou depois de quatro dias
Marta|Irmã de Maria e de Lázaro
Maria Madalena|Viu Jesus ressuscitado
Nicodemos|Visitou Jesus à noite
Pôncio Pilatos|Lavou as mãos
Barrabás|Foi solto no lugar de Jesus
Estêvão|Primeiro mártir cristão
Paulo|Escreveu muitas das cartas do Novo Testamento
Timóteo|Jovem discípulo de Paulo` },
  filmes: { nome: 'Filmes', cor: '#ff6b57', lista: `
Shrek|Shrek
Burro|Shrek
Fiona|Shrek
Gato de Botas|Shrek
Simba|O Rei Leão
Mufasa|O Rei Leão
Elsa|Frozen
Olaf|Frozen
Woody|Toy Story
Buzz Lightyear|Toy Story
Nemo|Procurando Nemo
Dory|Procurando Nemo
Relâmpago McQueen|Carros
Moana|Moana
Cinderela|Cinderela
Branca de Neve|Branca de Neve e os Sete Anões
Ariel|A Pequena Sereia
Aladdin|Aladdin
Pinóquio|Pinóquio
Peter Pan|Peter Pan
Malévola|A Bela Adormecida / Malévola
Cruella|101 Dálmatas / Cruella
Po|Kung Fu Panda
Gru|Meu Malvado Favorito
Scrat|A Era do Gelo: o esquilo da noz
Homem-Aranha|Peter Parker
Homem de Ferro|Tony Stark
Hulk|Os Vingadores
Thor|Os Vingadores
Capitão América|Os Vingadores
Thanos|Vilão dos Vingadores
Pantera Negra|Rei de Wakanda
Batman|Bruce Wayne
Coringa|Inimigo do Batman
Superman|Clark Kent
Mulher-Maravilha|Princesa das amazonas
Harry Potter|Harry Potter
Hermione|Harry Potter
Voldemort|Vilão de Harry Potter
Darth Vader|Star Wars
Mestre Yoda|Star Wars
Gandalf|O Senhor dos Anéis
Gollum|O Senhor dos Anéis
Jack Sparrow|Piratas do Caribe
Willy Wonka|A Fantástica Fábrica de Chocolate
Forrest Gump|Forrest Gump
Rocky Balboa|O boxeador
Rambo|Rambo
Indiana Jones|O arqueólogo aventureiro
James Bond|Agente 007
Jack e Rose|O casal de Titanic
Exterminador do Futuro|O robô de Arnold Schwarzenegger
King Kong|O gorila gigante
E.T.|O extraterrestre
Kevin|Esqueceram de Mim
Grinch|Quis roubar o Natal
João Grilo|O Auto da Compadecida
Chicó|O Auto da Compadecida
Dona Hermínia|Minha Mãe é uma Peça
Capitão Nascimento|Tropa de Elite` },
  series: { nome: 'Séries', cor: '#3ddc97', lista: `
Chaves|Chaves
Seu Madruga|Chaves
Quico|Chaves
Chiquinha|Chaves
Dona Florinda|Chaves
Professor Girafales|Chaves
Seu Barriga|Chaves
Dona Clotilde|Chaves: a Bruxa do 71
Chapolin Colorado|Chapolin
Lineu|A Grande Família
Dona Nenê|A Grande Família
Agostinho Carrara|A Grande Família
Caco Antibes|Sai de Baixo
Magda|Sai de Baixo
Emília|Sítio do Picapau Amarelo
Visconde de Sabugosa|Sítio do Picapau Amarelo
Cuca|Sítio do Picapau Amarelo
Nino|Castelo Rá-Tim-Bum
Chris|Todo Mundo Odeia o Chris
Julius|Todo Mundo Odeia o Chris
Rochelle|Todo Mundo Odeia o Chris
Will|Um Maluco no Pedaço
Carlton|Um Maluco no Pedaço
Mr. Bean|Mr. Bean
MacGyver|Profissão: Perigo
Eleven|Stranger Things
Dustin|Stranger Things
Professor|La Casa de Papel
Tóquio|La Casa de Papel
Wandinha|Família Addams / Wandinha
Tio Chico|Família Addams
Walter White|Breaking Bad
Rachel|Friends
Joey|Friends
Sheldon Cooper|The Big Bang Theory
Dr. House|House
Michael Scott|The Office
Jon Snow|Game of Thrones
Daenerys|Game of Thrones
Rick Grimes|The Walking Dead
Thomas Shelby|Peaky Blinders
Sherlock Holmes|O detetive
Homer Simpson|Os Simpsons
Bart Simpson|Os Simpsons
Bob Esponja|Bob Esponja
Patrick Estrela|Bob Esponja
Scooby-Doo|Scooby-Doo
Salsicha|Scooby-Doo
Fred Flintstone|Os Flintstones
Goku|Dragon Ball
Naruto|Naruto
Pikachu|Pokémon
Seiya de Pégaso|Os Cavaleiros do Zodíaco
Pica-Pau|Pica-Pau
Tom e Jerry|O gato e o rato
Hannah Montana|Hannah Montana
Peppa Pig|Peppa Pig
Galinha Pintadinha|Galinha Pintadinha` },
  politicos: { nome: 'Políticos', cor: '#6ec3ff', lista: `
Lula|Presidente do Brasil
Jair Bolsonaro|Ex-presidente do Brasil
Dilma Rousseff|Primeira mulher presidente do Brasil
Michel Temer|Ex-presidente do Brasil
Fernando Henrique Cardoso|Ex-presidente do Brasil
Itamar Franco|Ex-presidente do Brasil
Fernando Collor|Ex-presidente que sofreu impeachment em 1992
José Sarney|Ex-presidente do Brasil
Tancredo Neves|Eleito presidente, morreu antes da posse
Jânio Quadros|Presidente que usava a vassoura como símbolo
João Goulart|Ex-presidente, o Jango
Juscelino Kubitschek|Construiu Brasília
Getúlio Vargas|Criou a CLT
Marechal Deodoro|Primeiro presidente do Brasil
Dom Pedro I|Proclamou a Independência
Dom Pedro II|Último imperador do Brasil
Princesa Isabel|Assinou a Lei Áurea
Ulysses Guimarães|Presidiu a Constituinte de 1988
Leonel Brizola|Governou o RS e o RJ
Enéas Carneiro|"Meu nome é Enéas!"
Geraldo Alckmin|Foi governador de São Paulo e vice de Lula
Fernando Haddad|Foi prefeito de São Paulo e ministro da Fazenda
Tarcísio de Freitas|Eleito governador de São Paulo em 2022
Marina Silva|Foi ministra do Meio Ambiente
Ciro Gomes|Foi governador do Ceará
Aécio Neves|Foi governador de Minas Gerais
João Doria|Foi governador de São Paulo
Paulo Maluf|Foi prefeito de São Paulo
Eduardo Paes|Foi prefeito do Rio de Janeiro
Sergio Moro|Ex-juiz da Lava Jato
Nikolas Ferreira|Deputado mais votado em 2022
Guilherme Boulos|Eleito deputado federal por São Paulo em 2022
Simone Tebet|Candidata a presidente em 2022
Tiririca|Palhaço que virou deputado
Romário|Craque que virou senador
Donald Trump|Presidente dos Estados Unidos
Barack Obama|Primeiro presidente negro dos EUA
Joe Biden|Ex-presidente dos Estados Unidos
Abraham Lincoln|Aboliu a escravidão nos EUA
George Washington|Primeiro presidente dos EUA
John Kennedy|Presidente dos EUA morto em 1963
Vladimir Putin|Presidente da Rússia
Volodymyr Zelensky|Presidente da Ucrânia na guerra
Emmanuel Macron|Presidente da França eleito em 2017
Angela Merkel|Governou a Alemanha por 16 anos
Margaret Thatcher|A Dama de Ferro
Winston Churchill|Premiê britânico na Segunda Guerra
Nelson Mandela|Primeiro presidente negro da África do Sul
Mahatma Gandhi|Líder da independência da Índia
Javier Milei|Presidente da Argentina eleito em 2023
Fidel Castro|Governou Cuba
Napoleão Bonaparte|Imperador da França` },
  famosos: { nome: 'Famosos', cor: '#d7a2ff', lista: `
Silvio Santos|Dono do SBT
Faustão|Apresentador do Domingão
Gugu Liberato|Apresentador do Domingo Legal
Hebe Camargo|Rainha da TV brasileira
Xuxa|Rainha dos Baixinhos
Eliana|Apresentadora
Angélica|Apresentadora que cantava Vou de Táxi
Luciano Huck|Apresentador
Ana Maria Braga|Apresentadora do Louro José
Ratinho|Apresentador do SBT
Rodrigo Faro|Apresentador
Celso Portiolli|Apresentador do Domingo Legal
William Bonner|Apresentou o Jornal Nacional
Fátima Bernardes|Jornalista e apresentadora
Galvão Bueno|Narrador esportivo
Renato Aragão|O Didi
Mussum|Um dos Trapalhões
Tom Cavalcante|Humorista
Whindersson Nunes|Humorista e youtuber
Paulo Gustavo|Ator, a Dona Hermínia
Fernanda Montenegro|Atriz de Central do Brasil
Tony Ramos|Ator de novelas
Lázaro Ramos|Ator
Pelé|Rei do futebol
Neymar|Jogador de futebol
Ronaldo Fenômeno|Jogador de futebol
Ronaldinho Gaúcho|Jogador de futebol
Zico|Ídolo do Flamengo
Marta|Rainha do futebol
Lionel Messi|Craque argentino
Cristiano Ronaldo|Craque português
Ayrton Senna|Piloto de Fórmula 1
Rebeca Andrade|Ginasta campeã olímpica
Rayssa Leal|Skatista, a Fadinha
Usain Bolt|O homem mais rápido do mundo
Michael Jordan|Lenda do basquete
Roberto Carlos|O Rei da música brasileira
Ivete Sangalo|Cantora de axé
Zeca Pagodinho|Sambista
Tim Maia|Cantor de soul
Luiz Gonzaga|Rei do Baião
Marília Mendonça|Rainha da sofrência
Gusttavo Lima|Cantor sertanejo
Zezé Di Camargo|Cantor sertanejo
Sandy|Cantora, fazia dupla com Junior
Aline Barros|Cantora gospel
Fernandinho|Cantor gospel
Thalles Roberto|Cantor gospel
Cassiane|Cantora gospel
Michael Jackson|Rei do Pop
Elvis Presley|Rei do Rock
Beyoncé|Cantora
Taylor Swift|Cantora
Will Smith|Ator
Tom Cruise|Ator de Missão Impossível
Charlie Chaplin|Astro do cinema mudo
Albert Einstein|Físico da relatividade
Santos Dumont|Inventor do 14-Bis
Bill Gates|Fundador da Microsoft
Elon Musk|Dono da Tesla e da SpaceX` },
};

for (const [id, t] of Object.entries(TEMAS)) {
  t.lista = t.lista.trim().split('\n').map(linha => {
    const [nome, dica] = linha.split('|');
    return { id: `${id}:${nome}`, tema: id, nome, dica };
  });
}

// Não repete até acabarem os personagens dos temas escolhidos. Altera `usados` (Set).
function sortear(temas, usados) {
  const todos = temas.flatMap(t => TEMAS[t].lista);
  let livres = todos.filter(p => !usados.has(p.id));
  if (!livres.length) {
    todos.forEach(p => usados.delete(p.id));
    livres = todos;
  }
  const p = livres[Math.floor(Math.random() * livres.length)];
  usados.add(p.id);
  return p;
}

// Mesma semente = mesmo sorteio em todos os celulares, sem precisar de servidor.
function rodadaDaSala(semente, temas, quantos, rodada) {
  const lista = temas.flatMap(t => TEMAS[t].lista);
  let s = semente >>> 0;
  const acaso = () => { // mulberry32
    s = (s + 0x6D2B79F5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 2 ** 32;
  };
  for (let i = lista.length - 1; i > 0; i--) {
    const j = Math.floor(acaso() * (i + 1));
    [lista[i], lista[j]] = [lista[j], lista[i]];
  }
  return Array.from({ length: quantos }, (_, i) => lista[((rodada - 1) * quantos + i) % lista.length]);
}

if (typeof module !== 'undefined') module.exports = { TEMAS, sortear, rodadaDaSala };
