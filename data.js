/* Dados de edição: troque as categorias demonstrativas pela lista aprovada pelo organizador. */
window.GAME_AWARDS_CONFIG = {
  editionLabel: "EDIÇÃO DEMONSTRATIVA",
  scoring: {
    category: 1,
    extra: 2,
    extraLimit: 3
  },
  categories: [
    {
      id: "demo-category-01",
      name: "Categoria de demonstração 01",
      nominees: ["Opção demonstrativa A", "Opção demonstrativa B", "Opção demonstrativa C"]
    },
    {
      id: "demo-category-02",
      name: "Categoria de demonstração 02",
      nominees: ["Opção demonstrativa D", "Opção demonstrativa E", "Opção demonstrativa F"]
    },
    {
      id: "demo-category-03",
      name: "Categoria de demonstração 03",
      nominees: ["Opção demonstrativa G", "Opção demonstrativa H", "Opção demonstrativa I"]
    }
  ],
  extraBets: [
    "Kojima no palco apresentando algum jogo",
    "Trailer de Intergalactic da Naughty Dog",
    "Final Fantasy XVII anunciado",
    "Gameplay de The Witcher 4",
    "Elden Ring 2",
    "Jogo novo Souls da FromSoftware anunciado",
    "Jogo novo surpresa da Capcom anunciado",
    "Trailer com gameplay de Persona 6",
    "Trailer com gameplay de Knights of the Old Republic Remake",
    "Injustice 3 anunciado"
  ],
  submission: {
    /* Configure com um endpoint público de Apps Script que responda JSON { "ok": true }.
       URL vazia mantém o envio bloqueado e impede uma confirmação falsa. */
    endpointUrl: "",
    successField: "ok"
  }
};