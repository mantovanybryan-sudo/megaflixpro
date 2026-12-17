/* ==========================================================================
   MEGA FLIX PRO — Catálogo de dados
   Títulos reais de filmes e séries. Metadados factuais (ano, gênero, elenco,
   duração) e sinopses originais escritas para este projeto (resumos próprios,
   sem reprodução de textos de terceiros). Imagens são ilustrações temáticas
   genéricas — não representam personagens ou artes oficiais.
   ========================================================================== */

/* Gera URLs de imagem via endpoint de text-to-image (sem placeholders). */
const IMG = (prompt, size) =>
  `https://coresg-normal.trae.ai/api/ide/v1/text_to_image?prompt=${encodeURIComponent(
    prompt
  )}&image_size=${size}`;

const cat = (id, o) => ({
  id,
  tipo: "filme",
  generos: [],
  elenco: [],
  nota: 7.5,
  duracao: "1h 45min",
  ano: 2025,
  destaque: false,
  ...o,
});

const CATALOG = [
  /* ------------------------------- FILMES ------------------------------- */
  cat("interestelar", {
    titulo: "Interestelar",
    ano: 2014,
    generos: ["Ficção Científica", "Aventura"],
    nota: 8.7,
    duracao: "2h 49min",
    classificacao: "12",
    sinopse:
      "Um ex-piloto aceita liderar uma missão através de um buraco de minhoca em busca de um novo lar para a humanidade, enquanto na Terra o tempo escorre mais rápido do que ele imagina.",
    elenco: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain", "Michael Caine"],
    poster: IMG(
      "cinematic sci-fi poster, lone astronaut silhouette before a giant glowing cosmic vortex, epic space scale, blue and amber tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, vast luminous wormhole in deep space, tiny spacecraft silhouette, epic cosmic scale, no text",
      "landscape_16_9"
    ),
  }),
  cat("o-poderoso-chefao", {
    titulo: "O Poderoso Chefão",
    ano: 1972,
    generos: ["Drama", "Policial"],
    nota: 9.2,
    duracao: "2h 55min",
    classificacao: "16",
    sinopse:
      "O patriarca de uma poderosa família da máfia em Nova York tenta passar o controle dos negócios ao filho mais relutante, enquanto protege o império das rivalidades entre facções.",
    elenco: ["Marlon Brando", "Al Pacino", "James Caan", "Robert Duvall"],
    poster: IMG(
      "cinematic crime drama poster, moody low-key portrait of a powerful man in a tuxedo, warm shadows, 1970s film grain, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, dim ornate study with warm moody lighting, classic 1970s atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("pulp-fiction", {
    titulo: "Pulp Fiction: Tempo de Violência",
    ano: 1994,
    generos: ["Crime", "Drama"],
    nota: 8.9,
    duracao: "2h 34min",
    classificacao: "18",
    sinopse:
      "As histórias de dois assassinos de aluguel, um boxeador e a esposa de um gângster se cruzam em Los Angeles numa trama não linear sobre acaso, violência e redenção.",
    elenco: ["John Travolta", "Samuel L. Jackson", "Uma Thurman", "Bruce Willis"],
    poster: IMG(
      "cinematic crime poster, two silhouetted men in suits with handguns, retro diner neon glow, warm gritty tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, retro diner interior at night with neon glow, gritty 1990s mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("a-origem", {
    titulo: "A Origem",
    ano: 2010,
    generos: ["Ficção Científica", "Ação"],
    nota: 8.8,
    duracao: "2h 28min",
    classificacao: "14",
    sinopse:
      "Um especialista em invadir sonhos recebe a missão quase impossível de plantar uma ideia na mente de um herdeiro, o que o obriga a mergulhar em camadas cada vez mais profundas do inconsciente.",
    elenco: ["Leonardo DiCaprio", "Joseph Gordon-Levitt", "Elliot Page", "Tom Hardy"],
    poster: IMG(
      "cinematic sci-fi poster, man in a suit before a folding city skyline, surreal dream imagery, cool blue tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, surreal city street folding over itself like a dream, cool cinematic tones, no text",
      "landscape_16_9"
    ),
  }),
  cat("o-cavaleiro-das-trevas", {
    titulo: "O Cavaleiro das Trevas",
    ano: 2008,
    generos: ["Ação", "Crime"],
    nota: 9.0,
    duracao: "2h 32min",
    classificacao: "12",
    sinopse:
      "Quando um criminoso imprevisível mergulha a cidade de Gotham no caos, o vigilante enfrenta dilemas que colocam à prova os limites entre justiça e vingança.",
    elenco: ["Christian Bale", "Heath Ledger", "Aaron Eckhart", "Gary Oldman"],
    poster: IMG(
      "cinematic superhero crime poster, dark armored vigilante silhouette on a rainy rooftop, city night skyline, cold blue and amber, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, dark city skyline at night with rain and glowing windows, brooding atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("matrix", {
    titulo: "Matrix",
    ano: 1999,
    generos: ["Ficção Científica", "Ação"],
    nota: 8.7,
    duracao: "2h 16min",
    classificacao: "14",
    sinopse:
      "Um programador descobre que a realidade é uma simulação controlada por máquinas e é recrutado por um grupo de rebeldes para libertar a humanidade.",
    elenco: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss", "Hugo Weaving"],
    poster: IMG(
      "cinematic cyberpunk poster, figure in a long dark coat in a room of falling green digital code, cool green tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, dim room filled with cascading green digital code, cyberpunk atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("forrest-gump", {
    titulo: "Forrest Gump: O Contador de Histórias",
    ano: 1994,
    generos: ["Drama", "Romance"],
    nota: 8.8,
    duracao: "2h 22min",
    classificacao: "12",
    sinopse:
      "Um homem simples do Alabama atravessa décadas turbulentas da história americana sem perder a fé na vida nem o amor por sua amiga de infância.",
    elenco: ["Tom Hanks", "Robin Wright", "Gary Sinise", "Sally Field"],
    poster: IMG(
      "cinematic drama poster, man sitting on a park bench with a box of chocolates, warm nostalgic light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, sunlit southern park path with a lone bench, warm nostalgic tones, no text",
      "landscape_16_9"
    ),
  }),
  cat("parasita", {
    titulo: "Parasita",
    ano: 2019,
    generos: ["Drama", "Suspense"],
    nota: 8.5,
    duracao: "2h 12min",
    classificacao: "16",
    sinopse:
      "Uma família pobre se infiltra aos poucos na casa de uma família rica, mas o equilíbrio frágil entre os dois mundos desanda de forma imprevisível.",
    elenco: ["Song Kang-ho", "Lee Sun-kyun", "Cho Yeo-jeong", "Choi Woo-shik"],
    poster: IMG(
      "cinematic drama thriller poster, modern minimal house half underground, split light and shadow, tense mood, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, sleek modern house interior with stark light contrast, unsettling calm, no text",
      "landscape_16_9"
    ),
  }),
  cat("cidade-de-deus", {
    titulo: "Cidade de Deus",
    ano: 2002,
    generos: ["Crime", "Drama"],
    nota: 8.6,
    duracao: "2h 10min",
    classificacao: "18",
    sinopse:
      "Entre as décadas de 1960 e 1980, a vida de jovens numa favela do Rio de Janeiro é moldada pelo avanço do crime organizado e pela violência que devora o bairro.",
    elenco: ["Alexandre Rodrigues", "Leandro Firmino", "Matheus Nachtergaele", "Seu Jorge"],
    poster: IMG(
      "cinematic crime drama poster, young boy running through a colorful favela alley at golden hour, documentary realism, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, vibrant crowded favela rooftops at sunset, warm gritty realism, no text",
      "landscape_16_9"
    ),
  }),
  cat("whiplash", {
    titulo: "Whiplash: Em Busca da Perfeição",
    ano: 2014,
    generos: ["Drama", "Música"],
    nota: 8.5,
    duracao: "1h 47min",
    classificacao: "14",
    sinopse:
      "Um jovem baterista entra num conservatório de elite e se entrega a uma disputa obsessiva e cruel com um maestro que exige a perfeição a qualquer custo.",
    elenco: ["Miles Teller", "J.K. Simmons", "Paul Reiser", "Melissa Benoist"],
    poster: IMG(
      "cinematic drama poster, sweat-covered drummer mid-performance, dramatic stage spotlight, intense mood, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, dim jazz rehearsal room with a drum kit under a single spotlight, tense mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("coringa", {
    titulo: "Coringa",
    ano: 2019,
    generos: ["Drama", "Crime"],
    nota: 8.4,
    duracao: "2h 02min",
    classificacao: "16",
    sinopse:
      "Um comediante fracassado e solitário numa metrópole indiferente é empurrado à beira do abismo até se transformar numa figura imprevisível.",
    elenco: ["Joaquin Phoenix", "Robert De Niro", "Zazie Beetz", "Frances Conroy"],
    poster: IMG(
      "cinematic drama poster, lonely clown in a crowded neon city street, melancholic expression, teal and amber, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, long neon city staircase at dusk, lonely moody atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("duna", {
    titulo: "Duna",
    ano: 2021,
    generos: ["Ficção Científica", "Aventura"],
    nota: 8.0,
    duracao: "2h 35min",
    classificacao: "14",
    sinopse:
      "O herdeiro de uma casa nobre é jogado numa disputa intergaláctica por um planeta desértico cuja substância mais valiosa decide o futuro do universo.",
    elenco: ["Timothée Chalamet", "Rebecca Ferguson", "Zendaya", "Oscar Isaac"],
    poster: IMG(
      "cinematic sci-fi epic poster, robed figure walking across giant desert dunes, twin moons, warm sand tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, colossal desert dunes under a hazy sky with two moons, epic scale, no text",
      "landscape_16_9"
    ),
  }),
  cat("o-senhor-dos-aneis", {
    titulo: "O Senhor dos Anéis: O Retorno do Rei",
    ano: 2003,
    generos: ["Fantasia", "Aventura"],
    nota: 9.0,
    duracao: "3h 21min",
    classificacao: "14",
    sinopse:
      "Enquanto exércitos marcham para a batalha final, um pequeno hobbit carrega sozinho o único objeto capaz de derrotar o senhor das sombras.",
    elenco: ["Elijah Wood", "Viggo Mortensen", "Ian McKellen", "Liv Tyler"],
    poster: IMG(
      "epic fantasy poster, tiny figure before a colossal dark mountain gate, epic scale, gold and ash tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, vast fantasy battlefield before a dark fortress, epic epic scale, no text",
      "landscape_16_9"
    ),
  }),
  cat("corra", {
    titulo: "Corra!",
    ano: 2017,
    generos: ["Terror", "Suspense"],
    nota: 7.8,
    duracao: "1h 44min",
    classificacao: "16",
    sinopse:
      "Um jovem visita a família da namorada num fim de semana no campo e percebe, tarde demais, que os anfitriões escondem intenções sinistras.",
    elenco: ["Daniel Kaluuya", "Allison Williams", "Bradley Whitford", "Catherine Keener"],
    poster: IMG(
      "cinematic horror poster, tense close-up of a man with wide fearful eyes, cold clinical lighting, unsettling, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, quiet suburban house at dusk with an unsettling calm, no text",
      "landscape_16_9"
    ),
  }),
  cat("la-la-land", {
    titulo: "La La Land: Cantando Estações",
    ano: 2016,
    generos: ["Musical", "Romance"],
    nota: 8.0,
    duracao: "2h 08min",
    classificacao: "12",
    sinopse:
      "Um pianista de jazz e uma aspirante a atriz se apaixonam em Los Angeles enquanto tentam conciliar sonhos ambiciosos com o amor que os une.",
    elenco: ["Ryan Gosling", "Emma Stone", "John Legend", "Rosemarie DeWitt"],
    poster: IMG(
      "cinematic musical romance poster, couple dancing among glowing city lights at dusk, vibrant colors, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, couple dancing on a hillside overlooking a glowing city at twilight, no text",
      "landscape_16_9"
    ),
  }),
  cat("toy-story", {
    titulo: "Toy Story",
    ano: 1995,
    generos: ["Animação", "Aventura", "Comédia"],
    nota: 8.3,
    duracao: "1h 21min",
    classificacao: "L",
    sinopse:
      "Um cowboy de brinquedo tem seu posto de favorito ameaçado pela chegada de um moderno guardião espacial e precisa aprender a dividir o quarto — e o afeto do dono.",
    elenco: ["Tom Hanks", "Tim Allen", "Don Rickles", "Jim Varney"],
    poster: IMG(
      "colorful animated poster, friendly cowboy and space ranger toys on a child's bedroom floor, warm playful light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, sunlit child bedroom full of colorful toys, warm nostalgic atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("gladiador", {
    titulo: "Gladiador",
    ano: 2000,
    generos: ["Ação", "Drama"],
    nota: 8.5,
    duracao: "2h 35min",
    classificacao: "14",
    sinopse:
      "Traído por um imperador ciumento, um general romano é vendido como escravo e sobe na arena de gladiadores em busca de justiça.",
    elenco: ["Russell Crowe", "Joaquin Phoenix", "Connie Nielsen", "Oliver Reed"],
    poster: IMG(
      "cinematic epic poster, armored gladiator standing in a dusty arena, dramatic golden light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, vast ancient Roman arena full of crowds in golden dust light, no text",
      "landscape_16_9"
    ),
  }),
  cat("o-silencio-dos-inocentes", {
    titulo: "O Silêncio dos Inocentes",
    ano: 1991,
    generos: ["Suspense", "Crime"],
    nota: 8.6,
    duracao: "1h 58min",
    classificacao: "16",
    sinopse:
      "Uma jovem agente do FBI pede ajuda a um brilhante psiquiatra encarcerado para capturar outro assassino em série, num jogo psicológico de alto risco.",
    elenco: ["Jodie Foster", "Anthony Hopkins", "Scott Glenn", "Ted Levine"],
    poster: IMG(
      "cinematic thriller poster, tense face behind a glass barrier, cold clinical lighting, unsettling, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, stark dim prison corridor with cold lighting, tense atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("homem-aranha-sem-volta-para-casa", {
    titulo: "Homem-Aranha: Sem Volta para Casa",
    ano: 2021,
    generos: ["Ação", "Aventura"],
    nota: 8.2,
    duracao: "2h 28min",
    classificacao: "12",
    sinopse:
      "Com sua identidade revelada, o herói pede um feitiço para apagar o segredo e acaba abrindo portais que trazem ameaças de outras realidades.",
    elenco: ["Tom Holland", "Zendaya", "Benedict Cumberbatch", "Jacob Batalon"],
    poster: IMG(
      "cinematic superhero poster, city rooftops at dusk with glowing magic portals, dramatic light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, night city skyline with glowing circular magic portals, epic mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("oppenheimer", {
    titulo: "Oppenheimer",
    ano: 2023,
    generos: ["Drama", "História"],
    nota: 8.4,
    duracao: "3h 00min",
    classificacao: "16",
    sinopse:
      "A história do físico que liderou o projeto da primeira bomba atômica e depois enfrentou o peso moral e político de sua criação.",
    elenco: ["Cillian Murphy", "Emily Blunt", "Robert Downey Jr.", "Matt Damon"],
    poster: IMG(
      "cinematic biopic poster, silhouetted scientist before blinding white light, dramatic contrast, warm and cold tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, dramatic sky with towering cloud and blinding light in a desert, epic somber tone, no text",
      "landscape_16_9"
    ),
  }),

  /* ------------------------------- SÉRIES ------------------------------- */
  cat("breaking-bad", {
    titulo: "Breaking Bad",
    ano: 2008,
    tipo: "serie",
    generos: ["Crime", "Drama"],
    nota: 9.5,
    temporadas: 5,
    classificacao: "16",
    sinopse:
      "Um professor de química do ensino médio, diagnosticado com câncer, começa a fabricar drogas sintéticas para sustentar a família e mergulha num caminho sem volta.",
    elenco: ["Bryan Cranston", "Aaron Paul", "Anna Gunn", "Giancarlo Esposito"],
    poster: IMG(
      "cinematic crime series poster, lone man in a gas mask in a dusty desert, harsh sun, gritty tone, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, endless New Mexico desert under harsh sun with a lone RV, gritty mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("game-of-thrones", {
    titulo: "A Guerra dos Tronos",
    ano: 2011,
    tipo: "serie",
    generos: ["Fantasia", "Drama"],
    nota: 9.2,
    temporadas: 8,
    classificacao: "16",
    sinopse:
      "Nobres famílias disputam o trono de um continente enquanto um antigo mal além da grande muralha ameaça todos os reinos.",
    elenco: ["Emilia Clarke", "Peter Dinklage", "Kit Harington", "Lena Headey"],
    poster: IMG(
      "epic fantasy series poster, iron throne in a dark hall, cold light, regal and ominous, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, colossal icy wall stretching across a frozen landscape, epic scale, no text",
      "landscape_16_9"
    ),
  }),
  cat("stranger-things", {
    titulo: "Stranger Things",
    ano: 2016,
    tipo: "serie",
    generos: ["Ficção Científica", "Terror"],
    nota: 8.7,
    temporadas: 4,
    classificacao: "14",
    sinopse:
      "O desaparecimento de um menino numa cidade pequena revela experimentos secretos, uma garota com poderes e uma ameaça vinda de outra dimensão.",
    elenco: ["Millie Bobby Brown", "Finn Wolfhard", "Winona Ryder", "David Harbour"],
    poster: IMG(
      "cinematic retro sci-fi series poster, kids on bicycles at night facing a glowing red rift, 1980s mood, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, small-town street at night with a glowing red dimensional rift, eerie 1980s mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("round-6", {
    titulo: "Round 6",
    ano: 2021,
    tipo: "serie",
    generos: ["Suspense", "Drama"],
    nota: 8.0,
    temporadas: 2,
    classificacao: "16",
    sinopse:
      "Endividados aceitam disputar brincadeiras infantis por um prêmio milionário sem saber que perder custa a própria vida.",
    elenco: ["Lee Jung-jae", "Park Hae-soo", "Jung Ho-yeon", "Wi Ha-joon"],
    poster: IMG(
      "cinematic thriller series poster, players in numbered tracksuits in a colorful surreal room, cold light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, vast surreal colorful playground with eerie cold lighting, no text",
      "landscape_16_9"
    ),
  }),
  cat("the-last-of-us", {
    titulo: "The Last of Us",
    ano: 2023,
    tipo: "serie",
    generos: ["Drama", "Ficção Científica"],
    nota: 8.7,
    temporadas: 1,
    classificacao: "16",
    sinopse:
      "Após uma pandemia devastar o mundo, um contrabandista escolta uma adolescente imune através de uma América em ruínas.",
    elenco: ["Pedro Pascal", "Bella Ramsey", "Anna Torv", "Gabriel Luna"],
    poster: IMG(
      "cinematic post-apocalyptic series poster, two figures walking through an overgrown ruined city, muted green tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, abandoned city street reclaimed by nature, quiet post-apocalyptic mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("dark", {
    titulo: "Dark",
    ano: 2017,
    tipo: "serie",
    generos: ["Ficção Científica", "Mistério"],
    nota: 8.7,
    temporadas: 3,
    classificacao: "16",
    sinopse:
      "O sumiço de crianças numa cidade alemã expõe conexões entre quatro famílias e segredos que cruzam gerações e linhas do tempo.",
    elenco: ["Louis Hofmann", "Karoline Eichhorn", "Lisa Vicari", "Maja Schöne"],
    poster: IMG(
      "cinematic mystery series poster, foggy German forest with a cave entrance, cold desaturated tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, dense foggy pine forest with an ominous cave opening, cold mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("chernobyl", {
    titulo: "Chernobyl",
    ano: 2019,
    tipo: "serie",
    generos: ["Drama", "História"],
    nota: 9.4,
    temporadas: 1,
    classificacao: "16",
    sinopse:
      "A reconstituição do maior acidente nuclear da história e da corrida desesperada para conter suas consequências.",
    elenco: ["Jared Harris", "Stellan Skarsgård", "Emily Watson", "Paul Ritter"],
    poster: IMG(
      "cinematic drama series poster, silhouettes of workers before a colossal industrial structure at night, grim cold tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, enormous abandoned industrial plant at night under grey sky, somber mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("sherlock", {
    titulo: "Sherlock",
    ano: 2010,
    tipo: "serie",
    generos: ["Crime", "Mistério"],
    nota: 9.1,
    temporadas: 4,
    classificacao: "14",
    sinopse:
      "O detetive consultor mais famoso da ficção resolve crimes em Londres ao lado do inseparável doutor Watson.",
    elenco: ["Benedict Cumberbatch", "Martin Freeman", "Una Stubbs", "Rupert Graves"],
    poster: IMG(
      "cinematic mystery series poster, sharp-dressed detective in a rainy London street, moody blue tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, moody rainy London street with classic architecture at night, no text",
      "landscape_16_9"
    ),
  }),
  cat("peaky-blinders", {
    titulo: "Peaky Blinders",
    ano: 2013,
    tipo: "serie",
    generos: ["Crime", "Drama"],
    nota: 8.8,
    temporadas: 6,
    classificacao: "16",
    sinopse:
      "Uma gangue de Birmingham do pós-Primeira Guerra ascende no crime sob a liderança implacável de seu chefe.",
    elenco: ["Cillian Murphy", "Paul Anderson", "Helen McCrory", "Tom Hardy"],
    poster: IMG(
      "cinematic crime series poster, man in a flat cap and long coat on an industrial street, smoky grey tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, smoky industrial British street at dusk, early 1900s mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("la-casa-de-papel", {
    titulo: "La Casa de Papel",
    ano: 2017,
    tipo: "serie",
    generos: ["Crime", "Suspense"],
    nota: 8.2,
    temporadas: 5,
    classificacao: "16",
    sinopse:
      "Um mentor reúne um grupo de ladrões com codinomes de cidades para o maior assalto a uma casa da moeda já planejado.",
    elenco: ["Úrsula Corberó", "Álvaro Morte", "Itziar Ituño", "Pedro Alonso"],
    poster: IMG(
      "cinematic heist series poster, group of robbers in red jumpsuits with masks, dramatic lighting, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, group of figures in red jumpsuits before a grand classical building, tense mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("the-boys", {
    titulo: "The Boys",
    ano: 2019,
    tipo: "serie",
    generos: ["Ação", "Ficção Científica"],
    nota: 8.7,
    temporadas: 4,
    classificacao: "18",
    sinopse:
      "Um grupo de vigilantes comuns decide derrubar super-heróis corruptos protegidos por uma megacorporação.",
    elenco: ["Karl Urban", "Jack Quaid", "Antony Starr", "Erin Moriarty"],
    poster: IMG(
      "cinematic action series poster, gritty vigilantes silhouette against a corporate cityscape, bold red tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, sleek corporate skyscraper lobby with harsh lighting, satirical mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("wandinha", {
    titulo: "Wandinha",
    ano: 2022,
    tipo: "serie",
    generos: ["Comédia", "Fantasia", "Mistério"],
    nota: 8.1,
    temporadas: 1,
    classificacao: "14",
    sinopse:
      "A filha mais sombria de uma excêntrica família investiga crimes misteriosos numa academia para jovens fora do comum.",
    elenco: ["Jenna Ortega", "Catherine Zeta-Jones", "Gwendoline Christie", "Riki Lindhome"],
    poster: IMG(
      "cinematic mystery series poster, pale girl with dark braids in a gothic academy hallway, cold violet tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, gothic academy hall with tall windows and dark wood, moody atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("the-mandalorian", {
    titulo: "The Mandalorian",
    ano: 2019,
    tipo: "serie",
    generos: ["Ficção Científica", "Aventura"],
    nota: 8.7,
    temporadas: 3,
    classificacao: "12",
    sinopse:
      "Um caçador de recompensas solitário numa galáxia distante aceita proteger uma criança misteriosa e vira alvo de impérios e mercenários.",
    elenco: ["Pedro Pascal", "Carl Weathers", "Giancarlo Esposito", "Katee Sackhoff"],
    poster: IMG(
      "cinematic space western series poster, armored bounty hunter silhouette in a dusty alien desert town, warm tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, dusty alien desert town at sunset with two suns, western sci-fi vibe, no text",
      "landscape_16_9"
    ),
  }),

  /* ---------------------- LANÇAMENTOS 2026 (reais) ---------------------- */
  cat("homem-aranha-um-novo-dia", {
    titulo: "Homem-Aranha: Um Novo Dia",
    ano: 2026,
    generos: ["Ação", "Aventura", "Ficção Científica"],
    nota: 7.8,
    classificacao: "12",
    destaque: true,
    sinopse:
      "Sem que ninguém se lembre de quem ele é, Peter Parker equilibra a vida de herói em tempo integral com a solidão — até que uma transformação inesperada ameace a cidade e as pessoas que ele ama.",
    elenco: ["Tom Holland", "Zendaya", "Sadie Sink", "Jon Bernthal", "Mark Ruffalo"],
    poster: IMG(
      "cinematic superhero poster, masked hero silhouette crouched on a city rooftop at dusk, urban New York skyline, red and blue tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, hero silhouette perched on a New York rooftop at golden dusk, sprawling skyline, no text",
      "landscape_16_9"
    ),
  }),
  cat("a-odisseia", {
    titulo: "A Odisseia",
    ano: 2026,
    generos: ["Aventura", "Ação", "Drama"],
    nota: 8.3,
    duracao: "2h 52min",
    classificacao: "16",
    destaque: true,
    sinopse:
      "O rei Odisseu enfrenta uma viagem longa e perigosa de volta para casa após a guerra, cruzando mares, criaturas e a fúria dos deuses para reencontrar sua família.",
    elenco: ["Matt Damon", "Tom Holland", "Anne Hathaway", "Robert Pattinson", "Charlize Theron"],
    poster: IMG(
      "cinematic epic poster, ancient Greek warrior in bronze armor on a ship at stormy sea, dramatic sky, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, ancient wooden ship crossing a vast stormy sea under dramatic clouds, epic scale, no text",
      "landscape_16_9"
    ),
  }),
  cat("toy-story-5", {
    titulo: "Toy Story 5",
    ano: 2026,
    generos: ["Animação", "Aventura", "Comédia"],
    duracao: "1h 42min",
    classificacao: "L",
    destaque: true,
    sinopse:
      "Quando uma nova tecnologia encanta a dona dos brinquedos, Woody, Buzz e a turma precisam disputar a atenção dela e provar que ainda têm o seu valor.",
    elenco: ["Tom Hanks", "Tim Allen", "Joan Cusack", "Conan O'Brien", "Greta Lee"],
    poster: IMG(
      "colorful animated poster, group of classic toys on a child's bedroom floor with a glowing tablet, warm playful light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, cozy child bedroom full of colorful toys lit by warm afternoon light, no text",
      "landscape_16_9"
    ),
  }),
  cat("michael", {
    titulo: "Michael",
    ano: 2026,
    generos: ["Drama", "Música"],
    nota: 7.3,
    classificacao: "14",
    sinopse:
      "A trajetória de Michael Jackson, do menino prodígio à frente do Jackson 5 ao artista visionário que redefiniu a música pop e a cultura mundial.",
    elenco: ["Jaafar Jackson", "Nia Long", "Colman Domingo", "Juliano Valdi"],
    poster: IMG(
      "cinematic music biopic poster, silhouette of a performer under a single spotlight on a grand stage, gold and black tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, empty concert stage with a single spotlight and glowing dust, dramatic mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("super-mario-galaxy", {
    titulo: "Super Mario Galaxy: O Filme",
    ano: 2026,
    generos: ["Animação", "Aventura", "Comédia"],
    duracao: "1h 38min",
    classificacao: "L",
    destaque: true,
    sinopse:
      "Mario e Luigi partem numa aventura pelo espaço para deter Bowser Jr., que tenta libertar o pai e reerguer o legado da família entre as estrelas.",
    elenco: ["Chris Pratt", "Anya Taylor-Joy", "Jack Black", "Donald Glover", "Brie Larson"],
    poster: IMG(
      "colorful animated space poster, two cheerful plumber characters in astronaut gear on a glowing planetoid, vibrant cosmic colors, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, vibrant whimsical galaxy with glowing planets and colorful stars, playful animated style, no text",
      "landscape_16_9"
    ),
  }),
  cat("o-diabo-veste-prada-2", {
    titulo: "O Diabo Veste Prada 2",
    ano: 2026,
    generos: ["Comédia", "Drama"],
    duracao: "1h 59min",
    classificacao: "12",
    sinopse:
      "Miranda Priestly agora disputa espaço com sua ex-assistente Emily, transformada em executiva rival, numa guerra por anunciantes enquanto o mercado impresso encolhe e a aposentadoria se aproxima.",
    elenco: ["Meryl Streep", "Anne Hathaway", "Emily Blunt", "Stanley Tucci", "Kenneth Branagh"],
    poster: IMG(
      "cinematic fashion drama poster, elegant executives in a sleek modern office, glossy magazine covers, chic cool tones, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, stylish modern magazine office with glass walls and city view, chic atmosphere, no text",
      "landscape_16_9"
    ),
  }),
  cat("devoradores-de-estrelas", {
    titulo: "Devoradores de Estrelas",
    ano: 2026,
    generos: ["Ficção Científica", "Aventura"],
    nota: 8.2,
    duracao: "2h 36min",
    classificacao: "14",
    destaque: true,
    sinopse:
      "Um professor de ciências acorda sozinho numa nave, sem lembrar quem é, e descobre que carrega a última esperança de salvar a Terra de uma ameaça que consome estrelas.",
    elenco: ["Ryan Gosling"],
    poster: IMG(
      "cinematic sci-fi poster, lone astronaut floating before a vast dying star, glowing cosmic light, awe and warmth, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, small spacecraft drifting toward a colossal glowing star in deep space, epic scale, no text",
      "landscape_16_9"
    ),
  }),
  cat("pegasus-3", {
    titulo: "Pegasus 3",
    ano: 2026,
    generos: ["Comédia", "Ação"],
    duracao: "2h 05min",
    classificacao: "12",
    sinopse:
      "O piloto Zhang Chi volta às pistas como técnico de uma nova equipe no rali Muchen 100, encarando rivais de elite e desafios que vão muito além da corrida.",
    elenco: ["Shen Teng", "Yin Zheng", "Huang Jingyu", "Fan Chengcheng", "Duan Yihong"],
    poster: IMG(
      "cinematic motorsport poster, rally car drifting in a cloud of dust, speed and motion, warm golden light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, rally car speeding across a dusty mountain road at golden hour, dynamic motion, no text",
      "landscape_16_9"
    ),
  }),
  cat("minions-e-monstros", {
    titulo: "Minions e Monstros",
    ano: 2026,
    generos: ["Animação", "Comédia", "Aventura"],
    classificacao: "L",
    sinopse:
      "Na Hollywood da década de 1920, os Minions tentam virar estrelas do cinema e acabam libertando monstros pelo mundo que eles mesmos terão de enfrentar.",
    elenco: ["Pierre Coffin", "Trey Parker", "Jesse Eisenberg", "Christoph Waltz", "Jeff Bridges"],
    poster: IMG(
      "colorful animated comedy poster, little yellow characters in 1920s Hollywood film studio, vintage cinema props, playful light, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, whimsical 1920s Hollywood film set with vintage cameras and spotlights, playful mood, no text",
      "landscape_16_9"
    ),
  }),
  cat("obsessao", {
    titulo: "Obsessão",
    ano: 2026,
    generos: ["Terror", "Suspense"],
    classificacao: "16",
    sinopse:
      "Um atendente de loja usa um brinquedo mágico para fazer a garota que ama se apaixonar por ele — e descobre, tarde demais, que o desejo realizado pode ser perigoso.",
    elenco: ["Michael Johnston", "Inde Navarrette"],
    poster: IMG(
      "cinematic horror poster, ordinary shop clerk lit by cold light, unsettling tense mood, dark background, no text",
      "portrait_4_3"
    ),
    backdrop: IMG(
      "cinematic film still, quiet dim convenience store at night with cold fluorescent light, eerie mood, no text",
      "landscape_16_9"
    ),
  }),
];

/* Índice rápido por id */
const CATALOG_BY_ID = Object.fromEntries(CATALOG.map((m) => [m.id, m]));

/* Lista completa de gêneros (ordenada) */
const GENEROS = [...new Set(CATALOG.flatMap((m) => m.generos))].sort();
