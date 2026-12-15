// TODO LO QUE CAMBIA DE UN LOCAL A OTRO ESTÁ AQUÍ (generado desde _gen/carta.py).
window.LOCAL = {
  // true = propuesta para el dueño: muestra el aviso de "propuesta" y no se indexa en Google.
  demo: true,
  // true = los pedidos llegan de verdad al WhatsApp del local (en demo van marcados "MENSAJE DE PRUEBA").
  pedidosReales: true,

  nombre: "Bar Restaurante El Rocío",
  direccion: "Carrer Alt Empordà, 4",
  cp: "43700",
  ciudad: "El Vendrell",

  // 600 82 89 78: el que muestra Google (ficha reclamada) y TodoBares. Su Facebook (2021) tiene 617 85 39 80.
  // Preguntar al dueño cuál es el bueno y si tiene WhatsApp.
  telefono: "600 82 89 78",
  whatsapp: "34600828978",

  facebook: "https://www.facebook.com/barrestauranteelrocio/",
  nota: "4,6",
  resenas: 895,
  mapa: "Bar Restaurante El Rocío, Carrer Alt Empordà 4, 43700 El Vendrell",

  // 0 = domingo ... 6 = sábado. null = cerrado. Horas decimales (23.5 = 23:30). Datos de Google Maps.
  horario: [[8,17], null, [6,23.5], [6,23.5], [6,24], [6,24], [8,24]],
  pedidoHoras: ["12:00", "23:00"],

  // Carta copiada de las fotos de su Facebook (julio de 2021). Precios IVA incluido.
  // Cada plato: [castellano, catalán, precio, precio grande (solo bocadillos)]
  carta: [
   {
    "es": "Tapas",
    "ca": "Tapes",
    "fotos": "bravas _ chipirones calamares frito rabas frito pulpo pulpo _ _ _ pinchos alitas nuggets _ nuggets nuggets croquetas _ croquetas croquetas gabardina _ _ _ _ gambas ensaladilla callos _ torreznos albondigas carne-salsa _ tabla tabla_quesos olivas _ jamon jamon pan_tomate",
    "platos": [
     [
      "Bravas",
      "Braves",
      5
     ],
     [
      "Sevillanos",
      "Sevillans",
      7
     ],
     [
      "Chipirones",
      "Xipirons",
      8
     ],
     [
      "Calamares a la romana",
      "Calamars a la romana",
      7
     ],
     [
      "Bacalao rebozado",
      "Bacallà arrebossat",
      7
     ],
     [
      "Rabas",
      "Rabes",
      7
     ],
     [
      "Cazón",
      "Cassó",
      7
     ],
     [
      "Pulpo a la gallega",
      "Pop a la gallega",
      12.5
     ],
     [
      "Pulpito en salsa",
      "Popet en salsa",
      8
     ],
     [
      "Saquitos de langostinos",
      "Saquets de llagostins",
      7
     ],
     [
      "Saquitos con queso de cabra",
      "Saquets amb formatge de cabra",
      7
     ],
     [
      "Empanadillas de atún",
      "Empanadetes de tonyina",
      7
     ],
     [
      "Pinchos",
      "Pinxos",
      7
     ],
     [
      "Alitas de pollo",
      "Aletes de pollastre",
      7
     ],
     [
      "Tiras de pechuga de pollo cajún",
      "Tires de pit de pollastre caixmir",
      7
     ],
     [
      "Crocantis de queso",
      "Cruixents de formatge",
      7
     ],
     [
      "Crocantis de pollo",
      "Cruixents de pollastre",
      7
     ],
     [
      "Nuggets de pollo",
      "Nuggets de pollastre",
      7
     ],
     [
      "Croquetas de gambas al ajillo",
      "Croquetes de gambes a l'allet",
      7
     ],
     [
      "Crocantis de queso y jalapeño",
      "Cruixents de formatge i jalapeny",
      7
     ],
     [
      "Croquetas de cocido, ibérico o setas",
      "Croquetes de carn d'olla, ibèric o bolets",
      7
     ],
     [
      "Croqueta de rabo de toro",
      "Croqueta de cua de bou",
      7
     ],
     [
      "Gambas a la gabardina",
      "Gambes a la gabardina",
      7
     ],
     [
      "Bomba de patata",
      "Bomba de patata",
      1.5
     ],
     [
      "Mici",
      "Mici",
      1.5
     ],
     [
      "Twister de langostinos",
      "Twister de llagostins",
      7
     ],
     [
      "Brocheta nido de langostinos",
      "Broqueta niu de llagostins",
      7
     ],
     [
      "Gambas a la plancha",
      "Gambes a la planxa",
      12.5
     ],
     [
      "Ensaladilla rusa",
      "Amanida russa",
      6
     ],
     [
      "Callos",
      "Tripa",
      6.5
     ],
     [
      "Morro frito",
      "Morro fregit",
      6.5
     ],
     [
      "Torreznos de Soria",
      "Torrezno de Sòria",
      6
     ],
     [
      "Albóndigas en salsa",
      "Mandonguilles en salsa",
      7
     ],
     [
      "Carne en salsa",
      "Carn en salsa",
      7
     ],
     [
      "Pies de cerdo",
      "Peus de porc",
      8
     ],
     [
      "Tabla ibérica",
      "Taula ibèrica",
      12.5
     ],
     [
      "Tabla de quesos",
      "Taula de formatges",
      12.5
     ],
     [
      "Olivas rellenas con boquerones",
      "Olives farcides amb seitons",
      5.5
     ],
     [
      "Berberechos",
      "Escopinyes",
      5.5
     ],
     [
      "Tabla de jamón del país",
      "Taula de pernil del país",
      8
     ],
     [
      "Tabla de jamón ibérico",
      "Taula de pernil ibèric",
      12.5
     ],
     [
      "Pan con tomate",
      "Pa amb tomàquet",
      1.5
     ]
    ]
   },
   {
    "es": "Platos combinados",
    "ca": "Plats combinats",
    "fotos": "fideua paella arrozcaldoso risotto ensalada_salmon pechuga nuggets pechuga catalana catalana catalana entrecot chuleton _ _ _ _ bistec sepia-plato salmon salmon salmon bacalao sarten pechuga_emp sarten sarten huevos-jamon",
    "platos": [
     [
      "Fideuá (2 personas)",
      "Fideuà (2 persones)",
      22
     ],
     [
      "Paella (2 personas)",
      "Paella (2 persones)",
      22
     ],
     [
      "Arroz caldoso con bogavante (2 personas)",
      "Arròs caldós amb llamàntol (2 persones)",
      30
     ],
     [
      "Risotto de setas",
      "Risotto de bolets",
      8
     ],
     [
      "Ensalada, salmón y patatas",
      "Amanida, salmó i patates",
      8.5
     ],
     [
      "Ensalada, pechuga de pollo y patatas",
      "Amanida, pit de pollastre i patates",
      8
     ],
     [
      "Ensalada, pollo kentucky y patatas",
      "Amanida, pollastre kentucky i patates",
      8
     ],
     [
      "Ensalada, contramuslo de pollo y patatas",
      "Amanida, contracuixa de pollastre i patates",
      8
     ],
     [
      "Ensalada, secreto y patatas",
      "Amanida, secret i patates",
      8
     ],
     [
      "Ensalada, panceta y patatas",
      "Amanida, cansalada i patates",
      8
     ],
     [
      "Ensalada, chistorra y patatas",
      "Amanida, xistorra i patates",
      8
     ],
     [
      "Entrecot con guarnición",
      "Entrecot amb guarnició",
      18
     ],
     [
      "Chuletón con guarnición",
      "Xuletó amb guarnició",
      19
     ],
     [
      "Churrasco con guarnición",
      "Xurrasco amb guarnició",
      12
     ],
     [
      "Solomillo ibérico con guarnición",
      "Filet ibèric amb guarnició",
      15
     ],
     [
      "Secreto ibérico con guarnición",
      "Secret ibèric amb guarnició",
      15
     ],
     [
      "Pluma ibérica",
      "Ploma ibèrica",
      18
     ],
     [
      "Bistec con guarnición",
      "Bistec amb guarnició",
      9
     ],
     [
      "Sepia, patatas y ensalada",
      "Sípia, patates i amanida",
      12.5
     ],
     [
      "Salmón en croûte de polenta",
      "Salmó en crosta de polenta",
      10
     ],
     [
      "Salmón con eneldo",
      "Salmó amb anet",
      10
     ],
     [
      "Salmón a la plancha con guarnición",
      "Salmó a la planxa amb guarnició",
      10
     ],
     [
      "Bacalao con sanfaina",
      "Bacallà amb samfaina",
      10
     ],
     [
      "Sartén asturiana (cebolla, patatas, chorizo y huevos)",
      "Paella asturiana (ceba, patates, xoriço i ous)",
      8
     ],
     [
      "Pechuga de pollo empanada y patatas",
      "Pit de pollastre arrebossat i patates",
      7.5
     ],
     [
      "Huevos rotos con patatas y chorizo",
      "Ous estrellats amb patates i xoriço",
      7.5
     ],
     [
      "Huevos rotos con la Gula del Norte",
      "Ous estrellats amb la Gula del Norte",
      7.5
     ],
     [
      "Huevos rotos con patatas y jamón ibérico",
      "Ous estrellats amb patates i pernil ibèric",
      8
     ]
    ]
   },
   {
    "es": "Torradas",
    "ca": "Torrades",
    "fotos": "torrada jamon jamon escalivada _ torrada escalivada",
    "platos": [
     [
      "De atún",
      "De tonyina",
      7
     ],
     [
      "De jamón",
      "De pernil",
      7
     ],
     [
      "De jamón ibérico",
      "De pernil ibèric",
      9
     ],
     [
      "De escalivada con queso de cabra y anchoas",
      "D'escalivada amb formatge de cabra i anxoves",
      10.5
     ],
     [
      "De lomo con queso y cebolla",
      "De llom amb formatge i ceba",
      7.5
     ],
     [
      "De anchoas",
      "D'anxoves",
      8.5
     ],
     [
      "De escalivada y atún",
      "D'escalivada i tonyina",
      8.5
     ]
    ],
    "prefijo": {
     "es": "Torrada ",
     "ca": "Torrada "
    }
   },
   {
    "es": "Ensaladas",
    "ca": "Amanides",
    "fotos": "cabra cesar catalana catalana _ ensalada_salmon",
    "platos": [
     [
      "De queso de cabra",
      "De formatge de cabra",
      7.5
     ],
     [
      "César",
      "César",
      7.5
     ],
     [
      "Catalana",
      "Catalana",
      7
     ],
     [
      "Variada",
      "Variada",
      6.5
     ],
     [
      "Tropical",
      "Tropical",
      7
     ],
     [
      "Salmón",
      "Salmó",
      7.5
     ]
    ],
    "prefijo": {
     "es": "Ensalada ",
     "ca": "Amanida "
    }
   },
   {
    "es": "Bocadillos",
    "ca": "Entrepans",
    "fotos": "b-tortilla b-tortilla b-tortilla bocadillos b-queso b-butifarra b-longaniza b-jamon _ b-jamon calamares bikini _ b-lomo-queso _ pinchos b-butifarra _ b-atun b-vegetal b-vegetal _ b-lomo-pimiento hamburguesa hamburguesa",
    "platos": [
     [
      "Tortilla de patatas",
      "Truita de patates",
      2.3,
      4
     ],
     [
      "Tortilla al gusto",
      "Truita al gust",
      2.3,
      4.3
     ],
     [
      "Tortilla francesa",
      "Truita a la francesa",
      2,
      4
     ],
     [
      "Beicon con queso",
      "Bacó amb formatge",
      2,
      4
     ],
     [
      "Jamón dulce y queso",
      "Pernil dolç i formatge",
      2,
      4
     ],
     [
      "Butifarra blanca",
      "Botifarra blanca",
      2,
      4
     ],
     [
      "Longaniza",
      "Llonganissa",
      2,
      4
     ],
     [
      "Jamón ibérico",
      "Pernil ibèric",
      3,
      6
     ],
     [
      "Chorizo ibérico",
      "Xoriço ibèric",
      3,
      6
     ],
     [
      "Jamón serrano",
      "Pernil serrà",
      2,
      4
     ],
     [
      "Calamares",
      "Calamars",
      2.5,
      5
     ],
     [
      "Bikini",
      "Biquini",
      2.5,
      null
     ],
     [
      "Anchoas",
      "Anxoves",
      3,
      6
     ],
     [
      "Lomo con queso",
      "Llom amb formatge",
      2,
      4
     ],
     [
      "Chistorra",
      "Xistorra",
      2,
      4
     ],
     [
      "Pinchos",
      "Pinxos",
      3,
      6
     ],
     [
      "Butifarra",
      "Botifarra",
      2,
      4
     ],
     [
      "Pechuga de pollo",
      "Pit de pollastre",
      2,
      4
     ],
     [
      "Atún",
      "Tonyina",
      2,
      4
     ],
     [
      "Vegetal de pollo (tomate, lechuga y queso)",
      "Vegetal de pollastre (tomàquet, enciam i formatge)",
      2.5,
      5
     ],
     [
      "Vegetal de atún (tomate, huevo duro, lechuga y mayonesa)",
      "Vegetal de tonyina (tomàquet, ou dur, enciam i maionesa)",
      3,
      5
     ],
     [
      "Pollo cajún",
      "Pollastre caixmir",
      3,
      6
     ],
     [
      "Serranito (lomo, jamón, pimiento y tomate)",
      "Serranito (llom, pernil, pebrot i tomàquet)",
      null,
      6
     ],
     [
      "Hamburguesa completa",
      "Hamburguesa completa",
      null,
      4.5
     ],
     [
      "Hamburguesa completa grande (pan de barra)",
      "Hamburguesa completa gran (pa de barra)",
      null,
      6
     ]
    ],
    "tamanos": [
     {
      "es": "Mediano",
      "ca": "Mitjà"
     },
     {
      "es": "Grande",
      "ca": "Gran"
     }
    ]
   },
   {
    "es": "Pizzas",
    "ca": "Pizzes",
    "fotos": "pizza_jamon pizza_atun pizza_bolo _ pizza_pollo pizza_veg pizza_pepperoni pizza_champi _ _",
    "platos": [
     [
      "Jamón (tomate, mozzarella, jamón y orégano)",
      "Pernil (tomàquet, mozzarella, pernil i orenga)",
      7
     ],
     [
      "Atún (tomate, mozzarella, atún, cebolla y orégano)",
      "Tonyina (tomàquet, mozzarella, tonyina, ceba i orenga)",
      7
     ],
     [
      "Boloñesa (tomate, mozzarella, carne picada, cebolla y orégano)",
      "Bolonyesa (tomàquet, mozzarella, carn picada, ceba i orenga)",
      7
     ],
     [
      "Beicon (tomate, mozzarella, beicon, cebolla y orégano)",
      "Bacó (tomàquet, mozzarella, bacó, ceba i orenga)",
      7
     ],
     [
      "Pollo (tomate, mozzarella, pechuga de pollo y orégano)",
      "Pollastre (tomàquet, mozzarella, pit de pollastre i orenga)",
      7.5
     ],
     [
      "Vegetariana (tomate, mozzarella, cebolla, champiñones, pimiento rojo, olivas y orégano)",
      "Vegetariana (tomàquet, mozzarella, ceba, xampinyons, pebrot vermell, olives i orenga)",
      7.5
     ],
     [
      "Picantona (tomate, mozzarella, pepperoni, picante y orégano)",
      "Picantona (tomàquet, mozzarella, pepperoni, picant i orenga)",
      7
     ],
     [
      "Jamón dulce (tomate, mozzarella, jamón dulce, champiñones y orégano)",
      "Pernil dolç (tomàquet, mozzarella, pernil dolç, xampinyons i orenga)",
      7
     ],
     [
      "Frankfurt (tomate, mozzarella, frankfurt y orégano)",
      "Frankfurt (tomàquet, mozzarella, frankfurt i orenga)",
      7
     ],
     [
      "Ingrediente extra",
      "Ingredient extra",
      1
     ]
    ],
    "prefijo": {
     "es": "Pizza: ",
     "ca": "Pizza: "
    }
   }
  ]
};
