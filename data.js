const cocktails = [
  {
    "id": 1,
    "nome": "Americano",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Campari",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "30 ml"
      },
      {
        "nome": "Soda",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Versare Campari e Vermouth rosso in un old fashioned colmo di ghiaccio. Completare con soda e mescolare delicatamente.",
    "garnish": "Fetta di arancia",
    "immagine": "img/americano.webp",
    "tag": [
      "Classico",
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 2,
    "nome": "Angel Face",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Apricot Brandy",
        "quantita": "30 ml"
      },
      {
        "nome": "Calvados",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail ben fredda.",
    "garnish": "Nessuna",
    "immagine": "img/angel-face.webp",
    "tag": [
      "Classico",
      "Fruttato",
      "Strong"
    ]
  },
  {
    "id": 3,
    "nome": "Aperol Spritz",
    "alcolico": true,
    "bicchiere": "Wine Glass",
    "ingredienti": [
      {
        "nome": "Prosecco",
        "quantita": "90 ml"
      },
      {
        "nome": "Aperol",
        "quantita": "60 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Riempire il calice di ghiaccio. Versare Prosecco, Aperol e soda. Mescolare delicatamente.",
    "garnish": "Fetta di arancia",
    "immagine": "img/aperol-spritz.webp",
    "tag": [
      "Aperitivo",
      "Fresco",
      "Party"
    ]
  },
  {
    "id": 4,
    "nome": "Apple Martini",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Apple Schnapps",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail raffreddata.",
    "garnish": "Fetta di mela",
    "immagine": "img/apple-martini.webp",
    "tag": [
      "Fruttato",
      "Dolce",
      "Party"
    ]
  },
  {
    "id": 5,
    "nome": "Aviation",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "15 ml"
      },
      {
        "nome": "Crème de Violette",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail ben fredda.",
    "garnish": "Ciliegia al maraschino",
    "immagine": "img/aviation.webp",
    "tag": [
      "Classico",
      "Floreale",
      "Asprigno"
    ]
  },
  {
    "id": 6,
    "nome": "B-52",
    "alcolico": true,
    "bicchiere": "Shot Glass",
    "ingredienti": [
      {
        "nome": "Liquore al caffè",
        "quantita": "20 ml"
      },
      {
        "nome": "Crema di whisky",
        "quantita": "20 ml"
      },
      {
        "nome": "Grand Marnier",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Versare i liquori a strati nello shot glass usando il dorso di un cucchiaio. Prima Liquore al caffè poi Crema di whisky e Grand Marnier",
    "garnish": "Nessuna",
    "immagine": "img/b-52.webp",
    "tag": [
      "Shot",
      "Dolce",
      "Party"
    ]
  },
  {
    "id": 7,
    "nome": "Bahama Mama",
    "alcolico": true,
    "bicchiere": "Hurricane Glass",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "30 ml"
      },
      {
        "nome": "Rum al cocco",
        "quantita": "30 ml"
      },
      {
        "nome": "Rum scuro",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "60 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Versare in un hurricane glass con ghiaccio tritato.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/bahama-mama.webp",
    "tag": [
      "Tropicale",
      "Fruttato",
      "Party"
    ]
  },
  {
    "id": 8,
    "nome": "Bellini",
    "alcolico": true,
    "bicchiere": "Flute",
    "ingredienti": [
      {
        "nome": "Purea di pesca bianca",
        "quantita": "50 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versare la purea di pesca nella flute ben fredda. Completare delicatamente con Prosecco.",
    "garnish": "Nessuna",
    "immagine": "img/bellini.webp",
    "tag": [
      "Classico",
      "Fruttato",
      "Aperitivo"
    ]
  },
  {
    "id": 9,
    "nome": "Between the Sheets",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "30 ml"
      },
      {
        "nome": "Cognac",
        "quantita": "30 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail raffreddata.",
    "garnish": "Scorza di limone",
    "immagine": "img/between-the-sheets.webp",
    "tag": [
      "Classico",
      "Asprigno",
      "Strong"
    ]
  },
  {
    "id": 10,
    "nome": "Black Russian",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "50 ml"
      },
      {
        "nome": "Liquore al caffè",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti in un old fashioned con ghiaccio. Mescolare delicatamente.",
    "garnish": "Ciliegia",
    "immagine": "img/black-russian.webp",
    "tag": [
      "After Dinner",
      "Caffè",
      "Strong"
    ]
  },
  {
    "id": 11,
    "nome": "Blood and Sand",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "25 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "25 ml"
      },
      {
        "nome": "Ciliegia Brandy",
        "quantita": "25 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail ben fredda.",
    "garnish": "Scorza di arancia",
    "immagine": "img/blood-and-sand.webp",
    "tag": [
      "Classico",
      "Fruttato",
      "Whisky"
    ]
  },
  {
    "id": 12,
    "nome": "Bloody Mary",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di pomodoro",
        "quantita": "90 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Salsa Worcestershire",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Tabasco",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Sale al sedano",
        "quantita": "1 pizzico"
      },
      {
        "nome": "Pepe nero",
        "quantita": "1 pizzico"
      }
    ],
    "preparazione": "Versare gli ingredienti in uno shaker con ghiaccio e miscelare delicatamente. Servire in highball.",
    "garnish": "Gambo di sedano",
    "immagine": "img/bloody-mary.webp",
    "tag": [
      "Classico",
      "All Day",
      "Speziato"
    ]
  },
  {
    "id": 13,
    "nome": "Blue Hawaiian",
    "alcolico": true,
    "bicchiere": "Hurricane Glass",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "30 ml"
      },
      {
        "nome": "Blue Curaçao",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "90 ml"
      },
      {
        "nome": "Crema di cocco",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Versare in un hurricane glass con ghiaccio tritato.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/blue-hawaiian.webp",
    "tag": [
      "Tropicale",
      "Dolce",
      "Party"
    ]
  },
  {
    "id": 14,
    "nome": "Blue Lagoon",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "40 ml"
      },
      {
        "nome": "Blue Curaçao",
        "quantita": "20 ml"
      },
      {
        "nome": "Limonata",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Versare gli ingredienti in un highball pieno di ghiaccio. Mescolare delicatamente.",
    "garnish": "Fetta di limone",
    "immagine": "img/blue-lagoon.webp",
    "tag": [
      "Fresco",
      "Fruttato",
      "Party"
    ]
  },
  {
    "id": 15,
    "nome": "Bramble",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "12,5 ml"
      },
      {
        "nome": "Crème de Mûre",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare Gin, Succo di limone e Sciroppo di zucchero. Filtrare su ghiaccio tritato e completare con Crème de Mûre.",
    "garnish": "Mora",
    "immagine": "img/bramble.webp",
    "tag": [
      "Classico",
      "Asprigno",
      "Fruttato"
    ]
  },
  {
    "id": 16,
    "nome": "Brandy Alexander",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "30 ml"
      },
      {
        "nome": "Crème de Cacao",
        "quantita": "30 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail.",
    "garnish": "Noce moscata",
    "immagine": "img/brandy-alexander.webp",
    "tag": [
      "After Dinner",
      "Dolce",
      "Cremoso"
    ]
  },
  {
    "id": 17,
    "nome": "Bronx",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "15 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail ben fredda.",
    "garnish": "Scorza di arancia",
    "immagine": "img/bronx.webp",
    "tag": [
      "Classico",
      "Fruttato",
      "All Day"
    ]
  },
  {
    "id": 18,
    "nome": "Brooklyn",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "30 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Amer Picon",
        "quantita": "7,5 ml"
      }
    ],
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare in una coppetta cocktail raffreddata.",
    "garnish": "Ciliegia al maraschino",
    "immagine": "img/brooklyn.webp",
    "tag": [
      "Classico",
      "Whisky",
      "Strong"
    ]
  },
  {
    "id": 19,
    "nome": "Caipirinha",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Cachaça",
        "quantita": "60 ml"
      },
      {
        "nome": "Lime",
        "quantita": "1/2"
      },
      {
        "nome": "Zucchero",
        "quantita": "2 cucchiaini"
      }
    ],
    "preparazione": "Pestare il lime con lo zucchero nel bicchiere. Aggiungere ghiaccio tritato e Cachaça. Mescolare delicatamente.",
    "garnish": "Spicchio di lime",
    "note": [
      "Possibile aggiungere un top di soda."
    ],
    "immagine": "img/caipirinha.webp",
    "tag": [
      "Classico",
      "Fresco",
      "Party"
    ]
  },
  {
    "id": 20,
    "nome": "Caipiroska",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "60 ml"
      },
      {
        "nome": "Lime",
        "quantita": "1/2"
      },
      {
        "nome": "Zucchero",
        "quantita": "2 cucchiaini"
      }
    ],
    "preparazione": "Pestare il lime con lo zucchero nel bicchiere. Aggiungere ghiaccio tritato e Vodka. Mescolare delicatamente.",
    "garnish": "Spicchio di lime",
    "varianti": [
      "Fragola",
      "Maracuya",
      "Frutti Rossi",
      "Kiwi",
      "Mango"
    ],
    "note": [
      "Le varianti possono essere preparate con purea o frutta fresca.",
      "Possibile aggiungere un top di soda."
    ],
    "immagine": "img/caipiroska.webp",
    "tag": [
      "Classico",
      "Fresco",
      "Party"
    ]
  },
  {
    "id": 21,
    "nome": "Clover Club",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di lamponi",
        "quantita": "15 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Eseguire una prima agitazione senza ghiaccio. Aggiungere ghiaccio e shakerare di nuovo. Filtrare in una coppetta cocktail.",
    "garnish": "Lampone",
    "immagine": "img/clover-club.webp",
    "tag": [
      "Classico",
      "Fruttato",
      "Elegante"
    ]
  },
  {
    "id": 22,
    "nome": "Cosmopolitan",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Vodka Citron",
        "quantita": "40 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di mirtillo rosso",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail raffreddata.",
    "garnish": "Scorza di arancia",
    "immagine": "img/cosmopolitan.webp",
    "tag": [
      "Classico",
      "Fruttato",
      "Party"
    ]
  },
  {
    "id": 23,
    "nome": "Cuba Libre",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "10 ml"
      },
      {
        "nome": "Cola",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Versare Rum e Succo di lime in un highball con ghiaccio. Completare con Cola e mescolare delicatamente.",
    "garnish": "Spicchio di lime",
    "immagine": "img/cuba-libre.webp",
    "tag": [
      "Classico",
      "Fresco",
      "Party"
    ]
  },
  {
    "id": 24,
    "nome": "Daiquiri",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare in una coppetta cocktail ben fredda.",
    "garnish": "Fetta di lime",
    "immagine": "img/daiquiri.webp",
    "tag": [
      "Classico",
      "Asprigno",
      "Fresco"
    ]
  },
  {
    "id": 25,
    "nome": "Dark 'n' Stormy",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "60 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "100 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riempire un highball di ghiaccio. Versare Succo di lime e Ginger Beer. Aggiungere il Rum scuro in superficie.",
    "garnish": "Spicchio di lime, Menta",
    "immagine": "img/dark-n-stormy.webp",
    "tag": [
      "Fresco",
      "Speziato",
      "Party"
    ]
  },
  {
    "id": 26,
    "nome": "Margarita",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "50 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Passa il lime su metà del bordo e appoggialo sul sale. Agita tequila, triple sec e lime con ghiaccio per 12 secondi. Filtra nella coppa fredda.",
    "garnish": "Bordo di sale",
    "immagine": "img/margarita.jpg",
    "tag": [
      "Classico",
      "Asprigno"
    ]
  },
  {
    "id": 27,
    "nome": "Tommy's Margarita",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere con ghiaccio fresco.",
    "garnish": "Spicchio di lime",
    "immagine": "img/tommy-s-margarita.jpg",
    "tag": [
      "Fresco",
      "Asprigno"
    ]
  },
  {
    "id": 28,
    "nome": "Paloma",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "5 ml"
      },
      {
        "nome": "Soda al pompelmo rosa",
        "quantita": "100 ml"
      },
      {
        "nome": "Sale",
        "quantita": "1 pizzico"
      }
    ],
    "preparazione": "Sciogli il sale nel succo di lime. Unisci tequila e ghiaccio, poi versa lentamente la soda al pompelmo.",
    "garnish": "Spicchio di lime",
    "immagine": "img/paloma.jpg",
    "tag": [
      "Fresco",
      "Party"
    ]
  },
  {
    "id": 29,
    "nome": "Tequila Sunrise",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "90 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Versa tequila e succo di arancia sul ghiaccio. Fai scivolare la granatina lungo il bordo e lasciala depositare senza mescolare.",
    "garnish": "Fetta di arancia",
    "immagine": "img/tequila-sunrise.jpg",
    "tag": [
      "Fruttato",
      "Party"
    ]
  },
  {
    "id": 30,
    "nome": "El Diablo",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Crème de Cassis",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Spicchio di lime",
    "immagine": "img/el-diablo.jpg",
    "tag": [
      "Speziato",
      "Fresco"
    ]
  },
  {
    "id": 31,
    "nome": "Negroni",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Campari",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Riempi un bicchiere basso con cubetti grandi. Versa gin, vermouth rosso e Campari in parti uguali. Mescola per 15 secondi e profuma con l’arancia.",
    "garnish": "Fetta di arancia",
    "immagine": "img/negroni.jpg",
    "tag": [
      "Classico",
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 32,
    "nome": "Negroni Sbagliato",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Prosecco",
        "quantita": "30 ml"
      },
      {
        "nome": "Campari",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Mescola Campari e vermouth rosso sul ghiaccio. Aggiungi il Prosecco per ultimo e solleva il composto una sola volta con il cucchiaio.",
    "garnish": "Fetta di arancia",
    "immagine": "img/negroni-sbagliato.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 33,
    "nome": "Boulevardier",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "45 ml"
      },
      {
        "nome": "Campari",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Scorza di arancia",
    "immagine": "img/boulevardier.jpg",
    "tag": [
      "Classico",
      "Amaro",
      "Strong"
    ]
  },
  {
    "id": 34,
    "nome": "Manhattan",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "50 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "20 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Ciliegia al maraschino",
    "immagine": "img/manhattan.jpg",
    "tag": [
      "Classico",
      "Whisky",
      "Strong"
    ]
  },
  {
    "id": 35,
    "nome": "Old Fashioned",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "45 ml"
      },
      {
        "nome": "Zolletta di zucchero",
        "quantita": "1"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Acqua",
        "quantita": "Poche gocce"
      }
    ],
    "preparazione": "Bagna la zolletta con Angostura e acqua. Schiacciala con il cucchiaio fino a scioglierla. Aggiungi il bourbon e un cubo di ghiaccio grande, poi mescola per 20 secondi.",
    "garnish": "Scorza di arancia",
    "immagine": "img/old-fashioned.jpg",
    "tag": [
      "Classico",
      "Whisky",
      "Strong"
    ]
  },
  {
    "id": 36,
    "nome": "Dry Martini",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/dry-martini.jpg",
    "tag": [
      "Classico",
      "Strong"
    ]
  },
  {
    "id": 37,
    "nome": "Vesper",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Vodka",
        "quantita": "15 ml"
      },
      {
        "nome": "Lillet Blanc",
        "quantita": "7,5 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/vesper.jpg",
    "tag": [
      "Classico",
      "Strong"
    ]
  },
  {
    "id": 38,
    "nome": "Gimlet",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Lime Cordial",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Fetta di lime",
    "immagine": "img/gimlet.jpg",
    "tag": [
      "Classico",
      "Asprigno"
    ]
  },
  {
    "id": 39,
    "nome": "Gin Fizz",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne soda. Filtra nel bicchiere e completa con Soda senza agitare.",
    "garnish": "Fetta di limone",
    "immagine": "img/gin-fizz.jpg",
    "tag": [
      "Classico",
      "Fresco"
    ]
  },
  {
    "id": 40,
    "nome": "Tom Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne soda. Filtra nel bicchiere e completa con Soda senza agitare.",
    "garnish": "Fetta di limone",
    "immagine": "img/tom-collins.jpg",
    "tag": [
      "Classico",
      "Fresco"
    ]
  },
  {
    "id": 41,
    "nome": "French 75",
    "alcolico": true,
    "bicchiere": "Flute",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Champagne",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne Champagne. Filtra nel bicchiere e completa con Champagne senza agitare.",
    "garnish": "Scorza di limone",
    "immagine": "img/french-75.jpg",
    "tag": [
      "Classico",
      "Elegante"
    ]
  },
  {
    "id": 42,
    "nome": "Southside",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "5"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Menta",
    "immagine": "img/southside.jpg",
    "tag": [
      "Fresco",
      "Asprigno"
    ]
  },
  {
    "id": 43,
    "nome": "Last Word",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Green Chartreuse",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "22,5 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Nessuna",
    "immagine": "img/last-word.jpg",
    "tag": [
      "Classico",
      "Strong"
    ]
  },
  {
    "id": 44,
    "nome": "White Lady",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "40 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/white-lady.jpg",
    "tag": [
      "Classico",
      "Asprigno"
    ]
  },
  {
    "id": 45,
    "nome": "Paradise",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Apricot Brandy",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Nessuna",
    "immagine": "img/paradise.jpg",
    "tag": [
      "Classico",
      "Fruttato"
    ]
  },
  {
    "id": 46,
    "nome": "Hanky Panky",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "45 ml"
      },
      {
        "nome": "Fernet-Branca",
        "quantita": "7,5 ml"
      }
    ],
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Scorza di arancia",
    "immagine": "img/hanky-panky.jpg",
    "tag": [
      "Classico",
      "Amaro"
    ]
  },
  {
    "id": 47,
    "nome": "Martinez",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "45 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "5 ml"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/martinez.jpg",
    "tag": [
      "Classico",
      "Elegante"
    ]
  },
  {
    "id": 48,
    "nome": "Sidecar",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "50 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Nessuna",
    "immagine": "img/sidecar.jpg",
    "tag": [
      "Classico",
      "Asprigno"
    ]
  },
  {
    "id": 49,
    "nome": "Stinger",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "50 ml"
      },
      {
        "nome": "White Crème de Menthe",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Menta",
    "immagine": "img/stinger.jpg",
    "tag": [
      "After Dinner",
      "Strong"
    ]
  },
  {
    "id": 50,
    "nome": "French Connection",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "35 ml"
      },
      {
        "nome": "Amaretto",
        "quantita": "35 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Nessuna",
    "immagine": "img/french-connection.jpg",
    "tag": [
      "After Dinner",
      "Strong"
    ]
  },
  {
    "id": 51,
    "nome": "Godfather",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "35 ml"
      },
      {
        "nome": "Amaretto",
        "quantita": "35 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Nessuna",
    "immagine": "img/godfather.jpg",
    "tag": [
      "After Dinner",
      "Whisky"
    ]
  },
  {
    "id": 52,
    "nome": "Godmother",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "35 ml"
      },
      {
        "nome": "Amaretto",
        "quantita": "35 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Nessuna",
    "immagine": "img/godmother.jpg",
    "tag": [
      "After Dinner",
      "Strong"
    ]
  },
  {
    "id": 53,
    "nome": "Whiskey Sour",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere con ghiaccio fresco.",
    "garnish": "Fetta di arancia",
    "immagine": "img/whiskey-sour.jpg",
    "tag": [
      "Classico",
      "Whisky",
      "Asprigno"
    ]
  },
  {
    "id": 54,
    "nome": "Mint Julep",
    "alcolico": true,
    "bicchiere": "Julep Cup",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "60 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "4"
      },
      {
        "nome": "Zucchero",
        "quantita": "1 cucchiaino"
      },
      {
        "nome": "Acqua",
        "quantita": "2 cucchiaini"
      }
    ],
    "preparazione": "Premi la menta nello zucchero con l’acqua senza lacerare le foglie. Aggiungi bourbon e ghiaccio tritato. Mescola finché la coppa si appanna.",
    "garnish": "Menta",
    "immagine": "img/mint-julep.jpg",
    "tag": [
      "Classico",
      "Whisky",
      "Fresco"
    ]
  },
  {
    "id": 55,
    "nome": "Rusty Nail",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "45 ml"
      },
      {
        "nome": "Drambuie",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Scorza di limone",
    "immagine": "img/rusty-nail.jpg",
    "tag": [
      "After Dinner",
      "Whisky"
    ]
  },
  {
    "id": 56,
    "nome": "Penicillin",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Sciroppo di miele e zenzero",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Islay Whisky",
        "quantita": "7,5 ml"
      }
    ],
    "preparazione": "Agita il whisky miscelato con limone e sciroppo al miele e zenzero insieme al ghiaccio. Filtra su ghiaccio fresco e versa il whisky di Islay sul dorso di un cucchiaino per tenerlo in superficie.",
    "garnish": "Zenzero candito",
    "immagine": "img/penicillin.jpg",
    "tag": [
      "Whisky",
      "Speziato"
    ]
  },
  {
    "id": 57,
    "nome": "Mojito",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Zucchero",
        "quantita": "2 cucchiaini"
      },
      {
        "nome": "Soda",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Sciogli lo zucchero nel succo di lime. Premi delicatamente la menta con il dorso del cucchiaio. Aggiungi il rum e il ghiaccio tritato, mescola e completa con la soda.",
    "garnish": "Menta",
    "immagine": "img/mojito.jpg",
    "tag": [
      "Classico",
      "Fresco",
      "Party"
    ]
  },
  {
    "id": 58,
    "nome": "Piña Colada",
    "alcolico": true,
    "bicchiere": "Hurricane Glass",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "50 ml"
      },
      {
        "nome": "Crema di cocco",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "50 ml"
      }
    ],
    "preparazione": "Frullare tutti gli ingredienti con ghiaccio fino a ottenere una consistenza cremosa.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/pina-colada.jpg",
    "tag": [
      "Tropicale",
      "Dolce"
    ]
  },
  {
    "id": 59,
    "nome": "Mai Tai",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "30 ml"
      },
      {
        "nome": "Rum bianco",
        "quantita": "30 ml"
      },
      {
        "nome": "Orange Curaçao",
        "quantita": "15 ml"
      },
      {
        "nome": "Orzata",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere con ghiaccio fresco.",
    "garnish": "Menta, Lime",
    "immagine": "img/mai-tai.jpg",
    "tag": [
      "Tropicale",
      "Strong"
    ]
  },
  {
    "id": 60,
    "nome": "Moscow Mule",
    "alcolico": true,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "10 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Fetta di lime",
    "immagine": "img/moscow-mule.jpg",
    "tag": [
      "Speziato",
      "Fresco"
    ]
  },
  {
    "id": 61,
    "nome": "Espresso Martini",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "50 ml"
      },
      {
        "nome": "Liquore al caffè",
        "quantita": "30 ml"
      },
      {
        "nome": "Espresso",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Prepara il caffè e lascialo intiepidire. Agita energicamente tutti gli ingredienti con molto ghiaccio per 15 secondi. Filtra subito in una coppa fredda per mantenere la schiuma.",
    "garnish": "Chicchi di caffè",
    "immagine": "img/espresso-martini.jpg",
    "tag": [
      "After Dinner",
      "Caffè"
    ]
  },
  {
    "id": 62,
    "nome": "White Russian",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "50 ml"
      },
      {
        "nome": "Liquore al caffè",
        "quantita": "20 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Mescola vodka e liquore al caffè sul ghiaccio. Versa la panna sul dorso di un cucchiaino per creare uno strato chiaro.",
    "garnish": "Nessuna",
    "immagine": "img/white-russian.jpg",
    "tag": [
      "After Dinner",
      "Cremoso"
    ]
  },
  {
    "id": 63,
    "nome": "Sea Breeze",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di mirtillo rosso",
        "quantita": "120 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Spicchio di lime",
    "immagine": "img/sea-breeze.jpg",
    "tag": [
      "Fresco",
      "Fruttato"
    ]
  },
  {
    "id": 64,
    "nome": "Screwdriver",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Fetta di arancia",
    "immagine": "img/screwdriver.jpg",
    "tag": [
      "Fruttato",
      "All Day"
    ]
  },
  {
    "id": 65,
    "nome": "Sex on the Beach",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "40 ml"
      },
      {
        "nome": "Peach Schnapps",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di mirtillo rosso",
        "quantita": "40 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Fetta di arancia",
    "immagine": "img/sex-on-the-beach.jpg",
    "tag": [
      "Fruttato",
      "Party"
    ]
  },
  {
    "id": 66,
    "nome": "Lemon Drop",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Vodka Citron",
        "quantita": "30 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Bordo di zucchero",
    "immagine": "img/lemon-drop.jpg",
    "tag": [
      "Asprigno",
      "Party"
    ]
  },
  {
    "id": 67,
    "nome": "Kamikaze",
    "alcolico": true,
    "bicchiere": "Cocktail Glass",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "30 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Shakerare tutti gli ingredienti con ghiaccio. Filtrare nel bicchiere ben freddo.",
    "garnish": "Spicchio di lime",
    "immagine": "img/kamikaze.jpg",
    "tag": [
      "Asprigno",
      "Party"
    ]
  },
  {
    "id": 68,
    "nome": "Long Island Iced Tea",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "15 ml"
      },
      {
        "nome": "Gin",
        "quantita": "15 ml"
      },
      {
        "nome": "Rum bianco",
        "quantita": "15 ml"
      },
      {
        "nome": "Tequila",
        "quantita": "15 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "30 ml"
      },
      {
        "nome": "Cola",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne Cola. Filtra nel bicchiere e completa con Cola senza agitare.",
    "garnish": "Fetta di limone",
    "immagine": "img/long-island-iced-tea.jpg",
    "tag": [
      "Strong",
      "Party"
    ]
  },
  {
    "id": 69,
    "nome": "Mimosa",
    "alcolico": true,
    "bicchiere": "Flute",
    "ingredienti": [
      {
        "nome": "Succo di arancia",
        "quantita": "75 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "75 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti ben freddi direttamente nel calice.",
    "garnish": "Nessuna",
    "immagine": "img/mimosa.jpg",
    "tag": [
      "Aperitivo",
      "Fruttato"
    ]
  },
  {
    "id": 70,
    "nome": "Kir Royale",
    "alcolico": true,
    "bicchiere": "Flute",
    "ingredienti": [
      {
        "nome": "Crème de Cassis",
        "quantita": "10 ml"
      },
      {
        "nome": "Champagne",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti ben freddi direttamente nel calice.",
    "garnish": "Nessuna",
    "immagine": "img/kir-royale.jpg",
    "tag": [
      "Aperitivo",
      "Elegante"
    ]
  },
  {
    "id": 71,
    "nome": "Kir",
    "alcolico": true,
    "bicchiere": "Wine Glass",
    "ingredienti": [
      {
        "nome": "Crème de Cassis",
        "quantita": "10 ml"
      },
      {
        "nome": "Vino bianco",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti ben freddi direttamente nel calice.",
    "garnish": "Nessuna",
    "immagine": "img/kir.jpg",
    "tag": [
      "Aperitivo",
      "Classico"
    ]
  },
  {
    "id": 72,
    "nome": "Garibaldi",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Campari",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Fetta di arancia",
    "immagine": "img/garibaldi.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 73,
    "nome": "Hugo",
    "alcolico": true,
    "bicchiere": "Wine Glass",
    "ingredienti": [
      {
        "nome": "Prosecco",
        "quantita": "90 ml"
      },
      {
        "nome": "Sciroppo di sambuco",
        "quantita": "30 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      }
    ],
    "preparazione": "Versa lo sciroppo di sambuco e la menta nel calice con ghiaccio. Aggiungi il Prosecco e poi la soda, mescolando piano.",
    "garnish": "Menta, Lime",
    "immagine": "img/hugo.jpg",
    "tag": [
      "Aperitivo",
      "Floreale"
    ]
  },
  {
    "id": 74,
    "nome": "Pisco Sour",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Pisco",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "20 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Eseguire un una prima agitazione senza ghiaccio, poi shakerare con ghiaccio e filtrare.",
    "garnish": "Angostura Bitters",
    "immagine": "img/pisco-sour.jpg",
    "tag": [
      "Classico",
      "Asprigno"
    ]
  },
  {
    "id": 75,
    "nome": "Virgin Mojito",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Zucchero",
        "quantita": "2 cucchiaini"
      },
      {
        "nome": "Soda",
        "quantita": "A colmare"
      }
    ],
    "preparazione": "Sciogli lo zucchero nel succo di lime. Premi delicatamente la menta con il dorso del cucchiaio. Aggiungi il ghiaccio tritato, mescola e completa con la soda.",
    "garnish": "Menta",
    "immagine": "img/virgin-mojito.jpg",
    "tag": [
      "Fresco"
    ]
  },
  {
    "id": 76,
    "nome": "Virgin Colada",
    "alcolico": false,
    "bicchiere": "Hurricane Glass",
    "ingredienti": [
      {
        "nome": "Crema di cocco",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Frullare tutti gli ingredienti con ghiaccio fino a ottenere una consistenza cremosa.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/virgin-colada.jpg",
    "tag": [
      "Tropicale",
      "Dolce"
    ]
  },
  {
    "id": 77,
    "nome": "Shirley Temple",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Ginger Ale",
        "quantita": "150 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Versare gli ingredienti direttamente nel bicchiere con ghiaccio e mescolare delicatamente.",
    "garnish": "Ciliegia al maraschino",
    "immagine": "img/shirley-temple.jpg",
    "tag": [
      "Dolce",
      "Party"
    ]
  }
];