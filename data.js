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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail ben fredda.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail raffreddata.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail ben fredda.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Versare in un hurricane glass con ghiaccio tritato.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail raffreddata.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail ben fredda.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Versare in un hurricane glass con ghiaccio tritato.",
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
    "preparazione": "Agitare nello shaker gin, succo di limone e sciroppo di zucchero. Filtrare con un colino su ghiaccio tritato e completare con Crème de Mûre.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail ben fredda.",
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
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare con un colino in una coppetta cocktail raffreddata.",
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
    "preparazione": "Schiacciare il lime e lo zucchero nel bicchiere con un pestello. Aggiungere ghiaccio tritato e Cachaça. Mescolare delicatamente.",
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
    "preparazione": "Schiacciare il lime e lo zucchero nel bicchiere con un pestello. Aggiungere ghiaccio tritato e Vodka. Mescolare delicatamente.",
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
    "preparazione": "Agitare gli ingredienti nello shaker senza ghiaccio. Aggiungere il ghiaccio e agitare di nuovo. Filtrare con un colino in una coppetta cocktail.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail raffreddata.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino in una coppetta cocktail ben fredda.",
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
    "preparazione": "Passa il lime su metà del bordo e appoggialo sul sale. Agita nello shaker tequila, triple sec e lime con ghiaccio per 12 secondi. Filtra con un colino nella coppa fredda.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere con ghiaccio fresco.",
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
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne soda. Filtra con un colino nel bicchiere e completa con Soda senza agitare.",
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
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne soda. Filtra con un colino nel bicchiere e completa con Soda senza agitare.",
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
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne Champagne. Filtra con un colino nel bicchiere e completa con Champagne senza agitare.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Mescolare gli ingredienti in bicchiere da miscelazione con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere con ghiaccio fresco.",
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
    "preparazione": "Agita nello shaker il whisky miscelato con limone e sciroppo al miele e zenzero insieme al ghiaccio. Filtra con un colino su ghiaccio fresco e versa il whisky di Islay sul dorso di un cucchiaino per tenerlo in superficie.",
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
    "preparazione": "Mettere tutti gli ingredienti nel frullatore con il ghiaccio. Frullare fino a ottenere una consistenza cremosa.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere con ghiaccio fresco.",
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
    "preparazione": "Prepara il caffè e lascialo intiepidire. Agita energicamente nello shaker tutti gli ingredienti con molto ghiaccio per 15 secondi. Filtra subito con un colino in una coppa fredda per mantenere la schiuma.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agitare tutti gli ingredienti nello shaker con ghiaccio. Filtrare con un colino nel bicchiere ben freddo.",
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
    "preparazione": "Agita nello shaker con ghiaccio tutti gli ingredienti tranne Cola. Filtra con un colino nel bicchiere e completa con Cola senza agitare.",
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
    "preparazione": "Agitare gli ingredienti nello shaker senza ghiaccio. Aggiungere il ghiaccio, agitare di nuovo e filtrare con un colino.",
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
    "preparazione": "Mettere tutti gli ingredienti nel frullatore con il ghiaccio. Frullare fino a ottenere una consistenza cremosa.",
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
  },
  {
    "id": 78,
    "nome": "Gin Tonic",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "50 ml"
      },
      {
        "nome": "Acqua tonica",
        "quantita": "130 ml"
      }
    ],
    "preparazione": "Versa gin nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua tonica. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lime",
    "immagine": "img/gin-tonic.jpg",
    "tag": [
      "Long drink",
      "Gin"
    ],
    "note": [
      "Versa la tonica lungo il bordo per conservare le bollicine."
    ]
  },
  {
    "id": 79,
    "nome": "Gin Rickey",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Soda",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa gin e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lime",
    "immagine": "img/gin-rickey.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ],
    "note": [
      "Usa lo spremiagrumi per ricavare il succo di lime appena prima di servire."
    ]
  },
  {
    "id": 80,
    "nome": "Gin Basil Smash",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "20 ml"
      },
      {
        "nome": "Foglie di basilico",
        "quantita": "8"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di limone, sciroppo di zucchero e foglie di basilico. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Basilico",
    "immagine": "img/gin-basil-smash.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Schiaccia appena le foglie nello shaker prima di aggiungere il gin."
    ]
  },
  {
    "id": 81,
    "nome": "Bee’s Knees",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di limone e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/bee-s-knees.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Mescola il miele diluito con il limone prima di aggiungere il ghiaccio."
    ]
  },
  {
    "id": 82,
    "nome": "Floradora",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di lamponi",
        "quantita": "15 ml"
      },
      {
        "nome": "Ginger Ale",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Versa gin, succo di lime e sciroppo di lamponi nel bicchiere. Aggiungi cubetti di ghiaccio e completa con ginger Ale. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lamponi",
    "immagine": "img/floradora.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ],
    "note": [
      "Usa ginger ale ben freddo."
    ]
  },
  {
    "id": 83,
    "nome": "Corpse Reviver No. 2",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Lillet Blanc",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Assenzio",
        "quantita": "1 ml"
      }
    ],
    "preparazione": "Ruota la coppa con l’assenzio per profumarne le pareti. Riunisci nello shaker gin, Triple Sec, Lillet Blanc e succo di limone. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di arancia",
    "immagine": "img/corpse-reviver-no-2.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Usa l’assenzio solo per rivestire la coppa."
    ]
  },
  {
    "id": 84,
    "nome": "Paper Plane",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Aperol",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Amaro Nonino",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "22,5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Bourbon Whiskey, Aperol, Amaro Nonino e succo di limone. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/paper-plane.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Misura le quattro parti con lo stesso misurino."
    ]
  },
  {
    "id": 85,
    "nome": "Naked and Famous",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Mezcal",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Aperol",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Chartreuse gialla",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "22,5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker mezcal, Aperol, Chartreuse gialla e succo di lime. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Lime",
    "immagine": "img/naked-and-famous.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Scegli un mezcal poco affumicato per lasciare spazio alle erbe."
    ]
  },
  {
    "id": 86,
    "nome": "Bijou",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "35 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "25 ml"
      },
      {
        "nome": "Green Chartreuse",
        "quantita": "20 ml"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Versa gin, vermouth rosso, Green Chartreuse e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/bijou.jpg",
    "tag": [
      "Aromatico",
      "Gin"
    ],
    "note": [
      "Lascia raffreddare bene il bicchiere prima di iniziare."
    ]
  },
  {
    "id": 87,
    "nome": "Gin Sour",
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
        "quantita": "15 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di limone, sciroppo di zucchero e albume pastorizzato. Agita per 15 secondi senza ghiaccio per montare l’albume. Aggiungi cubetti di ghiaccio e agita per 15 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Scorza di limone",
    "immagine": "img/gin-sour.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Versa lentamente per mantenere lo strato di schiuma."
    ]
  },
  {
    "id": 88,
    "nome": "Ramos Gin Fizz",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "20 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "30 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "20 ml"
      },
      {
        "nome": "Acqua di fiori di arancio alimentare",
        "quantita": "2 gocce"
      },
      {
        "nome": "Soda",
        "quantita": "50 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di lime, succo di limone, sciroppo di zucchero, panna fresca, albume pastorizzato e acqua di fiori di arancio alimentare. Agita per 15 secondi senza ghiaccio per montare l’albume. Aggiungi cubetti di ghiaccio e agita per 15 secondi. Filtra con un colino nel bicchiere freddo senza ghiaccio. Completa lentamente con soda senza agitare.",
    "garnish": "Scorza di arancia",
    "immagine": "img/ramos-gin-fizz.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ],
    "note": [
      "Versa la soda in due riprese per sollevare la schiuma."
    ]
  },
  {
    "id": 89,
    "nome": "White Negroni",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Lillet Blanc",
        "quantita": "30 ml"
      },
      {
        "nome": "Suze",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa gin, Lillet Blanc e Suze nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di limone",
    "immagine": "img/white-negroni.jpg",
    "tag": [
      "Aperitivo",
      "Gin"
    ],
    "note": [
      "Strizza la scorza sopra il bicchiere."
    ]
  },
  {
    "id": 90,
    "nome": "Cardinale",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "40 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "20 ml"
      },
      {
        "nome": "Campari",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa gin, vermouth secco e Campari nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/cardinale.jpg",
    "tag": [
      "Aromatico",
      "Amaro"
    ],
    "note": [
      "Usa vermouth secco ben freddo."
    ]
  },
  {
    "id": 91,
    "nome": "Tuxedo",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "30 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "5 ml"
      },
      {
        "nome": "Assenzio",
        "quantita": "1 ml"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Rivesti le pareti del bicchiere di servizio con l’assenzio. Versa gin, vermouth secco, Maraschino e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/tuxedo.jpg",
    "tag": [
      "Aromatico",
      "Gin"
    ],
    "note": [
      "Profuma il bicchiere con l’assenzio e tienilo da parte."
    ]
  },
  {
    "id": 92,
    "nome": "Alaska",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "55 ml"
      },
      {
        "nome": "Chartreuse gialla",
        "quantita": "20 ml"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Versa gin, Chartreuse gialla e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/alaska.jpg",
    "tag": [
      "Aromatico",
      "Gin"
    ],
    "note": [
      "Evita la parte bianca della scorza."
    ]
  },
  {
    "id": 93,
    "nome": "Army & Navy",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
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
        "nome": "Orzata",
        "quantita": "15 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di limone, orzata e Angostura Bitters. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/army-navy.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Agita la bottiglia di orzata prima di dosarla."
    ]
  },
  {
    "id": 94,
    "nome": "Vodka Tonic",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "50 ml"
      },
      {
        "nome": "Acqua tonica",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versa vodka nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua tonica. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lime",
    "immagine": "img/vodka-tonic.jpg",
    "tag": [
      "Long drink",
      "Vodka"
    ],
    "note": [
      "Raffredda anche la tonica."
    ]
  },
  {
    "id": 95,
    "nome": "Vodka Martini",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa vodka e vermouth secco nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Oliva verde",
    "immagine": "img/vodka-martini.jpg",
    "tag": [
      "Aromatico",
      "Vodka"
    ],
    "note": [
      "Scola bene l’oliva per mantenere il drink limpido."
    ]
  },
  {
    "id": 96,
    "nome": "Vodka Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "80 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Fetta di limone",
    "immagine": "img/vodka-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ],
    "note": [
      "Lascia spazio per la soda."
    ]
  },
  {
    "id": 97,
    "nome": "Harvey Wallbanger",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "100 ml"
      },
      {
        "nome": "Galliano",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riempi il bicchiere con cubetti di ghiaccio. Versa vodka e succo di arancia. Fai scivolare Galliano sul dorso del cucchiaio e servi senza mescolare.",
    "garnish": "Fetta di arancia",
    "immagine": "img/harvey-wallbanger.jpg",
    "tag": [
      "A strati",
      "Vodka"
    ],
    "note": [
      "Versa il Galliano lentamente sul dorso del cucchiaio."
    ]
  },
  {
    "id": 98,
    "nome": "Bay Breeze",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di mirtillo rosso",
        "quantita": "75 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "45 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa vodka, succo di mirtillo rosso e succo di ananas. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/bay-breeze.jpg",
    "tag": [
      "Long drink",
      "Vodka"
    ],
    "note": [
      "Agita il succo di ananas per distribuire la polpa."
    ]
  },
  {
    "id": 99,
    "nome": "Madras",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di mirtillo rosso",
        "quantita": "75 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "45 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa vodka, succo di mirtillo rosso e succo di arancia. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Fetta di arancia",
    "immagine": "img/madras.jpg",
    "tag": [
      "Long drink",
      "Vodka"
    ],
    "note": [
      "Filtra la spremuta per una consistenza più leggera."
    ]
  },
  {
    "id": 100,
    "nome": "Cape Codder",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di mirtillo rosso",
        "quantita": "120 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa vodka, succo di mirtillo rosso e succo di lime. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Lime",
    "immagine": "img/cape-codder.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ],
    "note": [
      "Scegli un succo di mirtillo rosso leggermente dolce."
    ]
  },
  {
    "id": 101,
    "nome": "Greyhound",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa vodka e succo di pompelmo. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Fetta di pompelmo",
    "immagine": "img/greyhound.jpg",
    "tag": [
      "Long drink",
      "Vodka"
    ],
    "note": [
      "Usa pompelmo rosa per un gusto più morbido."
    ]
  },
  {
    "id": 102,
    "nome": "Salty Dog",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Inumidisci metà del bordo con uno spicchio di lime e passalo nel sale. Riunisci nello shaker gin e succo di pompelmo. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Bordo di sale",
    "immagine": "img/salty-dog.jpg",
    "tag": [
      "Su ghiaccio",
      "Gin"
    ],
    "note": [
      "Inumidisci con pompelmo metà del bordo e passalo nel sale."
    ]
  },
  {
    "id": 103,
    "nome": "French Martini",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "45 ml"
      },
      {
        "nome": "Chambord",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "45 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka, Chambord e succo di ananas. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Lampone",
    "immagine": "img/french-martini.jpg",
    "tag": [
      "In coppa",
      "Vodka"
    ],
    "note": [
      "Agita con energia per montare il succo di ananas."
    ]
  },
  {
    "id": 104,
    "nome": "Pornstar Martini BarPilot",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Vodka alla vaniglia",
        "quantita": "40 ml"
      },
      {
        "nome": "Passoã",
        "quantita": "15 ml"
      },
      {
        "nome": "Purea di frutto della passione",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di vaniglia",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka alla vaniglia, Passoã, purea di frutto della passione, succo di lime e sciroppo di vaniglia. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Mezzo frutto della passione",
    "immagine": "img/pornstar-martini.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Usa purea di frutto della passione senza semi."
    ]
  },
  {
    "id": 105,
    "nome": "Dirty Martini",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "10 ml"
      },
      {
        "nome": "Salamoia di olive",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa gin, vermouth secco e salamoia di olive nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Olive verdi",
    "immagine": "img/dirty-martini.jpg",
    "tag": [
      "Aromatico",
      "Gin"
    ],
    "note": [
      "Filtra la salamoia delle olive prima di misurarla."
    ]
  },
  {
    "id": 106,
    "nome": "Vodka Gimlet",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka, succo di lime e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Lime",
    "immagine": "img/vodka-gimlet.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Per una coppa limpida filtra due volte."
    ]
  },
  {
    "id": 107,
    "nome": "Chocolate Martini",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "40 ml"
      },
      {
        "nome": "Crème de Cacao",
        "quantita": "25 ml"
      },
      {
        "nome": "Crema di whisky",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka, Crème de Cacao e crema di whisky. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scaglie di cioccolato",
    "immagine": "img/chocolate-martini.jpg",
    "tag": [
      "In coppa",
      "Vodka"
    ],
    "note": [
      "Usa una grattugia fine per il cioccolato appena prima del servizio."
    ]
  },
  {
    "id": 108,
    "nome": "Mudslide",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "30 ml"
      },
      {
        "nome": "Liquore al caffè",
        "quantita": "30 ml"
      },
      {
        "nome": "Crema di whisky",
        "quantita": "30 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka, liquore al caffè, crema di whisky e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Scaglie di cioccolato",
    "immagine": "img/mudslide.jpg",
    "tag": [
      "Su ghiaccio",
      "Cremoso"
    ],
    "note": [
      "Usa la panna fredda di frigorifero."
    ]
  },
  {
    "id": 109,
    "nome": "Blue Martini",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "50 ml"
      },
      {
        "nome": "Blue Curaçao",
        "quantita": "15 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa vodka, Blue Curaçao e vermouth secco nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/blue-martini.jpg",
    "tag": [
      "Aromatico",
      "Vodka"
    ],
    "note": [
      "Scegli un vermouth molto secco."
    ]
  },
  {
    "id": 110,
    "nome": "Hemingway Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, succo di pompelmo, succo di lime e Maraschino. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Lime",
    "immagine": "img/hemingway-daiquiri.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Premi il pompelmo sullo spremiagrumi senza schiacciare la scorza."
    ]
  },
  {
    "id": 111,
    "nome": "Hotel Nacional",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "35 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Apricot Brandy",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, succo di ananas, succo di lime, Apricot Brandy e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra nel bicchiere ben freddo.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/hotel-nacional.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Filtra con un colino fine per trattenere le fibre."
    ]
  },
  {
    "id": 112,
    "nome": "Hurricane",
    "alcolico": true,
    "bicchiere": "Hurricane",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "30 ml"
      },
      {
        "nome": "Rum scuro",
        "quantita": "30 ml"
      },
      {
        "nome": "Purea di frutto della passione",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, rum scuro, purea di frutto della passione, succo di arancia, succo di lime e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio tritato.",
    "garnish": "Arancia e ciliegia",
    "immagine": "img/hurricane.jpg",
    "tag": [
      "Tropicale",
      "Agrumato"
    ],
    "note": [
      "Usa due rum con profili diversi."
    ]
  },
  {
    "id": 113,
    "nome": "Planter’s Punch",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di canna",
        "quantita": "15 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Acqua",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum scuro, succo di lime, sciroppo di canna, Angostura Bitters e acqua. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Menta",
    "immagine": "img/planter-s-punch.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Versione BarPilot con sciroppo di canna e bitter."
    ]
  },
  {
    "id": 114,
    "nome": "Painkiller",
    "alcolico": true,
    "bicchiere": "Hurricane",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "90 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "30 ml"
      },
      {
        "nome": "Crema di cocco",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum scuro, succo di ananas, succo di arancia e crema di cocco. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio tritato.",
    "garnish": "Noce moscata",
    "immagine": "img/painkiller.jpg",
    "tag": [
      "Tropicale",
      "Rum scuro"
    ],
    "note": [
      "Con una grattugia fine, distribuisci un velo di noce moscata sulla schiuma."
    ]
  },
  {
    "id": 115,
    "nome": "Jungle Bird",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "45 ml"
      },
      {
        "nome": "Campari",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum scuro, Campari, succo di ananas, succo di lime e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/jungle-bird.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Scegli ananas maturo per bilanciare il bitter."
    ]
  },
  {
    "id": 116,
    "nome": "Rum Runner",
    "alcolico": true,
    "bicchiere": "Hurricane",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "30 ml"
      },
      {
        "nome": "Rum bianco",
        "quantita": "25 ml"
      },
      {
        "nome": "Liquore alla banana",
        "quantita": "15 ml"
      },
      {
        "nome": "Crème de Mûre",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum scuro, rum bianco, liquore alla banana, Crème de Mûre, succo di ananas, succo di lime e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio tritato.",
    "garnish": "Fetta di banana",
    "immagine": "img/rum-runner.jpg",
    "tag": [
      "Tropicale",
      "Agrumato"
    ],
    "note": [
      "Raffredda il bicchiere prima di versare."
    ]
  },
  {
    "id": 117,
    "nome": "Zombie BarPilot",
    "alcolico": true,
    "bicchiere": "Tiki mug in ceramica",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "25 ml"
      },
      {
        "nome": "Rum scuro",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di cannella",
        "quantita": "15 ml"
      },
      {
        "nome": "Falernum",
        "quantita": "15 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "5 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, rum scuro, succo di pompelmo, succo di lime, sciroppo di cannella, Falernum, granatina e Angostura Bitters. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Riempi la tiki mug di ghiaccio tritato e filtra il cocktail con un colino.",
    "garnish": "Menta",
    "immagine": "img/zombie-barpilot.jpg",
    "tag": [
      "Tropicale",
      "Agrumato"
    ],
    "note": [
      "Questa variante dello Zombie di Donn Beach usa due tipi di rum e non prevede il Pernod. Scegli un rum scuro aromatico e pompelmo fresco."
    ]
  },
  {
    "id": 118,
    "nome": "Corn ’n’ Oil",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "50 ml"
      },
      {
        "nome": "Falernum",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "10 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa rum scuro, Falernum, succo di lime e Angostura Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Lime",
    "immagine": "img/corn-n-oil.jpg",
    "tag": [
      "Aperitivo",
      "Agrumato"
    ]
  },
  {
    "id": 119,
    "nome": "El Presidente",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth bianco",
        "quantita": "25 ml"
      },
      {
        "nome": "Orange Curaçao",
        "quantita": "10 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "5 ml"
      }
    ],
    "preparazione": "Versa rum bianco, vermouth bianco dolce, Orange Curaçao e granatina nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di arancia",
    "immagine": "img/el-presidente.jpg",
    "tag": [
      "Aromatico",
      "Rum bianco"
    ],
    "note": [
      "Usa un vermouth bianco dolce."
    ]
  },
  {
    "id": 120,
    "nome": "Mary Pickford",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "45 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "7,5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, succo di ananas, Maraschino e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Ciliegia",
    "immagine": "img/mary-pickford.jpg",
    "tag": [
      "In coppa",
      "Rum bianco"
    ],
    "note": [
      "Preferisci un succo di ananas non zuccherato."
    ]
  },
  {
    "id": 121,
    "nome": "Old Cuban",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Rum invecchiato",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "20 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Champagne",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum invecchiato, succo di lime, sciroppo di zucchero, foglie di menta e Angostura Bitters. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo. Completa lentamente con Champagne senza agitare.",
    "garnish": "Menta",
    "immagine": "img/old-cuban.jpg",
    "tag": [
      "Frizzante",
      "Menta"
    ],
    "note": [
      "Premi la menta tra i palmi senza spezzarla."
    ]
  },
  {
    "id": 122,
    "nome": "Queen’s Park Swizzle",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum invecchiato",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di canna",
        "quantita": "15 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "8"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "3 spruzzi"
      }
    ],
    "preparazione": "Premi la menta con il lime e lo sciroppo nel bicchiere. Aggiungi il rum e ghiaccio tritato, poi mescola velocemente con il cucchiaio da bar. Versa le gocce di bitter sulla superficie.",
    "garnish": "Menta",
    "immagine": "img/queen-s-park-swizzle.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ],
    "note": [
      "Tieni da parte il bitter per colorare la superficie."
    ]
  },
  {
    "id": 123,
    "nome": "Navy Grog BarPilot",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "25 ml"
      },
      {
        "nome": "Rum scuro",
        "quantita": "25 ml"
      },
      {
        "nome": "Rum invecchiato",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, rum scuro, rum invecchiato, succo di lime, succo di pompelmo e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Menta e lime",
    "immagine": "img/navy-grog-barpilot.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Sciogli lo sciroppo di miele nei succhi."
    ]
  },
  {
    "id": 124,
    "nome": "Yellow Bird",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "30 ml"
      },
      {
        "nome": "Galliano",
        "quantita": "15 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, Galliano, Triple Sec e succo di lime. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Lime",
    "immagine": "img/yellow-bird.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Usa lime fresco per equilibrare il Galliano."
    ]
  },
  {
    "id": 125,
    "nome": "Rum Sour",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum invecchiato",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum invecchiato, succo di limone, sciroppo di zucchero e albume pastorizzato. Agita per 15 secondi senza ghiaccio per montare l’albume. Aggiungi cubetti di ghiaccio e agita per 15 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Scorza di limone",
    "immagine": "img/rum-sour.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Filtra delicatamente senza rompere la schiuma."
    ]
  },
  {
    "id": 126,
    "nome": "Mezcal Margarita",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Mezcal",
        "quantita": "45 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "5 ml"
      }
    ],
    "preparazione": "Inumidisci metà del bordo con uno spicchio di lime e passalo nel sale. Riunisci nello shaker mezcal, Triple Sec, succo di lime e sciroppo di agave. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Bordo di sale",
    "immagine": "img/mezcal-margarita.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 127,
    "nome": "Spicy Margarita",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "15 ml"
      },
      {
        "nome": "Rondelle di jalapeño",
        "quantita": "2"
      }
    ],
    "preparazione": "Riunisci nello shaker tequila, succo di lime, Triple Sec e una rondella di jalapeño. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Jalapeño",
    "immagine": "img/spicy-margarita.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Premi una rondella nello shaker e tieni la seconda per decorare."
    ]
  },
  {
    "id": 128,
    "nome": "Mango Margarita",
    "alcolico": true,
    "bicchiere": "Coppa grande",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Purea di mango",
        "quantita": "70 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Versa nel frullatore tequila, purea di mango, succo di lime e Triple Sec. Aggiungi 90 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Lime",
    "immagine": "img/mango-margarita.jpg",
    "tag": [
      "Frozen",
      "Agrumato"
    ]
  },
  {
    "id": 129,
    "nome": "Strawberry Margarita",
    "alcolico": true,
    "bicchiere": "Coppa grande",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Purea di fragola",
        "quantita": "75 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Versa nel frullatore tequila, purea di fragola, succo di lime e Triple Sec. Aggiungi 90 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Fragola",
    "immagine": "img/strawberry-margarita.jpg",
    "tag": [
      "Frozen",
      "Agrumato"
    ]
  },
  {
    "id": 130,
    "nome": "Cadillac Margarita",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "10 ml"
      },
      {
        "nome": "Grand Marnier",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Inumidisci metà del bordo con uno spicchio di lime e passalo nel sale. Riunisci nello shaker tequila, succo di lime e sciroppo di agave. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Versa Grand Marnier sul dorso di un cucchiaino appena sopra la superficie.",
    "garnish": "Bordo di sale",
    "immagine": "img/cadillac-margarita.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Tieni il Grand Marnier per ultimo e versalo sul drink filtrato."
    ]
  },
  {
    "id": 131,
    "nome": "Ranch Water",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Acqua frizzante",
        "quantita": "140 ml"
      }
    ],
    "preparazione": "Versa tequila e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lime",
    "immagine": "img/ranch-water.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 132,
    "nome": "Mexican Mule",
    "alcolico": true,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa tequila e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lime",
    "immagine": "img/mexican-mule.jpg",
    "tag": [
      "Speziato",
      "Agrumato"
    ]
  },
  {
    "id": 133,
    "nome": "Batanga",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Cola",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Inumidisci metà del bordo con uno spicchio di lime e passalo nel sale. Versa tequila e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con cola. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Bordo di sale",
    "immagine": "img/batanga.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 134,
    "nome": "Matador",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker tequila, succo di ananas e succo di lime. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/matador.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 135,
    "nome": "Cantarito",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "25 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "25 ml"
      },
      {
        "nome": "Soda al pompelmo rosa",
        "quantita": "80 ml"
      }
    ],
    "preparazione": "Versa tequila, succo di arancia, succo di lime e succo di pompelmo nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda al pompelmo rosa. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di pompelmo",
    "immagine": "img/cantarito.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ],
    "note": [
      "Se hai una tazza di terracotta per bevande, raffreddala prima del servizio."
    ]
  },
  {
    "id": 136,
    "nome": "Siesta",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Campari",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker tequila, Campari, succo di pompelmo, succo di lime e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di pompelmo",
    "immagine": "img/siesta.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 137,
    "nome": "Mexican Firing Squad",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "20 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Riunisci nello shaker tequila, succo di lime, granatina e Angostura Bitters. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Fetta di lime",
    "immagine": "img/mexican-firing-squad.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 138,
    "nome": "Oaxaca Old Fashioned",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Mezcal",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "5 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa tequila, mezcal, sciroppo di agave e Angostura Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di arancia",
    "immagine": "img/oaxaca-old-fashioned.jpg",
    "tag": [
      "Aperitivo",
      "Tequila"
    ]
  },
  {
    "id": 139,
    "nome": "Rosita",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Campari",
        "quantita": "15 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "15 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "15 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Versa tequila, Campari, vermouth rosso, vermouth secco e Angostura Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di limone",
    "immagine": "img/rosita.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 140,
    "nome": "Mezcal Negroni",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Mezcal",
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
    "preparazione": "Versa mezcal, Campari e vermouth rosso nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di arancia",
    "immagine": "img/mezcal-negroni.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 141,
    "nome": "Tequila Sour",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "15 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker tequila, succo di limone, sciroppo di agave e albume pastorizzato. Agita per 15 secondi senza ghiaccio per montare l’albume. Aggiungi cubetti di ghiaccio e agita per 15 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Fetta di limone",
    "immagine": "img/tequila-sour.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 142,
    "nome": "New York Sour",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "20 ml"
      },
      {
        "nome": "Vino rosso",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Bourbon Whiskey, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Versa vino rosso sul dorso di un cucchiaino appena sopra la superficie.",
    "garnish": "Scorza di limone",
    "immagine": "img/new-york-sour.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ],
    "note": [
      "Fai galleggiare il vino rosso versandolo sul dorso del cucchiaio."
    ]
  },
  {
    "id": 143,
    "nome": "Gold Rush",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Bourbon Whiskey, succo di limone e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Scorza di limone",
    "immagine": "img/gold-rush.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 144,
    "nome": "Brown Derby",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Bourbon Whiskey, succo di pompelmo e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Fetta di pompelmo",
    "immagine": "img/brown-derby.jpg",
    "tag": [
      "In coppa",
      "Bourbon Whiskey"
    ]
  },
  {
    "id": 145,
    "nome": "Ward Eight",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "20 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Rye Whiskey, succo di limone, succo di arancia e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Ciliegia",
    "immagine": "img/ward-eight.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 146,
    "nome": "Sazerac",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "55 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "5 ml"
      },
      {
        "nome": "Peychaud’s Bitters",
        "quantita": "3 spruzzi"
      },
      {
        "nome": "Assenzio",
        "quantita": "3 ml"
      }
    ],
    "preparazione": "Rivesti le pareti del bicchiere di servizio con l’assenzio. Versa Rye Whiskey, sciroppo di zucchero e Peychaud’s Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/sazerac.jpg",
    "tag": [
      "Aromatico",
      "Rye Whiskey"
    ],
    "note": [
      "Ruota il bicchiere con l’assenzio per bagnare le pareti."
    ]
  },
  {
    "id": 147,
    "nome": "Vieux Carré",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "30 ml"
      },
      {
        "nome": "Cognac",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "30 ml"
      },
      {
        "nome": "Bénédictine",
        "quantita": "5 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Peychaud’s Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa Rye Whiskey, cognac, vermouth rosso, Bénédictine, Angostura Bitters e Peychaud’s Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Ciliegia",
    "immagine": "img/vieux-carre.jpg",
    "tag": [
      "Aperitivo",
      "Rye Whiskey"
    ]
  },
  {
    "id": 148,
    "nome": "Rob Roy",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "30 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa Scotch Whisky, vermouth rosso e Angostura Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/rob-roy.jpg",
    "tag": [
      "Aromatico",
      "Scotch Whisky"
    ]
  },
  {
    "id": 149,
    "nome": "Bobby Burns",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "45 ml"
      },
      {
        "nome": "Bénédictine",
        "quantita": "5 ml"
      }
    ],
    "preparazione": "Versa Scotch Whisky, vermouth rosso e Bénédictine nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/bobby-burns.jpg",
    "tag": [
      "Aromatico",
      "Scotch Whisky"
    ]
  },
  {
    "id": 150,
    "nome": "Scotch e arancia rossa",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di arancia rossa",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Scotch Whisky, succo di arancia rossa, succo di limone e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Arancia rossa",
    "immagine": "img/scotch-e-arancia-rossa.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 151,
    "nome": "Old Pal",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "30 ml"
      },
      {
        "nome": "Campari",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Rye Whiskey, vermouth secco e Campari nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/old-pal.jpg",
    "tag": [
      "Aromatico",
      "Amaro"
    ]
  },
  {
    "id": 152,
    "nome": "Toronto",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "55 ml"
      },
      {
        "nome": "Fernet-Branca",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa Rye Whiskey, Fernet-Branca, sciroppo di zucchero e Angostura Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di arancia",
    "immagine": "img/toronto.jpg",
    "tag": [
      "Aromatico",
      "Rye Whiskey"
    ]
  },
  {
    "id": 153,
    "nome": "Remember the Maine",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "20 ml"
      },
      {
        "nome": "Cherry Heering",
        "quantita": "10 ml"
      },
      {
        "nome": "Assenzio",
        "quantita": "2 ml"
      }
    ],
    "preparazione": "Rivesti le pareti del bicchiere di servizio con l’assenzio. Versa Rye Whiskey, vermouth rosso e Cherry Heering nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/remember-the-maine.jpg",
    "tag": [
      "Aromatico",
      "Rye Whiskey"
    ]
  },
  {
    "id": 154,
    "nome": "Kentucky Mule",
    "alcolico": true,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versa Bourbon Whiskey e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Menta",
    "immagine": "img/kentucky-mule.jpg",
    "tag": [
      "Speziato",
      "Agrumato"
    ]
  },
  {
    "id": 155,
    "nome": "Lynchburg Lemonade",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tennessee Whiskey",
        "quantita": "35 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Limonata frizzante",
        "quantita": "80 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Tennessee Whiskey, Triple Sec, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con limonata frizzante senza agitare.",
    "garnish": "Fetta di limone",
    "immagine": "img/lynchburg-lemonade.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 156,
    "nome": "Whisky Highball",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Scotch Whisky",
        "quantita": "45 ml"
      },
      {
        "nome": "Soda",
        "quantita": "135 ml"
      }
    ],
    "preparazione": "Versa Scotch Whisky nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Scorza di limone",
    "immagine": "img/whisky-highball.jpg",
    "tag": [
      "Long drink",
      "Scotch Whisky"
    ]
  },
  {
    "id": 157,
    "nome": "Irish Coffee",
    "alcolico": true,
    "bicchiere": "Tazza in vetro termoresistente",
    "ingredienti": [
      {
        "nome": "Irish Whiskey",
        "quantita": "40 ml"
      },
      {
        "nome": "Caffè caldo",
        "quantita": "90 ml"
      },
      {
        "nome": "Sciroppo di canna",
        "quantita": "10 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Scalda la tazza con acqua calda e svuotala. Mescola nella tazza Irish Whiskey, caffè caldo e sciroppo di canna. Monta appena la panna con una frusta e falla scivolare sul dorso del cucchiaio sopra il caffè.",
    "garnish": "Noce moscata",
    "immagine": "img/irish-coffee.jpg",
    "tag": [
      "Caldo",
      "Cremoso"
    ]
  },
  {
    "id": 158,
    "nome": "Campari Spritz",
    "alcolico": true,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Campari",
        "quantita": "60 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "90 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Campari e Prosecco nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di arancia",
    "immagine": "img/campari-spritz.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 159,
    "nome": "Limoncello Spritz",
    "alcolico": true,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Limoncello",
        "quantita": "50 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "90 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Limoncello e Prosecco nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Limone e menta",
    "immagine": "img/limoncello-spritz.jpg",
    "tag": [
      "Aperitivo",
      "Limoncello"
    ]
  },
  {
    "id": 160,
    "nome": "Select Spritz",
    "alcolico": true,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Select",
        "quantita": "60 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "90 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Select e Prosecco nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Oliva verde",
    "immagine": "img/select-spritz.jpg",
    "tag": [
      "Aperitivo",
      "Select"
    ]
  },
  {
    "id": 161,
    "nome": "Cynar Spritz",
    "alcolico": true,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Cynar",
        "quantita": "50 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "90 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Cynar e Prosecco nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di arancia",
    "immagine": "img/cynar-spritz.jpg",
    "tag": [
      "Aperitivo",
      "Cynar"
    ]
  },
  {
    "id": 162,
    "nome": "Hugo Rosé",
    "alcolico": true,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Sciroppo di sambuco",
        "quantita": "20 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Spumante rosé",
        "quantita": "100 ml"
      },
      {
        "nome": "Soda",
        "quantita": "40 ml"
      }
    ],
    "preparazione": "Riempi il calice con cubetti di ghiaccio. Aggiungi menta e sciroppo di sambuco. Versa spumante rosé e soda, poi mescola delicatamente.",
    "garnish": "Menta e lamponi",
    "immagine": "img/hugo-rose.jpg",
    "tag": [
      "Aperitivo",
      "Menta"
    ]
  },
  {
    "id": 163,
    "nome": "Sarti Spritz",
    "alcolico": true,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Sarti Rosa",
        "quantita": "60 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "90 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Sarti Rosa e Prosecco nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di pompelmo",
    "immagine": "img/sarti-spritz.jpg",
    "tag": [
      "Aperitivo",
      "Sarti Rosa"
    ]
  },
  {
    "id": 164,
    "nome": "Bicicletta",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Campari",
        "quantita": "45 ml"
      },
      {
        "nome": "Vino bianco",
        "quantita": "90 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Campari e vino bianco nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di arancia",
    "immagine": "img/bicicletta.jpg",
    "tag": [
      "Long drink",
      "Amaro"
    ]
  },
  {
    "id": 165,
    "nome": "Milano Torino",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Campari",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "45 ml"
      }
    ],
    "preparazione": "Versa Campari e vermouth rosso nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di arancia",
    "immagine": "img/milano-torino.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 166,
    "nome": "Campari Soda",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Campari",
        "quantita": "50 ml"
      },
      {
        "nome": "Soda",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa Campari nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di arancia",
    "immagine": "img/campari-soda.jpg",
    "tag": [
      "Long drink",
      "Amaro"
    ]
  },
  {
    "id": 167,
    "nome": "Vermouth Tonic",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vermouth bianco",
        "quantita": "60 ml"
      },
      {
        "nome": "Acqua tonica",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa vermouth bianco nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua tonica. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Scorza di limone",
    "immagine": "img/vermouth-tonic.jpg",
    "tag": [
      "Long drink",
      "Vermouth bianco"
    ]
  },
  {
    "id": 168,
    "nome": "Rossini",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Purea di fragola",
        "quantita": "50 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Raffredda la flûte e gli ingredienti. Versa purea di fragola sul fondo. Inclina il bicchiere e aggiungi Prosecco in due riprese.",
    "garnish": "Fragola",
    "immagine": "img/rossini.jpg",
    "tag": [
      "Frizzante",
      "Purea di fragola"
    ]
  },
  {
    "id": 169,
    "nome": "Puccini",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Succo di mandarino",
        "quantita": "50 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Raffredda la flûte e gli ingredienti. Versa succo di mandarino sul fondo. Inclina il bicchiere e aggiungi Prosecco in due riprese.",
    "garnish": "Spicchio di mandarino",
    "immagine": "img/puccini.jpg",
    "tag": [
      "Frizzante",
      "Succo di mandarino"
    ]
  },
  {
    "id": 170,
    "nome": "Tintoretto",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Succo di melagrana",
        "quantita": "50 ml"
      },
      {
        "nome": "Prosecco",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Raffredda la flûte e gli ingredienti. Versa succo di melagrana sul fondo. Inclina il bicchiere e aggiungi Prosecco in due riprese.",
    "garnish": "Chicchi di melagrana",
    "immagine": "img/tintoretto.jpg",
    "tag": [
      "Frizzante",
      "Succo di melagrana"
    ]
  },
  {
    "id": 171,
    "nome": "French 76",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "35 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Champagne",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo. Completa lentamente con Champagne senza agitare.",
    "garnish": "Scorza di limone",
    "immagine": "img/french-76.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 172,
    "nome": "Champagne Cocktail",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "5 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Cognac",
        "quantita": "10 ml"
      },
      {
        "nome": "Champagne",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Raffredda la flûte e gli ingredienti. Versa sciroppo di zucchero, Angostura Bitters e cognac sul fondo. Inclina il bicchiere e aggiungi Champagne in due riprese.",
    "garnish": "Scorza di arancia",
    "immagine": "img/champagne-cocktail.jpg",
    "tag": [
      "Frizzante",
      "Sciroppo di zucchero"
    ],
    "note": [
      "Usa lo sciroppo al posto della zolletta per distribuire il bitter in modo uniforme."
    ]
  },
  {
    "id": 173,
    "nome": "Death in the Afternoon",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Assenzio",
        "quantita": "20 ml"
      },
      {
        "nome": "Champagne",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Raffredda la flûte e gli ingredienti. Versa assenzio sul fondo. Inclina il bicchiere e aggiungi Champagne in due riprese.",
    "garnish": "Scorza di limone",
    "immagine": "img/death-in-the-afternoon.jpg",
    "tag": [
      "Frizzante",
      "Assenzio"
    ],
    "note": [
      "Versa lo Champagne molto freddo fino a ottenere un aspetto opalescente."
    ]
  },
  {
    "id": 174,
    "nome": "Brandy Crusta",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "50 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Orange Curaçao",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "5 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Inumidisci il bordo della coppa con limone e passalo nello zucchero. Riunisci nello shaker cognac, Maraschino, Orange Curaçao, succo di limone, sciroppo di zucchero e Angostura Bitters. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Bordo di zucchero",
    "immagine": "img/brandy-crusta.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Inserisci una lunga spirale di limone nella coppa."
    ]
  },
  {
    "id": 175,
    "nome": "French 125",
    "alcolico": true,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Champagne",
        "quantita": "75 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker cognac, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo. Completa lentamente con Champagne senza agitare.",
    "garnish": "Scorza di limone",
    "immagine": "img/french-125.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 176,
    "nome": "Japanese Cocktail",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "55 ml"
      },
      {
        "nome": "Orzata",
        "quantita": "15 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa cognac, orzata e Angostura Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/japanese-cocktail.jpg",
    "tag": [
      "Aromatico",
      "Cognac"
    ]
  },
  {
    "id": 177,
    "nome": "Champs-Élysées",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "45 ml"
      },
      {
        "nome": "Green Chartreuse",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Riunisci nello shaker cognac, Green Chartreuse, succo di limone, sciroppo di zucchero e Angostura Bitters. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/champs-elysees.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 178,
    "nome": "Cognac Sour",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker cognac, succo di limone, sciroppo di zucchero e albume pastorizzato. Agita per 15 secondi senza ghiaccio per montare l’albume. Aggiungi cubetti di ghiaccio e agita per 15 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Fetta di limone",
    "immagine": "img/cognac-sour.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 179,
    "nome": "Brandy Daisy",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Cognac",
        "quantita": "45 ml"
      },
      {
        "nome": "Orange Curaçao",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "40 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker cognac, Orange Curaçao, succo di limone e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Arancia",
    "immagine": "img/brandy-daisy.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 180,
    "nome": "Jack Rose",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Calvados",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Calvados, succo di limone e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Fetta di mela",
    "immagine": "img/jack-rose.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 181,
    "nome": "Calvados Tonic",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Calvados",
        "quantita": "45 ml"
      },
      {
        "nome": "Acqua tonica",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versa Calvados nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua tonica. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di mela",
    "immagine": "img/calvados-tonic.jpg",
    "tag": [
      "Long drink",
      "Calvados"
    ]
  },
  {
    "id": 182,
    "nome": "Pisco Punch",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Pisco",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Pisco, succo di ananas, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/pisco-punch.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 183,
    "nome": "Chilcano",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Pisco",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "2 spruzzi"
      },
      {
        "nome": "Ginger Ale",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa Pisco, succo di lime e Angostura Bitters nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger Ale. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di lime",
    "immagine": "img/chilcano.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 184,
    "nome": "Capitán",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Pisco",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "45 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Versa Pisco, vermouth rosso e Angostura Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/capitan.jpg",
    "tag": [
      "Aromatico",
      "Pisco"
    ]
  },
  {
    "id": 185,
    "nome": "Caipirinha al maracujá",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Cachaça",
        "quantita": "50 ml"
      },
      {
        "nome": "Spicchi di lime",
        "quantita": "4"
      },
      {
        "nome": "Purea di frutto della passione",
        "quantita": "35 ml"
      },
      {
        "nome": "Zucchero di canna",
        "quantita": "2 cucchiaini"
      }
    ],
    "preparazione": "Nel bicchiere, schiaccia delicatamente gli spicchi di lime e lo zucchero con un pestello. Aggiungi Cachaça e purea di frutto della passione e ghiaccio tritato. Mescola dal fondo per sciogliere lo zucchero.",
    "garnish": "Frutto della passione",
    "immagine": "img/caipirinha-al-maracuja.jpg",
    "tag": [
      "Pestato",
      "Cachaça"
    ]
  },
  {
    "id": 186,
    "nome": "Batida de Coco",
    "alcolico": true,
    "bicchiere": "Coppa grande",
    "ingredienti": [
      {
        "nome": "Cachaça",
        "quantita": "45 ml"
      },
      {
        "nome": "Latte di cocco",
        "quantita": "60 ml"
      },
      {
        "nome": "Latte condensato",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Versa nel frullatore Cachaça, latte di cocco e latte condensato. Aggiungi 90 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Cocco grattugiato",
    "immagine": "img/batida-de-coco.jpg",
    "tag": [
      "Frozen",
      "Cachaça"
    ]
  },
  {
    "id": 187,
    "nome": "Caipirissima",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "50 ml"
      },
      {
        "nome": "Spicchi di lime",
        "quantita": "6"
      },
      {
        "nome": "Zucchero di canna",
        "quantita": "2 cucchiaini"
      }
    ],
    "preparazione": "Nel bicchiere, schiaccia delicatamente gli spicchi di lime e lo zucchero con un pestello. Aggiungi rum bianco e ghiaccio tritato. Mescola dal fondo per sciogliere lo zucchero.",
    "garnish": "Lime",
    "immagine": "img/caipirissima.jpg",
    "tag": [
      "Pestato",
      "Rum bianco"
    ]
  },
  {
    "id": 188,
    "nome": "Amaretto Sour",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Amaretto",
        "quantita": "50 ml"
      },
      {
        "nome": "Bourbon Whiskey",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "5 ml"
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Amaretto, Bourbon Whiskey, succo di limone, sciroppo di zucchero e albume pastorizzato. Agita per 15 secondi senza ghiaccio per montare l’albume. Aggiungi cubetti di ghiaccio e agita per 15 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Ciliegia",
    "immagine": "img/amaretto-sour.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 189,
    "nome": "Caffè all’amaretto",
    "alcolico": true,
    "bicchiere": "Tazza in vetro termoresistente",
    "ingredienti": [
      {
        "nome": "Amaretto",
        "quantita": "35 ml"
      },
      {
        "nome": "Caffè caldo",
        "quantita": "100 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Scalda la tazza con acqua calda e svuotala. Mescola nella tazza Amaretto e caffè caldo. Monta appena la panna con una frusta e falla scivolare sul dorso del cucchiaio sopra il caffè.",
    "garnish": "Mandorle in scaglie",
    "immagine": "img/caffe-all-amaretto.jpg",
    "tag": [
      "Caldo",
      "Cremoso"
    ]
  },
  {
    "id": 190,
    "nome": "Grasshopper",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Crème de Menthe verde",
        "quantita": "25 ml"
      },
      {
        "nome": "Crème de Cacao bianca",
        "quantita": "25 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Crème de Menthe verde, Crème de Cacao bianca e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Menta",
    "immagine": "img/grasshopper.jpg",
    "tag": [
      "In coppa",
      "Cremoso"
    ]
  },
  {
    "id": 191,
    "nome": "Golden Cadillac",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Galliano",
        "quantita": "25 ml"
      },
      {
        "nome": "Crème de Cacao bianca",
        "quantita": "25 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Galliano, Crème de Cacao bianca e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Noce moscata",
    "immagine": "img/golden-cadillac.jpg",
    "tag": [
      "In coppa",
      "Cremoso"
    ]
  },
  {
    "id": 192,
    "nome": "Pink Squirrel",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Crème de Noyaux",
        "quantita": "25 ml"
      },
      {
        "nome": "Crème de Cacao bianca",
        "quantita": "25 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Crème de Noyaux, Crème de Cacao bianca e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Ciliegia",
    "immagine": "img/pink-squirrel.jpg",
    "tag": [
      "In coppa",
      "Cremoso"
    ]
  },
  {
    "id": 193,
    "nome": "Alexander al gin",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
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
    "preparazione": "Riunisci nello shaker gin, Crème de Cacao e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Noce moscata",
    "immagine": "img/alexander-al-gin.jpg",
    "tag": [
      "In coppa",
      "Cremoso"
    ]
  },
  {
    "id": 194,
    "nome": "Menta di seta",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "30 ml"
      },
      {
        "nome": "White Crème de Menthe",
        "quantita": "20 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di vaniglia",
        "quantita": "5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker vodka, White Crème de Menthe, panna fresca e sciroppo di vaniglia. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Menta",
    "immagine": "img/menta-di-seta.jpg",
    "tag": [
      "In coppa",
      "Cremoso"
    ]
  },
  {
    "id": 195,
    "nome": "Banshee",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Liquore alla banana",
        "quantita": "25 ml"
      },
      {
        "nome": "Crème de Cacao bianca",
        "quantita": "25 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "35 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker liquore alla banana, Crème de Cacao bianca e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Fetta di banana",
    "immagine": "img/banshee.jpg",
    "tag": [
      "In coppa",
      "Cremoso"
    ]
  },
  {
    "id": 196,
    "nome": "After Eight",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Crème de Cacao",
        "quantita": "25 ml"
      },
      {
        "nome": "Crème de Menthe verde",
        "quantita": "15 ml"
      },
      {
        "nome": "Crema di whisky",
        "quantita": "30 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Crème de Cacao, Crème de Menthe verde, crema di whisky e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Scaglie di cioccolato",
    "immagine": "img/after-eight.jpg",
    "tag": [
      "Su ghiaccio",
      "Cremoso"
    ]
  },
  {
    "id": 197,
    "nome": "Toasted Almond",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Amaretto",
        "quantita": "30 ml"
      },
      {
        "nome": "Liquore al caffè",
        "quantita": "30 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "40 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Amaretto, liquore al caffè e panna fresca. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Mandorle in scaglie",
    "immagine": "img/toasted-almond.jpg",
    "tag": [
      "Su ghiaccio",
      "Cremoso"
    ]
  },
  {
    "id": 198,
    "nome": "Black Manhattan",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "60 ml"
      },
      {
        "nome": "Averna",
        "quantita": "30 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Versa Rye Whiskey, Averna, Angostura Bitters e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/black-manhattan.jpg",
    "tag": [
      "Aromatico",
      "Rye Whiskey"
    ]
  },
  {
    "id": 199,
    "nome": "Chocolate Old Fashioned",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Bourbon Whiskey",
        "quantita": "55 ml"
      },
      {
        "nome": "Crème de Cacao",
        "quantita": "10 ml"
      },
      {
        "nome": "Bitter al cioccolato",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa Bourbon Whiskey, Crème de Cacao e Bitter al cioccolato nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di arancia",
    "immagine": "img/chocolate-old-fashioned.jpg",
    "tag": [
      "Aperitivo",
      "Bourbon Whiskey"
    ]
  },
  {
    "id": 200,
    "nome": "Carajillo",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Licor 43",
        "quantita": "45 ml"
      },
      {
        "nome": "Espresso",
        "quantita": "45 ml"
      }
    ],
    "preparazione": "Lascia intiepidire il caffè prima di chiudere lo shaker. Riunisci nello shaker Licor 43 e espresso. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Chicchi di caffè",
    "immagine": "img/carajillo.jpg",
    "tag": [
      "Su ghiaccio",
      "Caffè"
    ]
  },
  {
    "id": 201,
    "nome": "Irish Espresso Martini",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Irish Whiskey",
        "quantita": "35 ml"
      },
      {
        "nome": "Crema di whisky",
        "quantita": "20 ml"
      },
      {
        "nome": "Espresso",
        "quantita": "30 ml"
      },
      {
        "nome": "Liquore al caffè",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Lascia intiepidire il caffè prima di chiudere lo shaker. Riunisci nello shaker Irish Whiskey, crema di whisky, espresso e liquore al caffè. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Chicchi di caffè",
    "immagine": "img/irish-espresso-martini.jpg",
    "tag": [
      "In coppa",
      "Caffè"
    ]
  },
  {
    "id": 202,
    "nome": "Espresso Tonic",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Acqua tonica",
        "quantita": "120 ml"
      },
      {
        "nome": "Espresso",
        "quantita": "35 ml"
      }
    ],
    "preparazione": "Riempi il bicchiere con cubetti di ghiaccio. Versa la tonica fredda. Lascia intiepidire il caffè e versalo lentamente su un cubetto per ottenere due strati.",
    "garnish": "Scorza di arancia",
    "immagine": "img/espresso-tonic.jpg",
    "tag": [
      "A strati",
      "Caffè"
    ]
  },
  {
    "id": 203,
    "nome": "Caffè shakerato",
    "alcolico": false,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Espresso",
        "quantita": "60 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Prepara il caffè e lascialo intiepidire. Versalo nello shaker con lo sciroppo e abbondante ghiaccio. Agita energicamente per 15 secondi e filtra con un colino nella coppa fredda.",
    "garnish": "Chicchi di caffè",
    "immagine": "img/caffe-shakerato.jpg",
    "tag": [
      "In coppa",
      "Caffè"
    ]
  },
  {
    "id": 204,
    "nome": "Italian Coffee",
    "alcolico": true,
    "bicchiere": "Tazza in vetro termoresistente",
    "ingredienti": [
      {
        "nome": "Liquore Strega",
        "quantita": "25 ml"
      },
      {
        "nome": "Caffè caldo",
        "quantita": "100 ml"
      },
      {
        "nome": "Sciroppo di canna",
        "quantita": "5 ml"
      },
      {
        "nome": "Panna fresca",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Scalda la tazza con acqua calda e svuotala. Mescola nella tazza liquore Strega, caffè caldo e sciroppo di canna. Monta appena la panna con una frusta e falla scivolare sul dorso del cucchiaio sopra il caffè.",
    "garnish": "Cacao amaro",
    "immagine": "img/italian-coffee.jpg",
    "tag": [
      "Caldo",
      "Cremoso"
    ]
  },
  {
    "id": 205,
    "nome": "Irish Russian",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "35 ml"
      },
      {
        "nome": "Liquore al caffè",
        "quantita": "20 ml"
      },
      {
        "nome": "Crema di whisky",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Versa vodka, liquore al caffè e crema di whisky nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Chicchi di caffè",
    "immagine": "img/irish-russian.jpg",
    "tag": [
      "Aperitivo",
      "Vodka"
    ]
  },
  {
    "id": 206,
    "nome": "Strawberry Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa grande",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "50 ml"
      },
      {
        "nome": "Purea di fragola",
        "quantita": "80 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa nel frullatore rum bianco, purea di fragola, succo di lime e sciroppo di zucchero. Aggiungi 90 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Fragola",
    "immagine": "img/strawberry-daiquiri.jpg",
    "tag": [
      "Frozen",
      "Agrumato"
    ]
  },
  {
    "id": 207,
    "nome": "Mango Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa grande",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Purea di mango",
        "quantita": "75 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di canna",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa nel frullatore rum bianco, purea di mango, succo di lime e sciroppo di canna. Aggiungi 90 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Fetta di mango",
    "immagine": "img/mango-daiquiri.jpg",
    "tag": [
      "Frozen",
      "Agrumato"
    ]
  },
  {
    "id": 208,
    "nome": "Banana Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa grande",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Banana matura",
        "quantita": "70 g"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Liquore alla banana",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa nel frullatore rum bianco, banana matura, succo di lime e liquore alla banana. Aggiungi 90 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Fetta di banana",
    "immagine": "img/banana-daiquiri.jpg",
    "tag": [
      "Frozen",
      "Agrumato"
    ]
  },
  {
    "id": 209,
    "nome": "Pineapple Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, succo di ananas, succo di lime e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/pineapple-daiquiri.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 210,
    "nome": "Watermelon Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di anguria",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, succo di anguria, succo di lime e sciroppo di agave. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Fetta di anguria",
    "immagine": "img/watermelon-daiquiri.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 211,
    "nome": "Passion Fruit Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "50 ml"
      },
      {
        "nome": "Purea di frutto della passione",
        "quantita": "35 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di vaniglia",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, purea di frutto della passione, succo di lime e sciroppo di vaniglia. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Frutto della passione",
    "immagine": "img/passion-fruit-daiquiri.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 212,
    "nome": "Coconut Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "40 ml"
      },
      {
        "nome": "Rum al cocco",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Crema di cocco",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, rum al cocco, succo di lime e crema di cocco. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Cocco grattugiato",
    "immagine": "img/coconut-daiquiri.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 213,
    "nome": "Basil Daiquiri",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "50 ml"
      },
      {
        "nome": "Foglie di basilico",
        "quantita": "6"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker rum bianco, foglie di basilico, succo di lime e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra nel bicchiere ben freddo.",
    "garnish": "Basilico",
    "immagine": "img/basil-daiquiri.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ],
    "note": [
      "Premi le foglie prima di aggiungere il ghiaccio e filtra con un colino fine."
    ]
  },
  {
    "id": 214,
    "nome": "Mojito alla fragola",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Purea di fragola",
        "quantita": "35 ml"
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
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa rum bianco, purea di fragola, succo di lime, foglie di menta e sciroppo di zucchero nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fragola e menta",
    "immagine": "img/mojito-alla-fragola.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 215,
    "nome": "Mojito al maracujá",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Purea di frutto della passione",
        "quantita": "30 ml"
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
        "nome": "Sciroppo di canna",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa rum bianco, purea di frutto della passione, succo di lime, foglie di menta e sciroppo di canna nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Frutto della passione",
    "immagine": "img/mojito-al-maracuja.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 216,
    "nome": "Mojito ai lamponi",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Sciroppo di lamponi",
        "quantita": "20 ml"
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
        "nome": "Lamponi",
        "quantita": "4"
      },
      {
        "nome": "Soda",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Schiaccia i frutti con il pestello sul fondo del bicchiere. Versa rum bianco, sciroppo di lamponi, succo di lime, foglie di menta e lamponi nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lamponi",
    "immagine": "img/mojito-ai-lamponi.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 217,
    "nome": "Mojito al cocco",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum al cocco",
        "quantita": "35 ml"
      },
      {
        "nome": "Rum bianco",
        "quantita": "15 ml"
      },
      {
        "nome": "Crema di cocco",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa rum al cocco, rum bianco, crema di cocco, succo di lime e foglie di menta nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Menta",
    "immagine": "img/mojito-al-cocco.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ],
    "note": [
      "Stempera la crema di cocco con il rum prima di unire la menta."
    ]
  },
  {
    "id": 218,
    "nome": "Mojito al cetriolo",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di cetriolo",
        "quantita": "35 ml"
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
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa rum bianco, succo di cetriolo, succo di lime, foglie di menta e sciroppo di zucchero nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Cetriolo",
    "immagine": "img/mojito-al-cetriolo.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 219,
    "nome": "Mojito all’anguria",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di anguria",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "8"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "40 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa rum bianco, succo di anguria, succo di lime, foglie di menta e sciroppo di zucchero nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Anguria",
    "immagine": "img/mojito-all-anguria.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 220,
    "nome": "Mojito al mango",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "Purea di mango",
        "quantita": "35 ml"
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
        "nome": "Sciroppo di agave",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa rum bianco, purea di mango, succo di lime, foglie di menta e sciroppo di agave nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Mango",
    "immagine": "img/mojito-al-mango.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 221,
    "nome": "Mojito alle more",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Rum bianco",
        "quantita": "45 ml"
      },
      {
        "nome": "More",
        "quantita": "5"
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
        "nome": "Sciroppo di canna",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Schiaccia i frutti con il pestello sul fondo del bicchiere. Versa rum bianco, more, succo di lime, foglie di menta e sciroppo di canna nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "More e menta",
    "immagine": "img/mojito-alle-more.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 222,
    "nome": "London Mule",
    "alcolico": true,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di cetriolo",
        "quantita": "15 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa gin, succo di lime e succo di cetriolo nel bicchiere. Aggiungi cubetti di ghiaccio e completa con ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Cetriolo",
    "immagine": "img/london-mule.jpg",
    "tag": [
      "Speziato",
      "Agrumato"
    ]
  },
  {
    "id": 223,
    "nome": "Irish Mule",
    "alcolico": true,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Irish Whiskey",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versa Irish Whiskey e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lime",
    "immagine": "img/irish-mule.jpg",
    "tag": [
      "Speziato",
      "Agrumato"
    ]
  },
  {
    "id": 224,
    "nome": "Dark Rum Mule",
    "alcolico": true,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Rum scuro",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zenzero",
        "quantita": "10 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Versa rum scuro, succo di limone e sciroppo di zenzero nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Menta",
    "immagine": "img/dark-rum-mule.jpg",
    "tag": [
      "Speziato",
      "Agrumato"
    ]
  },
  {
    "id": 225,
    "nome": "Apple Mule",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di mela",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "80 ml"
      }
    ],
    "preparazione": "Versa vodka, succo di mela e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di mela",
    "immagine": "img/apple-mule.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 226,
    "nome": "Pear Mule",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Vodka",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di pera",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zenzero",
        "quantita": "5 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "80 ml"
      }
    ],
    "preparazione": "Versa vodka, succo di pera, succo di limone e sciroppo di zenzero nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di pera",
    "immagine": "img/pear-mule.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 227,
    "nome": "Firenze Mule",
    "alcolico": true,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Campari",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "10 ml"
      },
      {
        "nome": "Ginger Beer",
        "quantita": "75 ml"
      }
    ],
    "preparazione": "Versa gin, Campari, succo di arancia e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con ginger Beer. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Scorza di arancia",
    "immagine": "img/firenze-mule.jpg",
    "tag": [
      "Speziato",
      "Agrumato"
    ]
  },
  {
    "id": 228,
    "nome": "Cucumber Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di cetriolo",
        "quantita": "35 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di cetriolo, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Cetriolo",
    "immagine": "img/cucumber-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 229,
    "nome": "Lavender Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di lavanda",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di limone e sciroppo di lavanda. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Lavanda alimentare",
    "immagine": "img/lavender-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 230,
    "nome": "Rosemary Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di rosmarino",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "80 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, succo di limone e sciroppo di rosmarino. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Rosmarino",
    "immagine": "img/rosemary-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 231,
    "nome": "John Collins al bourbon",
    "alcolico": true,
    "bicchiere": "Highball",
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
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Bourbon Whiskey, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Fetta di limone",
    "immagine": "img/john-collins-al-bourbon.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 232,
    "nome": "Juan Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tequila",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker tequila, succo di lime e sciroppo di agave. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Lime",
    "immagine": "img/juan-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 233,
    "nome": "Elderflower Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "40 ml"
      },
      {
        "nome": "Sciroppo di sambuco",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Soda",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, sciroppo di sambuco e succo di limone. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Limone e menta",
    "immagine": "img/elderflower-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 234,
    "nome": "Blackberry Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "More",
        "quantita": "5"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "80 ml"
      }
    ],
    "preparazione": "Con un pestello schiaccia delicatamente la frutta sul fondo dello shaker. Riunisci nello shaker gin, more, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "More",
    "immagine": "img/blackberry-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 235,
    "nome": "Raspberry Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Sciroppo di lamponi",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Soda",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, sciroppo di lamponi e succo di limone. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Lamponi",
    "immagine": "img/raspberry-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 236,
    "nome": "Peach Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "40 ml"
      },
      {
        "nome": "Purea di pesca bianca",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, purea di pesca bianca, succo di limone e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Fetta di pesca",
    "immagine": "img/peach-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 237,
    "nome": "Basil Collins",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Foglie di basilico",
        "quantita": "8"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, foglie di basilico, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Basilico",
    "immagine": "img/basil-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 238,
    "nome": "Coffee Negroni",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Campari",
        "quantita": "25 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "25 ml"
      },
      {
        "nome": "Caffè estratto a freddo",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Versa gin, Campari, vermouth rosso e caffè estratto a freddo nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di arancia",
    "immagine": "img/coffee-negroni.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 239,
    "nome": "Chocolate Negroni",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Campari",
        "quantita": "25 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "25 ml"
      },
      {
        "nome": "Crème de Cacao",
        "quantita": "10 ml"
      },
      {
        "nome": "Bitter al cioccolato",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa gin, Campari, vermouth rosso, Crème de Cacao e Bitter al cioccolato nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di arancia",
    "immagine": "img/chocolate-negroni.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 240,
    "nome": "Negroni al pompelmo bianco",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth bianco",
        "quantita": "25 ml"
      },
      {
        "nome": "Suze",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Versa gin, vermouth bianco, Suze e succo di pompelmo nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di pompelmo",
    "immagine": "img/negroni-al-pompelmo-bianco.jpg",
    "tag": [
      "Aperitivo",
      "Gin"
    ]
  },
  {
    "id": 241,
    "nome": "Kingston Negroni",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Rum scuro",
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
    "preparazione": "Versa rum scuro, Campari e vermouth rosso nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di arancia",
    "immagine": "img/kingston-negroni.jpg",
    "tag": [
      "Aperitivo",
      "Amaro"
    ]
  },
  {
    "id": 242,
    "nome": "Contessa",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "30 ml"
      },
      {
        "nome": "Aperol",
        "quantita": "30 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa gin, Aperol e vermouth secco nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di limone",
    "immagine": "img/contessa.jpg",
    "tag": [
      "Aperitivo",
      "Gin"
    ]
  },
  {
    "id": 243,
    "nome": "Enzoni",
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
        "nome": "Acini di uva bianca",
        "quantita": "5"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Con un pestello schiaccia delicatamente la frutta sul fondo dello shaker. Riunisci nello shaker gin, Campari, acini di uva bianca, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Uva bianca",
    "immagine": "img/enzoni.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 244,
    "nome": "Jasmine",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Gin",
        "quantita": "45 ml"
      },
      {
        "nome": "Triple Sec",
        "quantita": "10 ml"
      },
      {
        "nome": "Campari",
        "quantita": "10 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "20 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker gin, Triple Sec, Campari e succo di limone. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/jasmine.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 245,
    "nome": "Bitter Giuseppe",
    "alcolico": true,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Cynar",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "7,5 ml"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "3 spruzzi"
      }
    ],
    "preparazione": "Versa Cynar, vermouth rosso, succo di limone e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino sopra un cubo di ghiaccio grande.",
    "garnish": "Scorza di limone",
    "immagine": "img/bitter-giuseppe.jpg",
    "tag": [
      "Aperitivo",
      "Agrumato"
    ]
  },
  {
    "id": 246,
    "nome": "Division Bell",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Mezcal",
        "quantita": "30 ml"
      },
      {
        "nome": "Aperol",
        "quantita": "22,5 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "22,5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker mezcal, Aperol, Maraschino e succo di lime. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di pompelmo",
    "immagine": "img/division-bell.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 247,
    "nome": "Final Ward",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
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
        "nome": "Succo di limone",
        "quantita": "22,5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Rye Whiskey, Green Chartreuse, Maraschino e succo di limone. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino nel bicchiere ben freddo.",
    "garnish": "Scorza di limone",
    "immagine": "img/final-ward.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
    ]
  },
  {
    "id": 248,
    "nome": "Greenpoint",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "60 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "15 ml"
      },
      {
        "nome": "Chartreuse gialla",
        "quantita": "15 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "1 spruzzo"
      }
    ],
    "preparazione": "Versa Rye Whiskey, vermouth rosso, Chartreuse gialla, Angostura Bitters e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/greenpoint.jpg",
    "tag": [
      "Aromatico",
      "Rye Whiskey"
    ]
  },
  {
    "id": 249,
    "nome": "Red Hook",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Rye Whiskey",
        "quantita": "60 ml"
      },
      {
        "nome": "Punt e Mes",
        "quantita": "15 ml"
      },
      {
        "nome": "Maraschino",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Versa Rye Whiskey, Punt e Mes e Maraschino nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/red-hook.jpg",
    "tag": [
      "Aromatico",
      "Rye Whiskey"
    ]
  },
  {
    "id": 250,
    "nome": "Bamboo",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Sherry secco",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth secco",
        "quantita": "45 ml"
      },
      {
        "nome": "Angostura Bitters",
        "quantita": "1 spruzzo"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa Sherry secco, vermouth secco, Angostura Bitters e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di limone",
    "immagine": "img/bamboo.jpg",
    "tag": [
      "Aperitivo",
      "Secco"
    ]
  },
  {
    "id": 251,
    "nome": "Adonis",
    "alcolico": true,
    "bicchiere": "Coppa cocktail",
    "ingredienti": [
      {
        "nome": "Sherry secco",
        "quantita": "45 ml"
      },
      {
        "nome": "Vermouth rosso",
        "quantita": "45 ml"
      },
      {
        "nome": "Orange Bitters",
        "quantita": "2 spruzzi"
      }
    ],
    "preparazione": "Versa Sherry secco, vermouth rosso e Orange Bitters nel bicchiere da miscelazione pieno di ghiaccio. Mescola con il cucchiaio da bar per 20 secondi. Filtra con un colino nel bicchiere freddo senza aggiungere ghiaccio.",
    "garnish": "Scorza di arancia",
    "immagine": "img/adonis.jpg",
    "tag": [
      "Aromatico",
      "Sherry secco"
    ]
  },
  {
    "id": 252,
    "nome": "Sherry Cobbler",
    "alcolico": true,
    "bicchiere": "Hurricane",
    "ingredienti": [
      {
        "nome": "Sherry secco",
        "quantita": "75 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker Sherry secco, succo di arancia e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio tritato.",
    "garnish": "Arancia e frutti di bosco",
    "immagine": "img/sherry-cobbler.jpg",
    "tag": [
      "Tropicale",
      "Sherry secco"
    ]
  },
  {
    "id": 253,
    "nome": "Rebujito",
    "alcolico": true,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Sherry secco",
        "quantita": "60 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "5"
      },
      {
        "nome": "Limonata frizzante",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versa Sherry secco e foglie di menta nel bicchiere. Aggiungi cubetti di ghiaccio e completa con limonata frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Menta",
    "immagine": "img/rebujito.jpg",
    "tag": [
      "Long drink",
      "Menta"
    ]
  },
  {
    "id": 254,
    "nome": "Virgin Mary",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di pomodoro",
        "quantita": "130 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Salsa Worcestershire",
        "quantita": "3 ml"
      },
      {
        "nome": "Tabasco",
        "quantita": "2 gocce"
      },
      {
        "nome": "Sale al sedano",
        "quantita": "1 pizzico"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa succo di pomodoro, succo di limone, Salsa Worcestershire, Tabasco e sale al sedano. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Sedano",
    "immagine": "img/virgin-mary.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 255,
    "nome": "Arnold Palmer",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tè nero freddo",
        "quantita": "90 ml"
      },
      {
        "nome": "Limonata frizzante",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa tè nero freddo e limonata frizzante. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Fetta di limone",
    "immagine": "img/arnold-palmer.jpg",
    "tag": [
      "Long drink",
      "Tè nero freddo"
    ]
  },
  {
    "id": 256,
    "nome": "Roy Rogers",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Granatina",
        "quantita": "15 ml"
      },
      {
        "nome": "Cola",
        "quantita": "150 ml"
      }
    ],
    "preparazione": "Versa granatina nel bicchiere. Aggiungi cubetti di ghiaccio e completa con cola. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Ciliegia",
    "immagine": "img/roy-rogers.jpg",
    "tag": [
      "Long drink",
      "Granatina"
    ]
  },
  {
    "id": 257,
    "nome": "Cinderella",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di ananas",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "10 ml"
      },
      {
        "nome": "Ginger Ale",
        "quantita": "50 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker succo di ananas, succo di arancia, succo di limone e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con Ginger Ale senza agitare.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/cinderella.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 258,
    "nome": "Fruit Punch analcolico",
    "alcolico": false,
    "bicchiere": "Hurricane",
    "ingredienti": [
      {
        "nome": "Succo di ananas",
        "quantita": "75 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker succo di ananas, succo di arancia, succo di lime e granatina. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio tritato.",
    "garnish": "Ananas e arancia",
    "immagine": "img/fruit-punch-analcolico.jpg",
    "tag": [
      "Tropicale",
      "Agrumato"
    ]
  },
  {
    "id": 259,
    "nome": "Virgin Paloma",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di pompelmo",
        "quantita": "80 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda al pompelmo rosa",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Versa succo di pompelmo, succo di lime e sciroppo di agave nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda al pompelmo rosa. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Pompelmo rosa",
    "immagine": "img/virgin-paloma.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 260,
    "nome": "Virgin Mule",
    "alcolico": false,
    "bicchiere": "Mug",
    "ingredienti": [
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di mela",
        "quantita": "40 ml"
      },
      {
        "nome": "Sciroppo di zenzero",
        "quantita": "10 ml"
      },
      {
        "nome": "Ginger beer analcolica",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa succo di lime, succo di mela e sciroppo di zenzero nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger beer analcolica. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lime",
    "immagine": "img/virgin-mule.jpg",
    "tag": [
      "Speziato",
      "Agrumato"
    ]
  },
  {
    "id": 261,
    "nome": "Virgin Margarita",
    "alcolico": false,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Succo di lime",
        "quantita": "30 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "45 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di pompelmo",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Inumidisci metà del bordo con uno spicchio di lime e passalo nel sale. Riunisci nello shaker succo di lime, succo di arancia, sciroppo di agave e succo di pompelmo. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Bordo di sale",
    "immagine": "img/virgin-margarita.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 262,
    "nome": "Tonic al ginepro",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Infuso freddo di ginepro alimentare",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Acqua tonica",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa infuso freddo di ginepro alimentare e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua tonica. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Rosmarino",
    "immagine": "img/tonic-al-ginepro.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 263,
    "nome": "Virgin Bellini",
    "alcolico": false,
    "bicchiere": "Flûte",
    "ingredienti": [
      {
        "nome": "Purea di pesca bianca",
        "quantita": "50 ml"
      },
      {
        "nome": "Succo di uva frizzante analcolico",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Raffredda la flûte e gli ingredienti. Versa purea di pesca bianca sul fondo. Inclina il bicchiere e aggiungi succo di uva frizzante analcolico in due riprese.",
    "garnish": "Fetta di pesca",
    "immagine": "img/virgin-bellini.jpg",
    "tag": [
      "Frizzante",
      "Purea di pesca bianca"
    ]
  },
  {
    "id": 264,
    "nome": "Spritz analcolico",
    "alcolico": false,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Bitter analcolico",
        "quantita": "70 ml"
      },
      {
        "nome": "Succo di uva frizzante analcolico",
        "quantita": "75 ml"
      },
      {
        "nome": "Soda",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa Bitter analcolico e succo di uva frizzante analcolico nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di arancia",
    "immagine": "img/spritz-analcolico.jpg",
    "tag": [
      "Aperitivo",
      "Bitter analcolico"
    ]
  },
  {
    "id": 265,
    "nome": "Virgin Hugo",
    "alcolico": false,
    "bicchiere": "Calice da vino",
    "ingredienti": [
      {
        "nome": "Sciroppo di sambuco",
        "quantita": "25 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "8"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Acqua frizzante",
        "quantita": "130 ml"
      }
    ],
    "preparazione": "Versa sciroppo di sambuco, foglie di menta e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Menta e lime",
    "immagine": "img/virgin-hugo.jpg",
    "tag": [
      "Aperitivo",
      "Menta"
    ]
  },
  {
    "id": 266,
    "nome": "Virgin Sunrise",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di arancia",
        "quantita": "150 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "10 ml"
      },
      {
        "nome": "Granatina",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riempi il bicchiere con cubetti di ghiaccio. Versa succo di arancia e succo di limone. Fai scivolare granatina sul dorso del cucchiaio e servi senza mescolare.",
    "garnish": "Ciliegia",
    "immagine": "img/virgin-sunrise.jpg",
    "tag": [
      "A strati",
      "Agrumato"
    ]
  },
  {
    "id": 267,
    "nome": "Safe Sex on the Beach",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Purea di pesca bianca",
        "quantita": "40 ml"
      },
      {
        "nome": "Succo di mirtillo rosso",
        "quantita": "65 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di ananas",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa purea di pesca bianca, succo di mirtillo rosso, succo di arancia e succo di ananas. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Fetta di arancia",
    "immagine": "img/safe-sex-on-the-beach.jpg",
    "tag": [
      "Long drink",
      "Purea di pesca bianca"
    ]
  },
  {
    "id": 268,
    "nome": "Virgin Strawberry Daiquiri",
    "alcolico": false,
    "bicchiere": "Bicchiere alto",
    "ingredienti": [
      {
        "nome": "Purea di fragola",
        "quantita": "100 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di mela",
        "quantita": "30 ml"
      }
    ],
    "preparazione": "Versa nel frullatore purea di fragola, succo di lime, sciroppo di zucchero e succo di mela. Aggiungi 90 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Fragola",
    "immagine": "img/virgin-strawberry-daiquiri.jpg",
    "tag": [
      "Frozen",
      "Agrumato"
    ]
  },
  {
    "id": 269,
    "nome": "Virgin Blue Lagoon",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Sciroppo di curaçao blu analcolico",
        "quantita": "20 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Limonata frizzante",
        "quantita": "130 ml"
      }
    ],
    "preparazione": "Versa sciroppo di curaçao blu analcolico e succo di limone nel bicchiere. Aggiungi cubetti di ghiaccio e completa con limonata frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di limone",
    "immagine": "img/virgin-blue-lagoon.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 270,
    "nome": "Limonata alla menta",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di limone",
        "quantita": "40 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "8"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "20 ml"
      },
      {
        "nome": "Acqua frizzante",
        "quantita": "130 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa succo di limone, foglie di menta e sciroppo di zucchero nel bicchiere. Aggiungi ghiaccio tritato e completa con acqua frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Menta",
    "immagine": "img/limonata-alla-menta.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 271,
    "nome": "Pink Lemonade",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di limone",
        "quantita": "35 ml"
      },
      {
        "nome": "Sciroppo di lamponi",
        "quantita": "25 ml"
      },
      {
        "nome": "Acqua frizzante",
        "quantita": "140 ml"
      }
    ],
    "preparazione": "Versa succo di limone e sciroppo di lamponi nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lamponi e limone",
    "immagine": "img/pink-lemonade.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 272,
    "nome": "Fragola e basilico",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Purea di fragola",
        "quantita": "55 ml"
      },
      {
        "nome": "Foglie di basilico",
        "quantita": "5"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker purea di fragola, foglie di basilico, succo di lime e sciroppo di agave. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Basilico",
    "immagine": "img/fragola-e-basilico.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 273,
    "nome": "Limonata al cetriolo",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di cetriolo",
        "quantita": "50 ml"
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
        "nome": "Acqua frizzante",
        "quantita": "100 ml"
      }
    ],
    "preparazione": "Versa succo di cetriolo, succo di limone e sciroppo di zucchero nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Cetriolo",
    "immagine": "img/limonata-al-cetriolo.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 274,
    "nome": "Limonata allo zenzero",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di limone",
        "quantita": "35 ml"
      },
      {
        "nome": "Sciroppo di zenzero",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "10 ml"
      },
      {
        "nome": "Acqua frizzante",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versa succo di limone, sciroppo di zenzero e sciroppo di miele nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Zenzero fresco",
    "immagine": "img/limonata-allo-zenzero.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 275,
    "nome": "Limonata alla lavanda",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di limone",
        "quantita": "30 ml"
      },
      {
        "nome": "Sciroppo di lavanda",
        "quantita": "20 ml"
      },
      {
        "nome": "Acqua frizzante",
        "quantita": "130 ml"
      }
    ],
    "preparazione": "Versa succo di limone e sciroppo di lavanda nel bicchiere. Aggiungi cubetti di ghiaccio e completa con acqua frizzante. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lavanda alimentare",
    "immagine": "img/limonata-alla-lavanda.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 276,
    "nome": "Pompelmo e rosmarino",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di pompelmo",
        "quantita": "100 ml"
      },
      {
        "nome": "Sciroppo di rosmarino",
        "quantita": "15 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Versa succo di pompelmo, sciroppo di rosmarino e succo di lime nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Rosmarino",
    "immagine": "img/pompelmo-e-rosmarino.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 277,
    "nome": "Ananas e salvia",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di ananas",
        "quantita": "90 ml"
      },
      {
        "nome": "Foglie di salvia",
        "quantita": "3"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker succo di ananas, foglie di salvia, succo di limone e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Salvia",
    "immagine": "img/ananas-e-salvia.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 278,
    "nome": "Mango e lime",
    "alcolico": false,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Purea di mango",
        "quantita": "70 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Acqua di cocco",
        "quantita": "50 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "5 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker purea di mango, succo di lime, acqua di cocco e sciroppo di agave. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Lime",
    "immagine": "img/mango-e-lime.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 279,
    "nome": "Passion Soda",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Purea di frutto della passione",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di vaniglia",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "120 ml"
      }
    ],
    "preparazione": "Versa purea di frutto della passione, succo di lime e sciroppo di vaniglia nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Frutto della passione",
    "immagine": "img/passion-soda.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 280,
    "nome": "Anguria e menta",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di anguria",
        "quantita": "110 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "5 ml"
      },
      {
        "nome": "Soda",
        "quantita": "50 ml"
      }
    ],
    "preparazione": "Premi delicatamente la menta tra le mani per liberarne il profumo. Versa succo di anguria, foglie di menta, succo di lime e sciroppo di agave nel bicchiere. Aggiungi ghiaccio tritato e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Anguria",
    "immagine": "img/anguria-e-menta.jpg",
    "tag": [
      "Fresco",
      "Menta"
    ]
  },
  {
    "id": 281,
    "nome": "More e lime",
    "alcolico": false,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "More",
        "quantita": "8"
      },
      {
        "nome": "Succo di lime",
        "quantita": "25 ml"
      },
      {
        "nome": "Succo di mela",
        "quantita": "70 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Con un pestello schiaccia delicatamente la frutta sul fondo dello shaker. Riunisci nello shaker more, succo di lime, succo di mela e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "More",
    "immagine": "img/more-e-lime.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 282,
    "nome": "Mela e zenzero",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di mela",
        "quantita": "100 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Ginger beer analcolica",
        "quantita": "75 ml"
      }
    ],
    "preparazione": "Versa succo di mela e succo di limone nel bicchiere. Aggiungi cubetti di ghiaccio e completa con Ginger beer analcolica. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Fetta di mela",
    "immagine": "img/mela-e-zenzero.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 283,
    "nome": "Pera e timo",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di pera",
        "quantita": "90 ml"
      },
      {
        "nome": "Rametti di timo",
        "quantita": "2"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "65 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker succo di pera, rametti di timo, succo di limone e sciroppo di miele. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Timo",
    "immagine": "img/pera-e-timo.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 284,
    "nome": "Melagrana e arancia",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di melagrana",
        "quantita": "80 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "80 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa succo di melagrana, succo di arancia e succo di lime. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Chicchi di melagrana",
    "immagine": "img/melagrana-e-arancia.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 285,
    "nome": "Kiwi Smash",
    "alcolico": false,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Purea di kiwi",
        "quantita": "65 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "5"
      },
      {
        "nome": "Succo di mela",
        "quantita": "40 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker purea di kiwi, succo di lime, foglie di menta, succo di mela e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Fetta di kiwi",
    "immagine": "img/kiwi-smash.jpg",
    "tag": [
      "Su ghiaccio",
      "Menta"
    ]
  },
  {
    "id": 286,
    "nome": "Tè freddo alla pesca",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tè nero freddo",
        "quantita": "125 ml"
      },
      {
        "nome": "Purea di pesca bianca",
        "quantita": "45 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa tè nero freddo, purea di pesca bianca, succo di limone e sciroppo di zucchero. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Fetta di pesca",
    "immagine": "img/te-freddo-alla-pesca.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 287,
    "nome": "Ibisco frizzante",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Infuso di ibisco freddo",
        "quantita": "100 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Sciroppo di lamponi",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Versa infuso di ibisco freddo, succo di lime e sciroppo di lamponi nel bicchiere. Aggiungi cubetti di ghiaccio e completa con soda. Mescola una volta, dal basso verso l’alto.",
    "garnish": "Lampone",
    "immagine": "img/ibisco-frizzante.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 288,
    "nome": "Matcha Lime",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tè matcha freddo",
        "quantita": "60 ml"
      },
      {
        "nome": "Succo di lime",
        "quantita": "20 ml"
      },
      {
        "nome": "Sciroppo di agave",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "90 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker tè matcha freddo, succo di lime e sciroppo di agave. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Lime",
    "immagine": "img/matcha-lime.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  },
  {
    "id": 289,
    "nome": "Iced Chai Latte",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Tè chai freddo",
        "quantita": "90 ml"
      },
      {
        "nome": "Latte",
        "quantita": "100 ml"
      },
      {
        "nome": "Sciroppo di cannella",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa tè chai freddo, latte e sciroppo di cannella. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Cannella",
    "immagine": "img/iced-chai-latte.jpg",
    "tag": [
      "Long drink",
      "Tè chai freddo"
    ]
  },
  {
    "id": 290,
    "nome": "Caffè freddo al cocco",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Latte di cocco",
        "quantita": "95 ml"
      },
      {
        "nome": "Sciroppo di vaniglia",
        "quantita": "10 ml"
      },
      {
        "nome": "Caffè estratto a freddo",
        "quantita": "60 ml"
      }
    ],
    "preparazione": "Riempi il bicchiere con cubetti di ghiaccio. Versa latte di cocco e sciroppo di vaniglia. Fai scivolare caffè estratto a freddo sul dorso del cucchiaio e servi senza mescolare.",
    "garnish": "Cocco grattugiato",
    "immagine": "img/caffe-freddo-al-cocco.jpg",
    "tag": [
      "A strati",
      "Latte di cocco"
    ]
  },
  {
    "id": 291,
    "nome": "Caffè e arancia",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di arancia",
        "quantita": "100 ml"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "5 ml"
      },
      {
        "nome": "Espresso",
        "quantita": "35 ml"
      }
    ],
    "preparazione": "Riempi il bicchiere con cubetti di ghiaccio. Versa succo di arancia e sciroppo di miele. Lascia intiepidire il caffè. Fai scivolare espresso sul dorso del cucchiaio e servi senza mescolare.",
    "garnish": "Scorza di arancia",
    "immagine": "img/caffe-e-arancia.jpg",
    "tag": [
      "A strati",
      "Caffè"
    ]
  },
  {
    "id": 292,
    "nome": "Caffè alla mandorla",
    "alcolico": false,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Espresso",
        "quantita": "45 ml"
      },
      {
        "nome": "Bevanda di mandorla",
        "quantita": "75 ml"
      },
      {
        "nome": "Orzata",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Lascia intiepidire il caffè prima di chiudere lo shaker. Riunisci nello shaker espresso, bevanda di mandorla e orzata. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Mandorle in scaglie",
    "immagine": "img/caffe-alla-mandorla.jpg",
    "tag": [
      "Su ghiaccio",
      "Caffè"
    ]
  },
  {
    "id": 293,
    "nome": "Frappè banana e cacao",
    "alcolico": false,
    "bicchiere": "Bicchiere alto",
    "ingredienti": [
      {
        "nome": "Banana matura",
        "quantita": "90 g"
      },
      {
        "nome": "Latte",
        "quantita": "100 ml"
      },
      {
        "nome": "Cacao amaro",
        "quantita": "5 g"
      },
      {
        "nome": "Sciroppo di miele",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa nel frullatore banana matura, latte, cacao amaro e sciroppo di miele. Aggiungi 50 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Cacao amaro",
    "immagine": "img/frappe-banana-e-cacao.jpg",
    "tag": [
      "Frozen",
      "Banana matura"
    ]
  },
  {
    "id": 294,
    "nome": "Frappè fragola e vaniglia",
    "alcolico": false,
    "bicchiere": "Bicchiere alto",
    "ingredienti": [
      {
        "nome": "Purea di fragola",
        "quantita": "90 ml"
      },
      {
        "nome": "Latte",
        "quantita": "90 ml"
      },
      {
        "nome": "Sciroppo di vaniglia",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Versa nel frullatore purea di fragola, latte e sciroppo di vaniglia. Aggiungi 50 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Fragola",
    "immagine": "img/frappe-fragola-e-vaniglia.jpg",
    "tag": [
      "Frozen",
      "Purea di fragola"
    ]
  },
  {
    "id": 295,
    "nome": "Ananas cocco e menta",
    "alcolico": false,
    "bicchiere": "Bicchiere alto",
    "ingredienti": [
      {
        "nome": "Succo di ananas",
        "quantita": "90 ml"
      },
      {
        "nome": "Crema di cocco",
        "quantita": "25 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Succo di lime",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Versa nel frullatore succo di ananas, crema di cocco, foglie di menta e succo di lime. Aggiungi 50 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Ananas e menta",
    "immagine": "img/ananas-cocco-e-menta.jpg",
    "tag": [
      "Frozen",
      "Menta"
    ]
  },
  {
    "id": 296,
    "nome": "Mango Lassi",
    "alcolico": false,
    "bicchiere": "Bicchiere alto",
    "ingredienti": [
      {
        "nome": "Purea di mango",
        "quantita": "90 ml"
      },
      {
        "nome": "Yogurt bianco",
        "quantita": "90 g"
      },
      {
        "nome": "Latte",
        "quantita": "40 ml"
      },
      {
        "nome": "Cardamomo macinato",
        "quantita": "1 pizzico"
      }
    ],
    "preparazione": "Versa nel frullatore purea di mango, yogurt bianco, latte e cardamomo macinato. Aggiungi 50 g di ghiaccio tritato e frulla a impulsi fino a ottenere una crema uniforme. Versa subito nel bicchiere freddo.",
    "garnish": "Cardamomo",
    "immagine": "img/mango-lassi.jpg",
    "tag": [
      "Frozen",
      "Purea di mango"
    ]
  },
  {
    "id": 297,
    "nome": "Carota arancia e zenzero",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di carota",
        "quantita": "80 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "80 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "10 ml"
      },
      {
        "nome": "Sciroppo di zenzero",
        "quantita": "10 ml"
      }
    ],
    "preparazione": "Metti nel bicchiere cubetti di ghiaccio fino a due terzi. Versa succo di carota, succo di arancia, succo di limone e sciroppo di zenzero. Mescola dal fondo per distribuire gli ingredienti.",
    "garnish": "Arancia",
    "immagine": "img/carota-arancia-e-zenzero.jpg",
    "tag": [
      "Long drink",
      "Agrumato"
    ]
  },
  {
    "id": 298,
    "nome": "Barbabietola e mela",
    "alcolico": false,
    "bicchiere": "Old Fashioned",
    "ingredienti": [
      {
        "nome": "Succo di barbabietola",
        "quantita": "55 ml"
      },
      {
        "nome": "Succo di mela",
        "quantita": "90 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker succo di barbabietola, succo di mela e succo di limone. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco.",
    "garnish": "Fetta di mela",
    "immagine": "img/barbabietola-e-mela.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
    ]
  },
  {
    "id": 299,
    "nome": "Uva e menta",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di uva bianca",
        "quantita": "80 ml"
      },
      {
        "nome": "Foglie di menta",
        "quantita": "6"
      },
      {
        "nome": "Succo di lime",
        "quantita": "15 ml"
      },
      {
        "nome": "Soda",
        "quantita": "75 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker succo di uva bianca, foglie di menta e succo di lime. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Uva bianca",
    "immagine": "img/uva-e-menta.jpg",
    "tag": [
      "Frizzante",
      "Menta"
    ]
  },
  {
    "id": 300,
    "nome": "Mirtillo e limone",
    "alcolico": false,
    "bicchiere": "Highball",
    "ingredienti": [
      {
        "nome": "Succo di mirtillo",
        "quantita": "80 ml"
      },
      {
        "nome": "Succo di limone",
        "quantita": "25 ml"
      },
      {
        "nome": "Sciroppo di zucchero",
        "quantita": "10 ml"
      },
      {
        "nome": "Soda",
        "quantita": "70 ml"
      }
    ],
    "preparazione": "Riunisci nello shaker succo di mirtillo, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio e agita per 10 secondi. Filtra con un colino su ghiaccio fresco. Completa lentamente con soda senza agitare.",
    "garnish": "Mirtilli",
    "immagine": "img/mirtillo-e-limone.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  }
];
