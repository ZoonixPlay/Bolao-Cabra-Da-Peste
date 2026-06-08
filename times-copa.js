// =============================================
//  CONFIGURAÇÃO DO BOLÃO — COPA DO MUNDO
//  Edite CAMPEONATO e JOGOS conforme a rodada
// =============================================

const CAMPEONATO = "Copa do Mundo 2026 — Fase de Grupos";

// Códigos ISO 3166-1 alpha-2 para flagcdn.com
// https://flagcdn.com/<codigo>.svg
const BANDEIRAS = {
  'México':                         'mx',
  'África do Sul':                  'za',
  'Coreia do Sul':                  'kr',
  'República Tcheca':               'cz',
  'Canadá':                         'ca',
  'Bósnia e Herzegovina':           'ba',
  'Estados Unidos':                 'us',
  'Paraguai':                       'py',
  'Catar':                          'qa',
  'Suíça':                          'ch',
  'Brasil':                         'br',
  'Marrocos':                       'ma',
  'Haiti':                          'ht',
  'Escócia':                        'gb-sct',
  'Austrália':                      'au',
  'Turquia':                        'tr',
  'Alemanha':                       'de',
  'Curaçao':                        'cw',
  'Países Baixos':                  'nl',
  'Japão':                          'jp',
  'Costa do Marfim':                'ci',
  'Equador':                        'ec',
  'Suécia':                         'se',
  'Tunísia':                        'tn',
  'Espanha':                        'es',
  'Cabo Verde':                     'cv',
  'Bélgica':                        'be',
  'Egito':                          'eg',
  'Arábia Saudita':                 'sa',
  'Uruguai':                        'uy',
  'Irã':                            'ir',
  'Nova Zelândia':                  'nz',
  'França':                         'fr',
  'Senegal':                        'sn',
  'Noruega':                        'no',
  'Iraque':                         'iq',
  'Argentina':                      'ar',
  'Argélia':                        'dz',
  'Áustria':                        'at',
  'Jordânia':                       'jo',
  'Portugal':                       'pt',
  'Colômbia':                       'co',
  'Uzbequistão':                    'uz',
  'República Democrática do Congo': 'cd',
  'Inglaterra':                     'gb-eng',
  'Gana':                           'gh',
  'Croácia':                        'hr',
  'Panamá':                         'pa',
  // Times do Brasileirão — sem bandeira real, usa escudo emoji
  'Flamengo':    null, 'Palmeiras':    null, 'Corinthians':   null,
  'São Paulo':   null, 'Grêmio':       null, 'Internacional': null,
  'Atlético-MG': null, 'Cruzeiro':     null, 'Fluminense':    null,
  'Botafogo':    null, 'Santos':       null, 'Vasco':         null,
  'Bahia':       null, 'Fortaleza':    null, 'Bragantino':    null,
  'Athletico-PR':null,
};

const EMOJI_CLUBE = {
  'Flamengo':'🔴⚫','Palmeiras':'💚','Corinthians':'⚫⚪','São Paulo':'🔴⚫⚪',
  'Grêmio':'🔵⚫','Internacional':'🔴','Atlético-MG':'⚫⚪','Cruzeiro':'💙',
  'Fluminense':'🍀','Botafogo':'⚫⚪','Santos':'⚪⚫','Vasco':'⚪⚫',
  'Bahia':'🔵🔴','Fortaleza':'🔵🔴','Bragantino':'🔴⚫','Athletico-PR':'🔴⚫',
};

const JOGOS = [
  { id:  1, casa: "México",                         fora: "África do Sul"                 },
  { id:  2, casa: "Coreia do Sul",                  fora: "República Tcheca"              },
  { id:  3, casa: "Canadá",                         fora: "Bósnia e Herzegovina"          },
  { id:  4, casa: "Estados Unidos",                 fora: "Paraguai"                      },
  { id:  5, casa: "Catar",                          fora: "Suíça"                         },
  { id:  6, casa: "Brasil",                         fora: "Marrocos"                      },
  { id:  7, casa: "Haiti",                          fora: "Escócia"                       },
  { id:  8, casa: "Austrália",                      fora: "Turquia"                       },
  { id:  9, casa: "Alemanha",                       fora: "Curaçao"                       },
  { id: 10, casa: "Países Baixos",                  fora: "Japão"                         },
  { id: 11, casa: "Costa do Marfim",                fora: "Equador"                       },
  { id: 12, casa: "Suécia",                         fora: "Tunísia"                       },
  { id: 13, casa: "Espanha",                        fora: "Cabo Verde"                    },
  { id: 14, casa: "Bélgica",                        fora: "Egito"                         },
  { id: 15, casa: "Arábia Saudita",                 fora: "Uruguai"                       },
  { id: 16, casa: "Irã",                            fora: "Nova Zelândia"                 },
  { id: 17, casa: "França",                         fora: "Senegal"                       },
  { id: 18, casa: "Noruega",                        fora: "Iraque"                        },
  { id: 19, casa: "Argentina",                      fora: "Argélia"                       },
  { id: 20, casa: "Áustria",                        fora: "Jordânia"                      },
  { id: 21, casa: "Portugal",                       fora: "Colômbia"                      },
  { id: 22, casa: "Uzbequistão",                    fora: "República Democrática do Congo"},
  { id: 23, casa: "Inglaterra",                     fora: "Gana"                          },
  { id: 24, casa: "Croácia",                        fora: "Panamá"                        },
];

// =============================================
// NÃO MEXA ABAIXO DESTA LINHA
// =============================================
if (typeof module !== "undefined") module.exports = { CAMPEONATO, JOGOS, BANDEIRAS, EMOJI_CLUBE };