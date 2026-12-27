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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa il Campari e il vermouth rosso sul ghiaccio. Mescola per qualche secondo per raffreddare la base. Versa lentamente la soda ben fredda lungo la parete del bicchiere. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, apricot brandy e calvados nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker.",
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
    "preparazione": "Riempi un calice da vino con cubetti di ghiaccio. Inclina appena il calice e versa il Prosecco freddo. Versa l’Aperol a filo al centro del calice. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka, apple schnapps e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una fetta di mela sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, maraschino, crème de Violette e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Scola una ciliegia al maraschino e adagiala delicatamente nel drink.",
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
    "preparazione": "Appoggia uno shot glass da almeno 60 ml su un piano stabile e versa il liquore al caffè. Tieni un cucchiaio da bar capovolto appena sopra il liquore, con la punta contro il vetro. Fai scorrere lentamente la crema di whisky sul dorso del cucchiaio finché forma una fascia chiara. Alza il cucchiaio appena sopra la crema e ripeti con il Grand Marnier. Servi senza mescolare, con i tre strati ben distinti.",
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
    "preparazione": "Riempi un bicchiere Hurricane con ghiaccio tritato. Con il misurino versa nello shaker rum bianco, rum al cocco e rum scuro. Unisci succo di arancia, succo di ananas e granatina. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa purea di pesca bianca sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di Prosecco. Solleva la purea dal fondo con il cucchiaio da bar per sciogliere i grumi. Raddrizza la flûte, versa il resto e servi senza ghiaccio.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, cognac, triple sec e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e liquore al caffè sul ghiaccio. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Adagia una ciliegia sul ghiaccio.",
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
        "nome": "Cherry Brandy",
        "quantita": "25 ml"
      },
      {
        "nome": "Succo di arancia",
        "quantita": "25 ml"
      }
    ],
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa Scotch Whisky, vermouth rosso, Cherry Brandy e succo di arancia nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Sciogli il sale al sedano nel succo di limone sul fondo dello shaker. Aggiungi pepe nero, Tabasco e salsa Worcestershire, poi unisci vodka e succo di pomodoro. Metti alcuni cubetti nello shaker e mescola lentamente con il cucchiaio da bar per 10 secondi per evitare la schiuma. Riempi un highball con ghiaccio fresco e versaci il drink attraverso un colino. Aggiungi un gambo di sedano a lato del ghiaccio.",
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
    "preparazione": "Riempi un bicchiere Hurricane con ghiaccio tritato. Dosa rum bianco, Blue Curaçao, succo di ananas e crema di cocco nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e Blue Curaçao sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa limonata a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Riempi il bicchiere basso di ghiaccio tritato, lasciando libero un dito dal bordo. Versa nello shaker gin, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Versa la crème de mûre a filo sopra il ghiaccio e lasciala scendere tra i cristalli. Adagia una mora in superficie.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa cognac, crème de cacao e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Passa la noce moscata su una grattugia fine direttamente sopra il drink.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, vermouth secco, vermouth rosso e succo di arancia nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, vermouth secco, maraschino e Amer Picon nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Scola una ciliegia al maraschino e adagiala delicatamente nel drink.",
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
    "preparazione": "Taglia il mezzo lime a spicchi e togli la parte bianca centrale. Metti gli spicchi nel bicchiere basso e distribuisci lo zucchero sulla polpa. Premi la polpa con il pestello finché il succo bagna lo zucchero, senza macinare la scorza. Unisci cachaça e mescola per sciogliere i granelli. Riempi con ghiaccio tritato e solleva gli spicchi dal fondo con il cucchiaio da bar. Completa con uno spicchio di lime sul bordo.",
    "garnish": "Spicchio di lime",
    "note": [
      "Per una versione più lunga puoi aggiungere uno spruzzo di soda."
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
    "preparazione": "Taglia il mezzo lime a spicchi e togli la parte bianca centrale. Metti gli spicchi nel bicchiere basso e distribuisci lo zucchero sulla polpa. Premi la polpa con il pestello finché il succo bagna lo zucchero, senza macinare la scorza. Unisci vodka e mescola per sciogliere i granelli. Riempi con ghiaccio tritato e solleva gli spicchi dal fondo con il cucchiaio da bar. Completa con uno spicchio di lime sul bordo.",
    "garnish": "Spicchio di lime",
    "varianti": [
      "Fragola",
      "Maracuya",
      "Frutti Rossi",
      "Kiwi",
      "Mango"
    ],
    "note": [
      "Per una variante alla frutta puoi aggiungere una purea prima del ghiaccio."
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, succo di limone, sciroppo di lamponi e albume pastorizzato nello shaker. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per montare l’albume. Apri lo shaker, aggiungi cubetti di ghiaccio e agita di nuovo per 15 secondi per raffreddare la schiuma. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Appoggia con delicatezza un lampone sulla schiuma.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka al limone, triple sec, succo di mirtillo rosso e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa rum bianco e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa cola a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con uno spicchio di lime sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Misura il succo di lime appena spremuto con un misurino da bar. Mescola il succo con lo sciroppo di zucchero nello shaker, poi aggiungi il rum bianco. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una fetta di lime sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa il succo di lime sul ghiaccio. Aggiungi la ginger beer fredda lasciando spazio per il rum. Appoggia il dorso del cucchiaio appena sopra la superficie e versaci il rum scuro a filo per creare lo strato superiore. Completa con uno spicchio di lime e un ciuffo di menta sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Bagna metà del bordo con uno spicchio di lime e appoggia solo il lato esterno su un piattino di sale. Dosa tequila, triple sec e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 12 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa tequila, succo di lime e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con uno spicchio di lime sul bordo.",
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
    "preparazione": "Versa il succo di lime in un highball e scioglici il sale con un cucchiaio da bar. Aggiungi la tequila e mescola brevemente. Riempi il bicchiere di cubetti di ghiaccio. Versa lentamente la soda al pompelmo rosa ben fredda lungo la parete del bicchiere. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con uno spicchio di lime sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tequila e succo di arancia sul ghiaccio. Mescola la base per qualche secondo finché il colore è uniforme. Versa la granatina a filo lungo la parete interna e aspetta che scenda sul fondo. Lascia che si formino due strati distinti senza mescolare. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tequila e crème de cassis sul ghiaccio. Aggiungi succo di lime. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con uno spicchio di lime sul bordo.",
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
    "preparazione": "Metti cubetti grandi in un bicchiere basso. Misura 30 ml di gin con il misurino da bar e versali sul ghiaccio. Unisci la stessa quantità di vermouth rosso e di Campari. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Metti cubetti grandi nel bicchiere basso. Versa Campari e vermouth rosso sul ghiaccio. Mescola per 10 secondi per raffreddare la base. Inclina il bicchiere e versa il Prosecco ben freddo. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa bourbon whiskey, Campari e vermouth rosso nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, vermouth rosso e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Scola una ciliegia al maraschino e adagiala delicatamente nel drink.",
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
    "preparazione": "Metti la zolletta di zucchero sul fondo del bicchiere basso. Bagnala con Angostura e qualche goccia d’acqua. Schiacciala con il dorso del cucchiaio da bar e mescola finché non senti più i granelli. Versa il bourbon e aggiungi un cubo di ghiaccio grande. Mescola per circa 20 secondi per raffreddare il bourbon e diluirlo leggermente. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Raffredda la coppa Martini in frigorifero mentre misuri gli ingredienti. Versa nel bicchiere da miscelazione 10 ml di vermouth secco e 60 ml di gin. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo il vetro per circa 20 secondi, senza sollevare i cubetti. Filtra con un colino nella coppa fredda, trattenendo tutto il ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, vodka e Lillet Blanc nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, succo di lime e lime Cordial nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una fetta di lime sul bordo.",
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
    "preparazione": "Raffredda un highball in frigorifero mentre prepari la base. Dosa gin, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere freddo senza ghiaccio, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Metti la flûte in frigorifero per qualche minuto. Dosa gin, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella flûte fredda, lasciando spazio per le bollicine. Completa a filo con Champagne lungo la parete per conservare le bollicine. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Metti foglie di menta nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa gin, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra la coppa e versa attraverso il colino dello shaker per trattenere i frammenti. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, Green Chartreuse, maraschino e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, triple sec e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, apricot brandy e succo di arancia nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, vermouth rosso e Fernet-Branca nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, vermouth rosso, maraschino e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa cognac, triple sec e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa cognac e White Crème de Menthe nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa cognac e amaretto sul ghiaccio. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa Scotch Whisky e amaretto sul ghiaccio. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e amaretto sul ghiaccio. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito.",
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
      },
      {
        "nome": "Albume pastorizzato",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Prepara un bicchiere basso con cubetti di ghiaccio fresco. Versa nello shaker bourbon, succo di limone, sciroppo di zucchero e albume pastorizzato. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per ottenere una schiuma uniforme. Aggiungi i cubetti nello shaker e agita per altri 10 secondi per raffreddare il cocktail. Filtra con un colino sul ghiaccio nel bicchiere. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Sciogli lo zucchero con l’acqua nella julep cup. Aggiungi le foglie di menta e premile appena con il dorso del cucchiaio, lasciandole intere. Versa il bourbon e riempi la coppa per metà con ghiaccio tritato. Mescola dal fondo finché la parete esterna si appanna. Completa con altro ghiaccio tritato formando una piccola cupola. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa Scotch Whisky e Drambuie sul ghiaccio. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa Scotch Whisky, succo di limone e sciroppo di miele e zenzero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Versa Islay Whisky sul dorso di un cucchiaino appena sopra il drink per creare uno strato in superficie. Guarnisci con zenzero candito poco prima di servire.",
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
    "preparazione": "Mescola lo zucchero con il succo di lime sul fondo di un bicchiere alto finché i granelli si sciolgono. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Versa il rum bianco e mescola per distribuire il profumo della menta. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore rum bianco, crema di cocco e succo di ananas e frulla brevemente per amalgamare la base. Aggiungi una manciata di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa rum scuro, rum bianco, Orange Curaçao, orzata e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Aggiungi un ciuffo di menta e uno spicchio di lime.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa vodka e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di lime sul bordo.",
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
    "preparazione": "Prepara un espresso, misurane la quantità indicata e lascialo raffreddare. Metti la coppa in frigorifero mentre prepari la base. Versa nello shaker vodka, liquore al caffè, sciroppo di zucchero ed espresso. Aggiungi abbondante ghiaccio, chiudi e agita energicamente per 15 secondi per montare la schiuma. Filtra subito con un colino nella coppa fredda e attendi che la superficie diventi uniforme. Adagia delicatamente qualche chicco di caffè in superficie.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e liquore al caffè sopra il ghiaccio. Mescola per 10 secondi finché il colore è uniforme. Appoggia il cucchiaino capovolto appena sopra il liquido e fai colare sul dorso la panna fresca ben fredda. Servi subito per mantenere separati i due strati.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di mirtillo rosso sul ghiaccio. Aggiungi succo di pompelmo. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con uno spicchio di lime sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di arancia sul ghiaccio. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e peach schnapps sul ghiaccio. Aggiungi succo di arancia e succo di mirtillo rosso. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Passa uno spicchio di limone sul bordo e appoggialo nello zucchero, evitando di farlo cadere nella coppa. Dosa vodka al limone, triple sec e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka, triple sec e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con uno spicchio di lime sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Con il misurino versa nello shaker vodka, gin e rum bianco. Unisci tequila, triple sec, succo di limone e sciroppo di zucchero. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con cola lungo la parete per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa succo di arancia sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di Prosecco. Aspetta qualche secondo perché la base si distribuisca. Raddrizza la flûte, versa il resto e servi senza ghiaccio.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa crème de cassis sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di Champagne. Aspetta qualche secondo perché la base si distribuisca. Raddrizza la flûte, versa il resto e servi senza ghiaccio.",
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
    "preparazione": "Raffredda il calice e gli ingredienti in frigorifero. Versa crème de cassis sul fondo. Inclina il calice e aggiungi lentamente una prima parte di vino bianco. Aspetta qualche secondo perché la base si distribuisca. Raddrizza il calice, versa il resto e servi senza ghiaccio.",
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
    "preparazione": "Passa il succo di arancia appena spremuto in un colino per eliminare i semi. Riempi di ghiaccio un highball e versa il Campari. Agita il solo succo nello shaker per pochi secondi, finché forma una schiuma leggera. Versa metà del succo nel bicchiere e mescola brevemente. Aggiungi il resto, lasciando la schiuma in superficie. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Riempi il calice da vino con ghiaccio. Batti la menta fra i palmi e mettila nel calice. Aggiungi lo sciroppo di sambuco e poi il Prosecco ben freddo. Completa con la soda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Aggiungi un ciuffo di menta e uno spicchio di lime.",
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
    "preparazione": "Metti il bicchiere in frigorifero per qualche minuto. Dosa pisco, succo di limone, sciroppo di zucchero e albume pastorizzato nello shaker. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per montare l’albume. Apri lo shaker, aggiungi cubetti di ghiaccio e agita di nuovo per 15 secondi per raffreddare la schiuma. Filtra con un colino nel bicchiere freddo senza ghiaccio. Distribuisci qualche goccia di Angostura Bitters sulla schiuma.",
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
    "preparazione": "Mescola lo zucchero con il succo di lime sul fondo di un bicchiere alto finché i granelli si sciolgono. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore crema di cocco e succo di ananas e frulla brevemente per amalgamare la base. Aggiungi una manciata di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa granatina sul ghiaccio. Inclina appena il bicchiere e versa ginger ale a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Scola una ciliegia al maraschino e adagiala delicatamente nel drink.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa gin sul ghiaccio. Inclina appena il bicchiere e versa acqua tonica a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una rondella sottile di lime.",
    "garnish": "Lime",
    "immagine": "img/gin-tonic.jpg",
    "tag": [
      "Long drink",
      "Gin"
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa gin e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa soda a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Metti foglie di basilico nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa gin, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Appoggia una foglia di basilico fresco sulla superficie.",
    "garnish": "Basilico",
    "immagine": "img/gin-basil-smash.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Stempera lo sciroppo di miele con il succo di limone nello shaker. Aggiungi il gin. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
    "garnish": "Scorza di limone",
    "immagine": "img/bee-s-knees.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa gin e succo di lime sul ghiaccio. Aggiungi sciroppo di lamponi. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa ginger ale a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con lamponi poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Fai ruotare l’assenzio nella coppa fredda e scolane l’eccesso. Dosa gin, triple sec, Lillet Blanc e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
    "garnish": "Scorza di arancia",
    "immagine": "img/corpse-reviver-no-2.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa bourbon whiskey, Aperol, amaro Nonino e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa mezcal, Aperol, Chartreuse gialla e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una rondella sottile di lime.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, vermouth rosso, Green Chartreuse e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Adagia una ciliegia sul ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/bijou.jpg",
    "tag": [
      "Aromatico",
      "Gin"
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, succo di limone, sciroppo di zucchero e albume pastorizzato nello shaker. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per montare l’albume. Apri lo shaker, aggiungi cubetti di ghiaccio e agita di nuovo per 15 secondi per raffreddare la schiuma. Filtra con un colino nel bicchiere con il ghiaccio fresco. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Raffredda un highball in frigorifero e tieni da parte la soda. Versa nello shaker gin, succo di lime, succo di limone e sciroppo di zucchero. Unisci panna, albume pastorizzato e acqua di fiori di arancio alimentare. Aggiungi ghiaccio, chiudi lo shaker e agita per circa due minuti. Filtra con un colino sopra un colino fine, raccogliendo il drink in un recipiente pulito. Elimina il ghiaccio e rimetti il liquido nello shaker. Agita per un altro minuto senza ghiaccio per ottenere una schiuma compatta. Versa nel bicchiere freddo e aggiungi lentamente la soda in due riprese, lasciando salire la schiuma. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
    "garnish": "Scorza di arancia",
    "immagine": "img/ramos-gin-fizz.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa gin, Lillet Blanc e Suze nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
    "garnish": "Scorza di limone",
    "immagine": "img/white-negroni.jpg",
    "tag": [
      "Aperitivo",
      "Gin"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, vermouth secco e Campari nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Ruota il bicchiere di servizio con l’assenzio per bagnare le pareti e scola l’eccesso. Dosa gin, vermouth secco, maraschino e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Adagia una ciliegia sul ghiaccio.",
    "garnish": "Ciliegia",
    "immagine": "img/tuxedo.jpg",
    "tag": [
      "Aromatico",
      "Gin"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, Chartreuse gialla e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, succo di limone, orzata e Angostura Bitters nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka sul ghiaccio. Inclina appena il bicchiere e versa acqua tonica a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka e vermouth secco nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Infila un’oliva verde sgocciolata su uno stecchino e appoggialo sul bordo.",
    "garnish": "Oliva verde",
    "immagine": "img/vodka-martini.jpg",
    "tag": [
      "Aromatico",
      "Vodka"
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa vodka, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Completa con una fetta di limone sul bordo.",
    "garnish": "Fetta di limone",
    "immagine": "img/vodka-collins.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di arancia sul ghiaccio. Mescola la base per qualche secondo finché il colore è uniforme. Fai scivolare Galliano sul dorso del cucchiaio appena sopra il ghiaccio. Lascia che si formino due strati distinti senza mescolare. Completa con una fetta di arancia sul bordo.",
    "garnish": "Fetta di arancia",
    "immagine": "img/harvey-wallbanger.jpg",
    "tag": [
      "A strati",
      "Vodka"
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di mirtillo rosso sul ghiaccio. Aggiungi succo di ananas. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di mirtillo rosso sul ghiaccio. Aggiungi succo di arancia. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di mirtillo rosso sul ghiaccio. Aggiungi succo di lime. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con una rondella sottile di lime.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di pompelmo sul ghiaccio. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con una fetta di pompelmo sul bordo.",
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
    "preparazione": "Bagna metà del bordo con uno spicchio di pompelmo e appoggia solo il lato esterno su un piattino di sale. Riempi il bicchiere di cubetti di ghiaccio, senza toccare il sale. Dosa gin e succo di pompelmo nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco.",
    "garnish": "Bordo di sale",
    "immagine": "img/salty-dog.jpg",
    "tag": [
      "Su ghiaccio",
      "Gin"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka, Chambord e succo di ananas nello shaker. Aggiungi abbondante ghiaccio, chiudi lo shaker e agita energicamente per 15 secondi per formare una schiuma fine. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Appoggia con delicatezza un lampone sulla schiuma.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka alla vaniglia, Passoã, purea di frutto della passione, succo di lime e sciroppo di vaniglia nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Adagia sulla superficie mezzo frutto della passione con la polpa rivolta verso l’alto.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Passa la salamoia in un colino fine per trattenere eventuali residui. Dosa gin, vermouth secco e salamoia di olive nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Scola le olive verdi e servile su uno stecchino.",
    "garnish": "Olive verdi",
    "immagine": "img/dirty-martini.jpg",
    "tag": [
      "Aromatico",
      "Gin"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka, succo di lime e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra la coppa e versa attraverso il colino dello shaker per trattenere i frammenti. Completa con una rondella sottile di lime.",
    "garnish": "Lime",
    "immagine": "img/vodka-gimlet.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka, crème de cacao e crema di whisky nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Distribuisci in superficie poche scaglie di cioccolato.",
    "garnish": "Scaglie di cioccolato",
    "immagine": "img/chocolate-martini.jpg",
    "tag": [
      "In coppa",
      "Vodka"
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa vodka, liquore al caffè, crema di whisky e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Distribuisci in superficie poche scaglie di cioccolato.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka, Blue Curaçao e vermouth secco nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, succo di pompelmo, succo di lime e maraschino nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una rondella sottile di lime.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, succo di ananas, succo di lime, apricot brandy e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra la coppa e versa attraverso il colino dello shaker per trattenere i frammenti. Completa con uno spicchio di ananas sul bordo.",
    "garnish": "Spicchio di ananas",
    "immagine": "img/hotel-nacional.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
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
    "preparazione": "Riempi un bicchiere Hurricane con ghiaccio tritato. Con il misurino versa nello shaker rum bianco, rum scuro e purea di frutto della passione. Unisci succo di arancia, succo di lime e granatina. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Guarnisci con arancia e ciliegia poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa rum scuro, succo di lime, sciroppo di canna, Angostura Bitters e acqua nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Riempi un bicchiere Hurricane con ghiaccio tritato. Dosa rum scuro, succo di ananas, succo di arancia e crema di cocco nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Passa la noce moscata su una grattugia fine direttamente sopra il drink.",
    "garnish": "Noce moscata",
    "immagine": "img/painkiller.jpg",
    "tag": [
      "Tropicale",
      "Rum scuro"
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa rum scuro, Campari, succo di ananas, succo di lime e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Riempi un bicchiere Hurricane con ghiaccio tritato. Con il misurino versa nello shaker rum scuro, rum bianco e liquore alla banana. Unisci crème de mûre, succo di ananas, succo di lime e granatina. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con una fetta di banana sul bordo.",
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
    "preparazione": "Riempi la tiki mug con ghiaccio tritato. Con il misurino versa nello shaker rum bianco, rum scuro e succo di pompelmo. Unisci succo di lime, sciroppo di cannella, falernum, granatina e Angostura Bitters. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella tiki mug, trattenendo i cubetti nello shaker. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
    "garnish": "Menta",
    "immagine": "img/zombie-barpilot.jpg",
    "tag": [
      "Tropicale",
      "Agrumato"
    ],
    "note": [
      "Scegli un rum scuro aromatico e pompelmo fresco."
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa rum scuro, falernum, succo di lime e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Completa con una rondella sottile di lime.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, vermouth bianco, Orange Curaçao e granatina nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, succo di ananas, maraschino e granatina nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Metti la flûte in frigorifero per qualche minuto. Metti foglie di menta nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa rum invecchiato, succo di lime, sciroppo di zucchero e Angostura Bitters nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa a filo con Champagne lungo la parete per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
    "garnish": "Menta",
    "immagine": "img/old-cuban.jpg",
    "tag": [
      "Frizzante",
      "Menta"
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
    "preparazione": "Metti la menta in un bicchiere alto con il succo di lime e lo sciroppo di canna. Premi delicatamente le foglie col cucchiaio da bar per liberarne il profumo. Aggiungi il rum invecchiato e riempi il bicchiere a metà con ghiaccio tritato. Fai ruotare il manico del cucchiaio fra i palmi finché il vetro si appanna. Aggiungi altro ghiaccio tritato e distribuisci l’Angostura sulla superficie. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
    "garnish": "Menta",
    "immagine": "img/queen-s-park-swizzle.jpg",
    "tag": [
      "Fresco",
      "Menta"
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Mescola succo di lime, succo di pompelmo e sciroppo di miele nello shaker. Aggiungi rum bianco, rum scuro e rum invecchiato. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Guarnisci con menta e lime poco prima di servire.",
    "garnish": "Menta e lime",
    "immagine": "img/navy-grog-barpilot.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, Galliano, triple sec e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una rondella sottile di lime.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa rum invecchiato, succo di limone, sciroppo di zucchero e albume pastorizzato nello shaker. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per montare l’albume. Apri lo shaker, aggiungi cubetti di ghiaccio e agita di nuovo per 15 secondi per raffreddare la schiuma. Filtra con un colino nel bicchiere con il ghiaccio fresco. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Bagna metà del bordo con uno spicchio di lime e appoggia solo il lato esterno su un piattino di sale. Dosa mezcal, triple sec, succo di lime e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Separa le due rondelle di jalapeño e premine una sul fondo dello shaker con il pestello. Dosa tequila, succo di lime e triple sec nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Appoggia sul bordo la rondella di jalapeño tenuta da parte.",
    "garnish": "Jalapeño",
    "immagine": "img/spicy-margarita.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore tequila, purea di mango, succo di lime e triple sec e frulla brevemente per amalgamare la base. Aggiungi 90 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Completa con una rondella sottile di lime.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore tequila, purea di fragola, succo di lime e triple sec e frulla brevemente per amalgamare la base. Aggiungi 90 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con fragola poco prima di servire.",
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
    "preparazione": "Bagna metà del bordo con uno spicchio di lime e appoggia solo il lato esterno su un piattino di sale. Riempi il bicchiere di cubetti di ghiaccio, senza toccare il sale. Dosa tequila, succo di lime e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Versa Grand Marnier sul dorso di un cucchiaino appena sopra il drink per creare uno strato in superficie.",
    "garnish": "Bordo di sale",
    "immagine": "img/cadillac-margarita.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tequila e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa acqua frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa tequila e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Bagna metà del bordo con uno spicchio di lime e appoggia solo il lato esterno su un piattino di sale. Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tequila e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa cola a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa tequila, succo di ananas e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tequila e succo di arancia sul ghiaccio. Aggiungi succo di lime e succo di pompelmo. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa soda al pompelmo rosa a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di pompelmo sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa tequila, Campari, succo di pompelmo, succo di lime e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di pompelmo sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa tequila, succo di lime, granatina e Angostura Bitters nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con una fetta di lime sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa tequila, mezcal, sciroppo di agave e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa tequila, Campari, vermouth rosso, vermouth secco e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa mezcal, Campari e vermouth rosso nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa tequila, succo di limone, sciroppo di agave e albume pastorizzato nello shaker. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per montare l’albume. Apri lo shaker, aggiungi cubetti di ghiaccio e agita di nuovo per 15 secondi per raffreddare la schiuma. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con una fetta di limone sul bordo.",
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
        "nome": "Albume pastorizzato",
        "quantita": "15 ml"
      },
      {
        "nome": "Vino rosso",
        "quantita": "15 ml"
      }
    ],
    "preparazione": "Prepara un bicchiere basso con cubetti di ghiaccio fresco. Versa nello shaker bourbon, succo di limone, sciroppo di zucchero e albume pastorizzato. Tieni il vino rosso da parte. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per ottenere una schiuma uniforme. Aggiungi i cubetti nello shaker e agita per altri 10 secondi per raffreddare il cocktail. Filtra con un colino sul ghiaccio nel bicchiere. Attendi qualche secondo, poi versa il vino rosso a filo sul dorso di un cucchiaino vicino alla parete interna, così si forma uno strato sotto la schiuma. Profuma con la scorza di limone e servi senza mescolare.",
    "garnish": "Scorza di limone",
    "immagine": "img/new-york-sour.jpg",
    "tag": [
      "Su ghiaccio",
      "Agrumato"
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa bourbon whiskey, succo di limone e sciroppo di miele nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa bourbon whiskey, succo di pompelmo e sciroppo di miele nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una fetta di pompelmo sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, succo di limone, succo di arancia e granatina nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Raffredda il bicchiere basso in frigorifero. Ruota il bicchiere di servizio con l’assenzio per bagnare le pareti e scola l’eccesso. Dosa rye whiskey, sciroppo di zucchero e Peychaud’s Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
    "garnish": "Scorza di limone",
    "immagine": "img/sazerac.jpg",
    "tag": [
      "Aromatico",
      "Rye Whiskey"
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa rye whiskey, cognac, vermouth rosso, Bénédictine, Angostura Bitters e Peychaud’s Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa Scotch Whisky, vermouth rosso e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa Scotch Whisky, vermouth rosso e Bénédictine nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa Scotch Whisky, succo di arancia rossa, succo di limone e sciroppo di miele nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Guarnisci con arancia rossa poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, vermouth secco e Campari nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, Fernet-Branca, sciroppo di zucchero e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Ruota il bicchiere di servizio con l’assenzio per bagnare le pareti e scola l’eccesso. Dosa rye whiskey, vermouth rosso e Cherry Heering nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa bourbon whiskey e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa Tennessee Whiskey, triple sec, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con limonata frizzante lungo la parete per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa Scotch Whisky sul ghiaccio. Inclina appena il bicchiere e versa soda a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Riempi la tazza in vetro termoresistente con acqua calda per preriscaldarla. Lavora la panna fresca ben fredda con una frusta finché si addensa appena ma scorre ancora. Svuota la tazza e versaci il caffè caldo con lo sciroppo di canna. Aggiungi Irish Whiskey e mescola lasciando un dito di spazio. Fai scivolare la panna sul dorso del cucchiaio appena sopra il caffè senza mescolare. Passa la noce moscata su una grattugia fine direttamente sopra il drink.",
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
    "preparazione": "Riempi un calice da vino di cubetti di ghiaccio. Inclina appena il bicchiere e versa Prosecco ben freddo. Unisci Campari a filo sul ghiaccio. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Riempi un calice da vino di cubetti di ghiaccio. Inclina appena il bicchiere e versa Prosecco ben freddo. Unisci limoncello a filo sul ghiaccio. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con limone e menta poco prima di servire.",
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
    "preparazione": "Riempi un calice da vino di cubetti di ghiaccio. Inclina appena il bicchiere e versa Prosecco ben freddo. Unisci Select a filo sul ghiaccio. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Infila un’oliva verde sgocciolata su uno stecchino e appoggialo sul bordo.",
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
    "preparazione": "Riempi un calice da vino di cubetti di ghiaccio. Inclina appena il bicchiere e versa Prosecco ben freddo. Unisci Cynar a filo sul ghiaccio. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Metti la menta nel calice dopo averla battuta tra i palmi. Versa lo sciroppo di sambuco e aggiungi cubetti di ghiaccio. Inclina il calice e aggiungi lo spumante rosé freddo. Completa con la soda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con menta e lamponi poco prima di servire.",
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
    "preparazione": "Riempi un calice da vino di cubetti di ghiaccio. Inclina appena il bicchiere e versa Prosecco ben freddo. Unisci Sarti Rosa a filo sul ghiaccio. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di pompelmo sul bordo.",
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
    "preparazione": "Riempi un bicchiere alto di cubetti di ghiaccio. Inclina appena il bicchiere e versa vino bianco ben freddo. Unisci Campari a filo sul ghiaccio. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa Campari e vermouth rosso nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa Campari sul ghiaccio. Inclina appena il bicchiere e versa soda a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vermouth bianco sul ghiaccio. Inclina appena il bicchiere e versa acqua tonica a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa purea di fragola sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di Prosecco. Solleva la purea dal fondo con il cucchiaio da bar per sciogliere i grumi. Raddrizza la flûte, versa il resto e servi senza ghiaccio. Guarnisci con fragola poco prima di servire.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa succo di mandarino sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di Prosecco. Aspetta qualche secondo perché la base si distribuisca. Raddrizza la flûte, versa il resto e servi senza ghiaccio. Completa con uno spicchio di mandarino sul bordo.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa succo di melagrana sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di Prosecco. Aspetta qualche secondo perché la base si distribuisca. Raddrizza la flûte, versa il resto e servi senza ghiaccio. Guarnisci con chicchi di melagrana poco prima di servire.",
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
    "preparazione": "Metti la flûte in frigorifero per qualche minuto. Dosa vodka, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella flûte fredda, lasciando spazio per le bollicine. Completa a filo con Champagne lungo la parete per conservare le bollicine. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa sciroppo di zucchero, Angostura Bitters e cognac sul fondo e mescola per distribuire il bitter. Inclina la flûte e aggiungi lentamente una prima parte di Champagne. Aspetta che la schiuma si abbassi prima di proseguire. Raddrizza la flûte, versa il resto e servi senza ghiaccio. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa assenzio sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di Champagne. Aspetta che la miscela diventi leggermente opaca. Raddrizza la flûte, versa il resto e servi senza ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Passa uno spicchio di limone sul bordo e appoggialo nello zucchero, evitando di farlo cadere nella coppa. Con il misurino versa nello shaker cognac, maraschino e Orange Curaçao. Unisci succo di limone, sciroppo di zucchero e Angostura Bitters. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Sistema una lunga spirale di scorza di limone lungo la parete interna della coppa.",
    "garnish": "Bordo di zucchero",
    "immagine": "img/brandy-crusta.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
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
    "preparazione": "Metti la flûte in frigorifero per qualche minuto. Dosa cognac, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella flûte fredda, lasciando spazio per le bollicine. Completa a filo con Champagne lungo la parete per conservare le bollicine. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa cognac, orzata e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa cognac, Green Chartreuse, succo di limone, sciroppo di zucchero e Angostura Bitters nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa cognac, succo di limone, sciroppo di zucchero e albume pastorizzato nello shaker. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per montare l’albume. Apri lo shaker, aggiungi cubetti di ghiaccio e agita di nuovo per 15 secondi per raffreddare la schiuma. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa cognac, Orange Curaçao, succo di limone e granatina nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con arancia poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa calvados, succo di limone e granatina nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una fetta di mela sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa calvados sul ghiaccio. Inclina appena il bicchiere e versa acqua tonica a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di mela sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa pisco, succo di ananas, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa pisco e succo di lime sul ghiaccio. Aggiungi Angostura Bitters. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa ginger ale a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di lime sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa pisco, vermouth rosso e Angostura Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Disponi gli spicchi di lime sul fondo del bicchiere basso. Cospargi la polpa con lo zucchero di canna. Premi la polpa con il pestello finché il succo bagna lo zucchero, senza macinare la scorza. Unisci cachaça e purea di frutto della passione e mescola per sciogliere i granelli. Riempi con ghiaccio tritato e solleva gli spicchi dal fondo con il cucchiaio da bar. Guarnisci con frutto della passione poco prima di servire.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore cachaça, latte di cocco e latte condensato e frulla brevemente per amalgamare la base. Aggiungi 90 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con cocco grattugiato poco prima di servire.",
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
    "preparazione": "Disponi gli spicchi di lime sul fondo del bicchiere basso. Cospargi la polpa con lo zucchero di canna. Premi la polpa con il pestello finché il succo bagna lo zucchero, senza macinare la scorza. Unisci rum bianco e mescola per sciogliere i granelli. Riempi con ghiaccio tritato e solleva gli spicchi dal fondo con il cucchiaio da bar. Completa con una rondella sottile di lime.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa amaretto, bourbon whiskey, succo di limone, sciroppo di zucchero e albume pastorizzato nello shaker. Chiudi bene lo shaker e agita per 15 secondi senza ghiaccio per montare l’albume. Apri lo shaker, aggiungi cubetti di ghiaccio e agita di nuovo per 15 secondi per raffreddare la schiuma. Filtra con un colino nel bicchiere con il ghiaccio fresco. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Riempi la tazza in vetro termoresistente con acqua calda per preriscaldarla. Lavora la panna fresca ben fredda con una frusta finché si addensa appena ma scorre ancora. Svuota la tazza e versaci il caffè caldo. Aggiungi amaretto e mescola lasciando un dito di spazio. Fai scivolare la panna sul dorso del cucchiaio appena sopra il caffè senza mescolare. Guarnisci con mandorle in scaglie poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa crème de menthe verde, crème de cacao bianca e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa Galliano, crème de cacao bianca e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Passa la noce moscata su una grattugia fine direttamente sopra il drink.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa crème de noyaux, crème de cacao bianca e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, crème de cacao e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Passa la noce moscata su una grattugia fine direttamente sopra il drink.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa vodka, White Crème de Menthe, panna fresca e sciroppo di vaniglia nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa liquore alla banana, crème de cacao bianca e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una fetta di banana sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa crème de cacao, crème de menthe verde, crema di whisky e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Distribuisci in superficie poche scaglie di cioccolato.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa amaretto, liquore al caffè e panna fresca nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Guarnisci con mandorle in scaglie poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, Averna, Angostura Bitters e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa bourbon whiskey, crème de cacao e bitter al cioccolato nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara l’espresso e lascialo raffreddare prima di metterlo nello shaker. Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa Licor 43 ed espresso nello shaker. Aggiungi abbondante ghiaccio, chiudi lo shaker e agita energicamente per 15 secondi per formare una schiuma fine. Filtra con un colino nel bicchiere con il ghiaccio fresco. Adagia delicatamente qualche chicco di caffè in superficie.",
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
    "preparazione": "Prepara l’espresso e lascialo raffreddare prima di metterlo nello shaker. Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa Irish Whiskey, crema di whisky, espresso e liquore al caffè nello shaker. Aggiungi abbondante ghiaccio, chiudi lo shaker e agita energicamente per 15 secondi per formare una schiuma fine. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Adagia delicatamente qualche chicco di caffè in superficie.",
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
    "preparazione": "Prepara un espresso e lascialo intiepidire. Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa la tonica ben fredda e attendi che la schiuma si abbassi. Fai scorrere il caffè a filo su un cubetto in superficie per ottenere due strati. Servi subito senza mescolare. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara l’espresso e lascialo raffreddare prima di metterlo nello shaker. Metti la coppa in frigorifero mentre prepari gli ingredienti. Unisci nello shaker il caffè e lo sciroppo di zucchero. Aggiungi abbondante ghiaccio, chiudi lo shaker e agita energicamente per 15 secondi per formare una schiuma fine. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Adagia delicatamente qualche chicco di caffè in superficie.",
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
    "preparazione": "Riempi la tazza in vetro termoresistente con acqua calda per preriscaldarla. Lavora la panna fresca ben fredda con una frusta finché si addensa appena ma scorre ancora. Svuota la tazza e versaci il caffè caldo con lo sciroppo di canna. Aggiungi liquore Strega e mescola lasciando un dito di spazio. Fai scivolare la panna sul dorso del cucchiaio appena sopra il caffè senza mescolare. Guarnisci con cacao amaro poco prima di servire.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa vodka, liquore al caffè e crema di whisky nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Adagia delicatamente qualche chicco di caffè in superficie.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore rum bianco, purea di fragola, succo di lime e sciroppo di zucchero e frulla brevemente per amalgamare la base. Aggiungi 90 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con fragola poco prima di servire.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore rum bianco, purea di mango, succo di lime e sciroppo di canna e frulla brevemente per amalgamare la base. Aggiungi 90 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Completa con una fetta di mango sul bordo.",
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
    "preparazione": "Sbuccia la banana e tagliala a rondelle. Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore rum bianco, banana matura, succo di lime e liquore alla banana e frulla brevemente per amalgamare la base. Aggiungi 90 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Completa con una fetta di banana sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, succo di ananas, succo di lime e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, succo di anguria, succo di lime e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Completa con una fetta di anguria sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, purea di frutto della passione, succo di lime e sciroppo di vaniglia nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Guarnisci con frutto della passione poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rum bianco, rum al cocco, succo di lime e crema di cocco nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Guarnisci con cocco grattugiato poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Metti foglie di basilico nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa rum bianco, succo di lime e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra la coppa e versa attraverso il colino dello shaker per trattenere i frammenti. Appoggia una foglia di basilico fresco sulla superficie.",
    "garnish": "Basilico",
    "immagine": "img/basil-daiquiri.jpg",
    "tag": [
      "In coppa",
      "Agrumato"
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
    "preparazione": "Unisci rum bianco, purea di fragola, succo di lime e sciroppo di zucchero sul fondo del bicchiere alto fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con fragola e menta poco prima di servire.",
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
    "preparazione": "Unisci rum bianco, purea di frutto della passione, succo di lime e sciroppo di canna sul fondo del bicchiere alto fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con frutto della passione poco prima di servire.",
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
    "preparazione": "Metti i lamponi sul fondo di un highball e schiacciali appena con il pestello. Mescola rum bianco, sciroppo di lamponi e succo di lime con la frutta fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con lamponi poco prima di servire.",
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
    "preparazione": "Stempera la crema di cocco con rum bianco e rum al cocco sul fondo del bicchiere alto, poi aggiungi il succo di lime. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
    "garnish": "Menta",
    "immagine": "img/mojito-al-cocco.jpg",
    "tag": [
      "Fresco",
      "Menta"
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
    "preparazione": "Unisci rum bianco, succo di cetriolo, succo di lime e sciroppo di zucchero sul fondo del bicchiere alto fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con cetriolo poco prima di servire.",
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
    "preparazione": "Unisci rum bianco, succo di anguria, succo di lime e sciroppo di zucchero sul fondo del bicchiere alto fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con anguria poco prima di servire.",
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
    "preparazione": "Unisci rum bianco, purea di mango, succo di lime e sciroppo di agave sul fondo del bicchiere alto fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con mango poco prima di servire.",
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
    "preparazione": "Metti le more sul fondo di un highball e schiacciali appena con il pestello. Mescola rum bianco, succo di lime e sciroppo di canna con la frutta fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con more e menta poco prima di servire.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa gin e succo di lime sul ghiaccio. Aggiungi succo di cetriolo. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con cetriolo poco prima di servire.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa Irish Whiskey e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa rum scuro e succo di limone sul ghiaccio. Aggiungi sciroppo di zenzero. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di mela sul ghiaccio. Aggiungi succo di lime. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di mela sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa vodka e succo di pera sul ghiaccio. Aggiungi succo di limone e sciroppo di zenzero. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di pera sul bordo.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa gin e Campari sul ghiaccio. Aggiungi succo di arancia e succo di lime. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, succo di cetriolo, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con cetriolo poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, succo di limone e sciroppo di lavanda nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con lavanda alimentare poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, succo di limone e sciroppo di rosmarino nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con rosmarino poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa bourbon whiskey, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa tequila, succo di lime e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, sciroppo di sambuco e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con limone e menta poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Schiaccia le more sul fondo dello shaker con un pestello, appena quanto basta per far uscire il succo. Dosa gin, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con more poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, sciroppo di lamponi e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con lamponi poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa gin, purea di pesca bianca, succo di limone e sciroppo di miele nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Completa con una fetta di pesca sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Metti foglie di basilico nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa gin, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa a filo con soda lungo la parete per conservare le bollicine. Appoggia una foglia di basilico fresco sulla superficie.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa gin, Campari, vermouth rosso e caffè estratto a freddo nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa gin, Campari, vermouth rosso, crème de cacao e bitter al cioccolato nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa gin, vermouth bianco, Suze e succo di pompelmo nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di pompelmo sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa rum scuro, Campari e vermouth rosso nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa gin, Aperol e vermouth secco nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Schiaccia gli acini di uva bianca sul fondo dello shaker con un pestello, appena quanto basta per far uscire il succo. Dosa gin, Campari, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Guarnisci con uva bianca poco prima di servire.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa gin, triple sec, Campari e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti un cubo di ghiaccio grande nel bicchiere basso. Dosa Cynar, vermouth rosso, succo di limone e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Trattieni i cubetti con un colino e versa sul cubo già pronto. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa mezcal, Aperol, maraschino e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di pompelmo sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, Green Chartreuse, maraschino e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nella coppa fredda, lasciando i cubetti nello shaker. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, vermouth rosso, Chartreuse gialla, Angostura Bitters e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa rye whiskey, Punt e Mes e maraschino nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa sherry secco, vermouth secco, Angostura Bitters e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di limone sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Metti la coppa in frigorifero mentre prepari gli ingredienti. Dosa sherry secco, vermouth rosso e Orange Bitters nel bicchiere da miscelazione. Aggiungi cubetti di ghiaccio fino a superare il livello del liquido. Fai scorrere il cucchiaio da bar lungo la parete per circa 20 secondi, tenendo il ghiaccio in movimento senza sollevarlo. Appoggia il colino sul bordo e filtra nel bicchiere freddo senza aggiungere ghiaccio. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Riempi un bicchiere Hurricane con ghiaccio tritato. Dosa sherry secco, succo di arancia e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Guarnisci con arancia e frutti di bosco poco prima di servire.",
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
    "preparazione": "Batti le foglie di menta fra i palmi e mettile sul fondo del bicchiere. Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa sherry secco sul ghiaccio. Inclina appena il bicchiere e versa limonata frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Sciogli il sale al sedano nel succo di limone sul fondo di un highball. Aggiungi la salsa Worcestershire e il Tabasco. Versa il succo di pomodoro freddo e mescola dal fondo per distribuire i condimenti. Aggiungi il ghiaccio un cubetto alla volta e mescola lentamente per non creare schiuma. Appoggia una costa di sedano lungo la parete del bicchiere.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tè nero freddo sul ghiaccio. Inclina appena il bicchiere e versa limonata frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa granatina sul ghiaccio. Inclina appena il bicchiere e versa cola a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa succo di ananas, succo di arancia, succo di limone e granatina nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con ginger ale lungo la parete per conservare le bollicine. Completa con uno spicchio di ananas sul bordo.",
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
    "preparazione": "Riempi un bicchiere Hurricane con ghiaccio tritato. Dosa succo di ananas, succo di arancia, succo di lime e granatina nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Guarnisci con ananas e arancia poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di pompelmo e succo di lime sul ghiaccio. Aggiungi sciroppo di agave. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa soda al pompelmo rosa a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con pompelmo rosa poco prima di servire.",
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
    "preparazione": "Riempi la mug per due terzi con cubetti di ghiaccio. Versa succo di lime e succo di mela sul ghiaccio. Aggiungi sciroppo di zenzero. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena la mug e versa ginger beer analcolica a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Bagna metà del bordo con uno spicchio di lime e appoggia solo il lato esterno su un piattino di sale. Riempi il bicchiere di cubetti di ghiaccio, senza toccare il sale. Dosa succo di lime, succo di arancia, sciroppo di agave e succo di pompelmo nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa infuso freddo di ginepro alimentare e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa acqua tonica a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con rosmarino poco prima di servire.",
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
    "preparazione": "Raffredda la flûte e gli ingredienti in frigorifero. Versa purea di pesca bianca sul fondo. Inclina la flûte e aggiungi lentamente una prima parte di succo di uva frizzante analcolico. Solleva la purea dal fondo con il cucchiaio da bar per sciogliere i grumi. Raddrizza la flûte, versa il resto e servi senza ghiaccio. Completa con una fetta di pesca sul bordo.",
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
    "preparazione": "Riempi un calice da vino di cubetti di ghiaccio. Inclina appena il bicchiere e versa succo di uva frizzante analcolico ben freddo. Unisci bitter analcolico a filo sul ghiaccio. Completa con la soda fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Batti le foglie di menta fra i palmi e mettile sul fondo del bicchiere. Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa sciroppo di sambuco e succo di lime sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa acqua frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con menta e lime poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di arancia e succo di limone sul ghiaccio. Mescola la base per qualche secondo finché il colore è uniforme. Versa la granatina a filo lungo la parete interna e aspetta che scenda sul fondo. Lascia che si formino due strati distinti senza mescolare. Adagia una ciliegia sul ghiaccio.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa purea di pesca bianca e succo di mirtillo rosso sul ghiaccio. Aggiungi succo di arancia e succo di ananas. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con una fetta di arancia sul bordo.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore purea di fragola, succo di lime, sciroppo di zucchero e succo di mela e frulla brevemente per amalgamare la base. Aggiungi 90 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con fragola poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa sciroppo di curaçao blu analcolico e succo di limone sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa limonata frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di limone sul bordo.",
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
    "preparazione": "Mescola succo di limone e sciroppo di zucchero sul fondo del bicchiere alto fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con acqua frizzante ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Batti un ciuffo di menta tra i palmi e sistemalo vicino al bordo per sentirne il profumo a ogni sorso.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di limone e sciroppo di lamponi sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa acqua frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con lamponi e limone poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Metti foglie di basilico nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa purea di fragola, succo di lime e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa a filo con soda lungo la parete per conservare le bollicine. Appoggia una foglia di basilico fresco sulla superficie.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di cetriolo e succo di limone sul ghiaccio. Aggiungi sciroppo di zucchero. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa acqua frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con cetriolo poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di limone e sciroppo di zenzero sul ghiaccio. Aggiungi sciroppo di miele. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa acqua frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con zenzero fresco poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di limone e sciroppo di lavanda sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa acqua frizzante a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con lavanda alimentare poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di pompelmo e sciroppo di rosmarino sul ghiaccio. Aggiungi succo di lime. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa soda a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con rosmarino poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Metti foglie di salvia nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa succo di ananas, succo di limone e sciroppo di miele nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con salvia poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa purea di mango, succo di lime, acqua di cocco e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con una rondella sottile di lime.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa purea di frutto della passione e succo di lime sul ghiaccio. Aggiungi sciroppo di vaniglia. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa soda a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con frutto della passione poco prima di servire.",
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
    "preparazione": "Mescola succo di anguria, succo di lime e sciroppo di agave sul fondo del bicchiere alto fino a ottenere una base uniforme. Aggiungi le foglie di menta e premile con il dorso del cucchiaio senza strapparle. Riempi il bicchiere per tre quarti di ghiaccio tritato. Completa con soda ben fredda. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Guarnisci con anguria poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Schiaccia le more sul fondo dello shaker con un pestello, appena quanto basta per far uscire il succo. Dosa succo di lime, succo di mela e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Guarnisci con more poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di mela e succo di limone sul ghiaccio. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa ginger beer analcolica a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Completa con una fetta di mela sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Metti rametti di timo nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa succo di pera, succo di limone e sciroppo di miele nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con timo poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di melagrana e succo di arancia sul ghiaccio. Aggiungi succo di lime. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Guarnisci con chicchi di melagrana poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Metti foglie di menta nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa purea di kiwi, succo di lime, succo di mela e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa con una fetta di kiwi sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tè nero freddo e purea di pesca bianca sul ghiaccio. Aggiungi succo di limone e sciroppo di zucchero. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Completa con una fetta di pesca sul bordo.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa infuso di ibisco freddo e succo di lime sul ghiaccio. Aggiungi sciroppo di lamponi. Mescola la base con il cucchiaio da bar per qualche secondo. Inclina appena il bicchiere e versa soda a filo lungo la parete. Porta il cucchiaio da bar sul fondo e sollevalo una sola volta per conservare le bollicine. Appoggia con delicatezza un lampone sulla schiuma.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa tè matcha freddo, succo di lime e sciroppo di agave nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Completa con una rondella sottile di lime.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa tè chai freddo e latte sul ghiaccio. Aggiungi sciroppo di cannella. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Guarnisci con cannella poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa latte di cocco e sciroppo di vaniglia sul ghiaccio. Mescola la base per qualche secondo finché il colore è uniforme. Fai scivolare caffè estratto a freddo sul dorso del cucchiaio appena sopra il ghiaccio. Lascia che si formino due strati distinti senza mescolare. Guarnisci con cocco grattugiato poco prima di servire.",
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
    "preparazione": "Prepara l’espresso e lascialo raffreddare. Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di arancia e sciroppo di miele sul ghiaccio. Mescola la base per qualche secondo finché il colore è uniforme. Fai scivolare espresso sul dorso del cucchiaio appena sopra il ghiaccio. Lascia che si formino due strati distinti senza mescolare. Piega la scorza di arancia sopra il drink con la parte colorata rivolta verso il liquido per sprigionare gli oli, poi appoggiala sul bordo.",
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
    "preparazione": "Prepara l’espresso e lascialo raffreddare prima di metterlo nello shaker. Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa espresso, bevanda di mandorla e orzata nello shaker. Aggiungi abbondante ghiaccio, chiudi lo shaker e agita energicamente per 15 secondi per formare una schiuma fine. Filtra con un colino nel bicchiere con il ghiaccio fresco. Guarnisci con mandorle in scaglie poco prima di servire.",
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
    "preparazione": "Sbuccia la banana e tagliala a rondelle. Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore banana matura, latte, cacao amaro e sciroppo di miele e frulla brevemente per amalgamare la base. Aggiungi 50 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con cacao amaro poco prima di servire.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore purea di fragola, latte e sciroppo di vaniglia e frulla brevemente per amalgamare la base. Aggiungi 50 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con fragola poco prima di servire.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore succo di ananas, crema di cocco, foglie di menta e succo di lime e frulla brevemente per amalgamare la base. Aggiungi 50 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con ananas e menta poco prima di servire.",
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
    "preparazione": "Raffredda il bicchiere in frigorifero mentre misuri gli ingredienti. Metti nel frullatore purea di mango, yogurt bianco, latte e cardamomo macinato e frulla brevemente per amalgamare la base. Aggiungi 50 g di ghiaccio tritato e chiudi il coperchio. Frulla a impulsi brevi e fermati appena il composto è cremoso e senza pezzi di ghiaccio. Versa subito nel bicchiere freddo prima che la crema si separi. Guarnisci con cardamomo poco prima di servire.",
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
    "preparazione": "Riempi per due terzi il bicchiere di cubetti di ghiaccio. Versa succo di carota e succo di arancia sul ghiaccio. Aggiungi succo di limone e sciroppo di zenzero. Mescola con il cucchiaio da bar per 15 secondi, facendolo scorrere lungo la parete interna. Controlla che il colore sia uniforme dal fondo alla superficie e servi subito. Guarnisci con arancia poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa succo di barbabietola, succo di mela e succo di limone nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco. Completa con una fetta di mela sul bordo.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Metti foglie di menta nello shaker e premi appena con il dorso del cucchiaio per liberare gli aromi. Dosa succo di uva bianca e succo di lime nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Metti un colino fine sopra il bicchiere e versa attraverso il colino dello shaker per trattenere i frammenti. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con uva bianca poco prima di servire.",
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
    "preparazione": "Prepara il bicchiere di servizio con cubetti di ghiaccio fresco. Dosa succo di mirtillo, succo di limone e sciroppo di zucchero nello shaker. Aggiungi cubetti di ghiaccio, chiudi bene lo shaker e agita per 10 secondi, finché il metallo si raffredda. Filtra con un colino nel bicchiere con il ghiaccio fresco, lasciando spazio per le bollicine. Completa a filo con soda lungo la parete per conservare le bollicine. Guarnisci con mirtilli poco prima di servire.",
    "garnish": "Mirtilli",
    "immagine": "img/mirtillo-e-limone.jpg",
    "tag": [
      "Frizzante",
      "Agrumato"
    ]
  }
];
