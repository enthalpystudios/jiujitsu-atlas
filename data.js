window.ATLAS_DATA = {
  "meta": {
    "title": "Jiu-Jitsu Name Atlas",
    "subtitle": "RFEJYDA Jiu-Jitsu syllabus · kyu and dan",
    "version": 10,
    "updated": "2026-12-13",
    "note": "All five kyu belts and all six dan grades have cards and credited sources. The dan content follows the RFEJYDA Jiu-Jitsu 2022 programme; forms are modelled as sequences and never enter the name engine.",
    "languages": [
      "en",
      "es"
    ],
    "defaultLanguage": "es"
  },
  "grades": [
    {
      "id": "5th",
      "label": "5th kyu",
      "belt": "Yellow",
      "color": "#e8c547",
      "order": 1,
      "kind": "kyu",
      "stripes": 0
    },
    {
      "id": "4th",
      "label": "4th kyu",
      "belt": "Orange",
      "color": "#e08a3c",
      "order": 2,
      "kind": "kyu",
      "stripes": 0
    },
    {
      "id": "3rd",
      "label": "3rd kyu",
      "belt": "Green",
      "color": "#4fa36b",
      "order": 3,
      "kind": "kyu",
      "stripes": 0
    },
    {
      "id": "2nd",
      "label": "2nd kyu",
      "belt": "Blue",
      "color": "#4f8fe0",
      "order": 4,
      "kind": "kyu",
      "stripes": 0
    },
    {
      "id": "1st",
      "label": "1st kyu",
      "belt": "Brown",
      "color": "#8a5a3c",
      "order": 5,
      "kind": "kyu",
      "stripes": 0
    },
    {
      "id": "dan1",
      "label": "1st dan",
      "belt": "Black",
      "color": "#1c1c1c",
      "order": 6,
      "kind": "dan",
      "stripes": 1,
      "cumulative": true,
      "syllabus": "RFEJYDA Jiu-Jitsu 2022",
      "source": {
        "title": "Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas de Examen",
        "url": "https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf",
        "page": 7,
        "programmePage": 4
      },
      "requirements": [
        {
          "id": "kihon",
          "kind": "practice",
          "label": "Kihon"
        },
        {
          "id": "atemi",
          "kind": "techniques",
          "label": "Atemi Waza"
        },
        {
          "id": "uke",
          "kind": "techniques",
          "label": "Uke Waza"
        },
        {
          "id": "nage",
          "kind": "techniques",
          "label": "Nage Waza"
        },
        {
          "id": "katame",
          "kind": "techniques",
          "label": "Katame Waza"
        },
        {
          "id": "ne-waza",
          "kind": "practice",
          "label": "Ne Waza"
        },
        {
          "id": "kata",
          "kind": "forms",
          "label": "Kata"
        }
      ]
    },
    {
      "id": "dan2",
      "label": "2nd dan",
      "belt": "Black",
      "color": "#1c1c1c",
      "order": 7,
      "kind": "dan",
      "stripes": 2,
      "cumulative": true,
      "syllabus": "RFEJYDA Jiu-Jitsu 2022",
      "source": {
        "title": "Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas de Examen",
        "url": "https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf",
        "page": 8,
        "programmePage": 4
      },
      "requirements": [
        {
          "id": "kihon",
          "kind": "practice",
          "label": "Kihon",
          "label_es": "Kihon",
          "items": [
            {
              "es": "Psicología ante varios adversarios",
              "en": "Psychology against several adversaries"
            },
            {
              "es": "Trabajo contra objetos contundentes",
              "en": "Work against blunt objects"
            }
          ]
        },
        {
          "id": "atemi",
          "kind": "families",
          "label": "Atemi Waza — short-distance punching",
          "label_es": "Atemi Waza — puño a corta distancia",
          "items": [
            {
              "es": "Directos",
              "en": "Straight"
            },
            {
              "es": "Circulares",
              "en": "Circular"
            },
            {
              "es": "Ganchos",
              "en": "Hooks"
            },
            {
              "es": "Oblicuos",
              "en": "Oblique"
            }
          ],
          "techIds": [
            "atemi.oi-tsuki",
            "atemi.gyaku-tsuki",
            "atemi.mawashi-tsuki",
            "atemi.uraken"
          ]
        },
        {
          "id": "uke",
          "kind": "families",
          "label": "Uke Waza — evasions",
          "label_es": "Uke Waza — esquivas",
          "items": [
            {
              "es": "Laterales",
              "en": "Lateral"
            },
            {
              "es": "Oblicuas",
              "en": "Oblique"
            },
            {
              "es": "Circulares",
              "en": "Circular"
            },
            {
              "es": "Balanceos del cuerpo",
              "en": "Body swings"
            }
          ],
          "techIds": [
            "uke.nagashi-uke",
            "uke.juji-uke",
            "uke.shuto-uke",
            "uke.ude-uke"
          ]
        },
        {
          "id": "nage",
          "kind": "techniques",
          "label": "Nage Waza",
          "label_es": "Nage Waza",
          "techIds": [
            "nage.uchi-mata",
            "nage.hane-goshi",
            "nage.ura-nage",
            "nage.yoko-guruma",
            "nage.sumi-gaeshi",
            "nage.tani-otoshi",
            "nage.makikomi"
          ]
        },
        {
          "id": "katame",
          "kind": "techniques",
          "label": "Katame Waza",
          "label_es": "Katame Waza",
          "techIds": [
            "katame.gokyo",
            "shime.tsukomi-jime",
            "katame.ashi-kansetsu-gatame"
          ]
        },
        {
          "id": "ne-waza",
          "kind": "practice",
          "label": "Ne Waza — four turns",
          "label_es": "Ne Waza — cuatro giros",
          "items": [
            {
              "es": "Dos con tori en el suelo",
              "en": "Two with tori on the ground"
            },
            {
              "es": "Dos con tori de pie",
              "en": "Two with tori standing"
            }
          ]
        },
        {
          "id": "kata",
          "kind": "forms",
          "label": "Kata — one of two",
          "label_es": "Kata — una de dos",
          "choice": "one-of",
          "techIds": [
            "kata.ude-ate-jitsu-no-kata",
            "kata.ashi-ate-jitsu-no-kata"
          ]
        }
      ]
    },
    {
      "id": "dan3",
      "label": "3rd dan",
      "belt": "Black",
      "color": "#1c1c1c",
      "order": 8,
      "kind": "dan",
      "stripes": 3,
      "cumulative": true,
      "syllabus": "RFEJYDA Jiu-Jitsu 2022",
      "source": {
        "title": "Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas de Examen",
        "url": "https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf",
        "page": 9,
        "programmePage": 5
      },
      "requirements": [
        {
          "id": "kihon",
          "kind": "practice",
          "label": "Kihon",
          "label_es": "Kihon",
          "items": [
            {
              "es": "Trabajo contra arma blanca",
              "en": "Work against white weapons"
            },
            {
              "es": "Go-no-sen-waza",
              "en": "Go-no-sen-waza"
            }
          ]
        },
        {
          "id": "atemi",
          "kind": "techniques",
          "label": "Atemi Waza",
          "label_es": "Atemi Waza",
          "techIds": [
            "atemi.morote-tsuki",
            "atemi.mae-tobi-geri",
            "atemi.ushiro-ura-mawashi-geri"
          ]
        },
        {
          "id": "uke",
          "kind": "techniques",
          "label": "Uke Waza",
          "label_es": "Uke Waza",
          "techIds": [
            "uke.tetsui-uke",
            "uke.otoshi-uke"
          ]
        },
        {
          "id": "nage",
          "kind": "techniques",
          "label": "Nage Waza",
          "label_es": "Nage Waza",
          "techIds": [
            "nage.seoi-otoshi",
            "nage.kuchiki-taoshi",
            "nage.ashi-guruma",
            "nage.utsuri-goshi",
            "nage.kaiten-nage",
            "nage.kani-basami"
          ]
        },
        {
          "id": "katame",
          "kind": "techniques",
          "label": "Katame Waza",
          "label_es": "Katame Waza",
          "techIds": [
            "katame.ashi-gatame",
            "katame.yubi-kansetsu",
            "katame.kubi-kansetsu"
          ]
        },
        {
          "id": "ne-waza",
          "kind": "practice",
          "label": "Ne Waza — Tokui Waza",
          "label_es": "Ne Waza — Tokui Waza",
          "items": [
            {
              "es": "El candidato elige y escribe su técnica",
              "en": "The candidate chooses and writes the technique"
            }
          ]
        },
        {
          "id": "kata",
          "kind": "forms",
          "label": "Kata — one of two",
          "label_es": "Kata — una de dos",
          "choice": "one-of",
          "techIds": [
            "kata.tambo-jitsu-no-kata",
            "kata.tanto-jitsu-no-kata"
          ]
        }
      ]
    },
    {
      "id": "dan4",
      "label": "4th dan",
      "belt": "Black",
      "color": "#1c1c1c",
      "order": 9,
      "kind": "dan",
      "stripes": 4,
      "cumulative": true,
      "syllabus": "RFEJYDA Jiu-Jitsu 2022",
      "source": {
        "title": "Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas de Examen",
        "url": "https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf",
        "page": 10,
        "programmePage": 5
      },
      "requirements": [
        {
          "id": "kihon",
          "kind": "practice",
          "label": "Kihon",
          "label_es": "Kihon",
          "items": [
            {
              "es": "Renko-ho",
              "en": "Renko-ho"
            },
            {
              "es": "Hanmi-gamae",
              "en": "Hanmi-gamae"
            }
          ]
        },
        {
          "id": "atemi",
          "kind": "techniques",
          "label": "Atemi Waza",
          "label_es": "Atemi Waza",
          "techIds": [
            "atemi.yoko-fumikomi",
            "atemi.yoko-fumikiri"
          ]
        },
        {
          "id": "uke",
          "kind": "techniques",
          "label": "Uke Waza",
          "label_es": "Uke Waza",
          "techIds": [
            "uke.kakiwake-uke",
            "uke.sukui-uke"
          ]
        },
        {
          "id": "nage",
          "kind": "techniques",
          "label": "Nage Waza",
          "label_es": "Nage Waza",
          "techIds": [
            "nage.o-soto-guruma",
            "nage.kibishu-gaeshi",
            "nage.tawara-gaeshi",
            "nage.ude-kime-nage",
            "nage.juji-garami"
          ]
        },
        {
          "id": "katame",
          "kind": "techniques",
          "label": "Katame Waza",
          "label_es": "Katame Waza",
          "techIds": [
            "shime.sode-guruma-jime",
            "shime.ryote-jime",
            "shime.sankaku-jime"
          ]
        },
        {
          "id": "ne-waza",
          "kind": "practice",
          "label": "Ne Waza — free defence",
          "label_es": "Ne Waza — defensa libre",
          "items": [
            {
              "es": "Atemis",
              "en": "Atemi"
            },
            {
              "es": "Agarres",
              "en": "Grips"
            },
            {
              "es": "Abrazos",
              "en": "Embraces"
            },
            {
              "es": "Estrangulaciones",
              "en": "Chokes"
            },
            {
              "es": "Armas",
              "en": "Weapons"
            }
          ]
        },
        {
          "id": "free-work",
          "kind": "practice",
          "label": "Free work with several ukes",
          "label_es": "Trabajo libre con varios ukes",
          "items": [
            {
              "es": "Contra armas blancas",
              "en": "Against white weapons"
            },
            {
              "es": "Contra objetos contundentes",
              "en": "Against blunt objects"
            }
          ]
        },
        {
          "id": "kata",
          "kind": "forms",
          "label": "Kata",
          "label_es": "Kata",
          "techIds": [
            "kata.ne-jitsu-no-kata"
          ]
        }
      ]
    },
    {
      "id": "dan5",
      "label": "5th dan",
      "belt": "Black",
      "color": "#1c1c1c",
      "order": 10,
      "kind": "dan",
      "stripes": 5,
      "cumulative": true,
      "syllabus": "RFEJYDA Jiu-Jitsu 2022",
      "source": {
        "title": "Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas de Examen",
        "url": "https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf",
        "page": 11,
        "programmePage": 5
      },
      "requirements": [
        {
          "id": "kihon",
          "kind": "practice",
          "label": "Kihon",
          "label_es": "Kihon",
          "items": [
            {
              "es": "Aplicaciones dinámicas de Go-no-sen con varios ukes",
              "en": "Dynamic Go-no-sen with several ukes"
            }
          ]
        },
        {
          "id": "atemi",
          "kind": "techniques",
          "label": "Atemi Waza — inside free work",
          "label_es": "Atemi Waza — dentro del trabajo libre",
          "techIds": [
            "atemi.yama-tsuki"
          ]
        },
        {
          "id": "uke",
          "kind": "techniques",
          "label": "Uke Waza",
          "label_es": "Uke Waza",
          "techIds": [
            "uke.kakete",
            "uke.kuzure-ashi-bo-uke"
          ]
        },
        {
          "id": "nage",
          "kind": "techniques",
          "label": "Nage Waza",
          "label_es": "Nage Waza",
          "techIds": [
            "nage.yama-arashi",
            "nage.daki-wakare",
            "nage.hikikomi-gaeshi"
          ]
        },
        {
          "id": "katame",
          "kind": "techniques",
          "label": "Katame Waza",
          "label_es": "Katame Waza",
          "techIds": [
            "katame.te-gatame",
            "katame.sankaku-gatame"
          ]
        },
        {
          "id": "ne-waza",
          "kind": "practice",
          "label": "Ne Waza — free technical work",
          "label_es": "Ne Waza — trabajo técnico libre",
          "items": [
            {
              "es": "Inmovilizaciones",
              "en": "Pins"
            },
            {
              "es": "Luxaciones",
              "en": "Locks"
            },
            {
              "es": "Estrangulaciones",
              "en": "Chokes"
            },
            {
              "es": "Formas de volcar",
              "en": "Turning methods"
            }
          ]
        },
        {
          "id": "free-work",
          "kind": "practice",
          "label": "Defence against firearms",
          "label_es": "Defensa contra armas de fuego"
        },
        {
          "id": "kata",
          "kind": "forms",
          "label": "Kata — complete",
          "label_es": "Kata — completa",
          "techIds": [
            "kata.kime-no-kata"
          ]
        }
      ]
    },
    {
      "id": "dan6",
      "label": "6th dan",
      "belt": "Red and white",
      "color": "#b23a3a",
      "order": 11,
      "kind": "dan",
      "stripes": 6,
      "cumulative": true,
      "syllabus": "RFEJYDA Jiu-Jitsu 2022",
      "source": {
        "title": "Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas de Examen",
        "url": "https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf",
        "page": 12,
        "programmePage": 5
      },
      "requirements": [
        {
          "id": "free-work",
          "kind": "practice",
          "label": "20-minute free work",
          "label_es": "Trabajo libre de 20 minutos",
          "minutes": 20,
          "items": [
            {
              "es": "Competición",
              "en": "Competition"
            },
            {
              "es": "Defensa personal",
              "en": "Self-defence"
            },
            {
              "es": "Desarrollo técnico sobre un bloque del programa",
              "en": "Technical development on a programme block"
            }
          ]
        },
        {
          "id": "kata",
          "kind": "forms",
          "label": "Kata — complete",
          "label_es": "Kata — completa",
          "techIds": [
            "kata.kodokan-goshin-jutsu-no-kata"
          ]
        }
      ]
    }
  ],
  "categories": [
    {
      "id": "kihon",
      "name": "Kihon",
      "kanji": "基本",
      "meaning": "Basics / fundamentals",
      "description": "Bows, posture, stances, footwork, grips and breakfalls: the foundation under every waza.",
      "color": "#48b3a2",
      "meaning_es": "Fundamentos",
      "description_es": "Saludos, postura, posiciones, desplazamientos, agarres y caídas: la base de toda técnica."
    },
    {
      "id": "atemi",
      "name": "Atemi Waza",
      "kanji": "当て身技",
      "meaning": "Striking techniques",
      "description": "Punches, kicks and other strikes used to stop or unbalance an opponent.",
      "color": "#e0604f",
      "meaning_es": "Técnicas de golpe",
      "description_es": "Puñetazos, patadas y otros golpes para detener o desequilibrar al adversario."
    },
    {
      "id": "uke",
      "name": "Uke Waza",
      "kanji": "受け技",
      "meaning": "Blocking / receiving techniques",
      "description": "The receiving side of a technique: deflecting, absorbing or redirecting an attack.",
      "color": "#4f8fe0",
      "meaning_es": "Técnicas de bloqueo / recepción",
      "description_es": "El lado que recibe la técnica: desviar, absorber o redirigir un ataque."
    },
    {
      "id": "nage",
      "name": "Nage Waza",
      "kanji": "投げ技",
      "meaning": "Throwing techniques",
      "description": "Taking uke's balance and projecting them to the ground.",
      "color": "#d9a441",
      "meaning_es": "Técnicas de proyección",
      "description_es": "Quitar el equilibrio a uke y proyectarlo al suelo."
    },
    {
      "id": "katame",
      "name": "Katame Waza",
      "kanji": "固め技",
      "meaning": "Control / locking techniques",
      "description": "Controlling uke with locks, pins and holds, often after a throw.",
      "color": "#9b7bdc",
      "meaning_es": "Técnicas de control / luxación",
      "description_es": "Controlar a uke con luxaciones, inmovilizaciones y agarres, a menudo tras una proyección."
    },
    {
      "id": "osae",
      "name": "Osae Waza",
      "kanji": "押さえ技",
      "meaning": "Pinning techniques",
      "description": "Holding uke on the ground so they cannot escape or counter.",
      "color": "#4fa97a",
      "meaning_es": "Técnicas de inmovilización",
      "description_es": "Sujetar a uke en el suelo para que no pueda escapar ni contraatacar."
    },
    {
      "id": "shime",
      "name": "Shime Waza",
      "kanji": "絞め技",
      "meaning": "Choking techniques",
      "description": "Attacking the neck or collar to strangle or control.",
      "color": "#d95f8a",
      "meaning_es": "Técnicas de estrangulación",
      "description_es": "Atacar el cuello o la solapa para estrangular o controlar."
    },
    {
      "id": "kata",
      "name": "Kata",
      "kanji": "型",
      "meaning": "Pre-arranged form",
      "description": "A fixed sequence practised with a partner to preserve timing, distance and technique.",
      "color": "#c76b9e",
      "meaning_es": "Forma preestablecida",
      "description_es": "Una secuencia fija practicada con un compañero para conservar el tiempo, la distancia y la técnica."
    }
  ],
  "techniques": [
    {
      "id": "kihon.ritsu-rei",
      "japanese": "Ritsu Rei",
      "translation": "Standing bow",
      "literal": "ritsu (standing) + rei (bow)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Stand with the heels together and the hands at your sides, then bow from the hip joints about 30 degrees and hold before rising.",
      "key_points": [
        "Heels touch and the toes open slightly; weight even over both feet.",
        "Keep the back straight and the neck in line with the spine; lower the eyes without dropping the head.",
        "Bend at the hip joints, not the waist or the knees; the hands slide down the front of the thighs.",
        "Bow about 30 degrees, pause for a beat, then rise at the same speed."
      ],
      "mistakes": [
        "Nodding the head only while the torso stays upright.",
        "Rounding the back or bending the knees to reach the bow.",
        "Bowing too deep or too fast and losing balance."
      ],
      "source": {
        "title": "Bowing in Judo ( Ritsu-Rei / Za-Rei )",
        "channel": "El Idrissi Judo Academy",
        "url": "https://www.youtube.com/watch?v=F8xs-hvsqLc",
        "start": 2
      },
      "hero": 2,
      "order": 1,
      "frames": [
        {
          "src": "cards/kihon.ritsu-rei/01.jpg",
          "phase": "Stand",
          "source_time": 2
        },
        {
          "src": "cards/kihon.ritsu-rei/02.jpg",
          "phase": "Bow",
          "source_time": 4
        },
        {
          "src": "cards/kihon.ritsu-rei/03.jpg",
          "phase": "Recover",
          "source_time": 6
        }
      ],
      "views": 20884,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Saludo de pie",
      "literal_es": "ritsu (de pie) + rei (saludo)",
      "cue_es": "De pie con los talones juntos y las manos a los lados, saluda flexionando las caderas unos 30 grados y mantén la posición antes de subir.",
      "key_points_es": [
        "Los talones se tocan y las puntas se abren ligeramente; el peso repartido sobre ambos pies.",
        "Mantén la espalda recta y el cuello alineado con la columna; baja la mirada sin dejar caer la cabeza.",
        "Flexiona desde las articulaciones de la cadera, no desde la cintura ni las rodillas; las manos se deslizan por delante de los muslos.",
        "Inclínate unos 30 grados, haz una pausa breve y sube a la misma velocidad."
      ],
      "mistakes_es": [
        "Inclinar solo la cabeza mientras el torso queda erguido.",
        "Redondear la espalda o doblar las rodillas para llegar al saludo.",
        "Saludar demasiado profundo o demasiado rápido y perder el equilibrio."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.za-rei",
      "japanese": "Za Rei",
      "translation": "Seated bow",
      "literal": "za (seated) + rei (bow)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Sit in seiza with the big toes together and the knees apart, slide both hands down in front of the knees, and bow from the hips.",
      "key_points": [
        "Big toes touch, the knees open about two fist-widths apart, and you sit back on the heels.",
        "Place both hands on the mat in front of the knees, thumbs and index fingers touching to form a small triangle.",
        "Bow from the hip joints until the chest comes close to the hands, keeping the back flat and the neck in line.",
        "Pause, then rise with the back straight and return the hands to the thighs."
      ],
      "mistakes": [
        "Bowing with the neck only while the back stays upright.",
        "Letting the elbows flare out to the sides.",
        "Lifting the hips off the heels as you bow."
      ],
      "source": {
        "title": "Bowing in Judo ( Ritsu-Rei / Za-Rei )",
        "channel": "El Idrissi Judo Academy",
        "url": "https://www.youtube.com/watch?v=F8xs-hvsqLc",
        "start": 24
      },
      "hero": 2,
      "order": 2,
      "frames": [
        {
          "src": "cards/kihon.za-rei/01.jpg",
          "phase": "Seiza",
          "source_time": 24
        },
        {
          "src": "cards/kihon.za-rei/02.jpg",
          "phase": "Bow",
          "source_time": 26
        },
        {
          "src": "cards/kihon.za-rei/03.jpg",
          "phase": "Recover",
          "source_time": 28
        }
      ],
      "views": 20884,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Saludo sentado",
      "literal_es": "za (sentado) + rei (saludo)",
      "cue_es": "Siéntate en seiza con los dedos gordos juntos y las rodillas separadas, desliza ambas manos delante de las rodillas y saluda desde las caderas.",
      "key_points_es": [
        "Los dedos gordos de los pies se tocan, las rodillas se abren unos dos puños y te sientas sobre los talones.",
        "Apoya ambas manos en el tatami delante de las rodillas, con los pulgares y los índices tocándose para formar un pequeño triángulo.",
        "Flexiona desde las caderas hasta acercar el pecho a las manos, con la espalda plana y el cuello alineado.",
        "Haz una pausa, sube con la espalda recta y devuelve las manos a los muslos."
      ],
      "mistakes_es": [
        "Saludar solo con el cuello mientras la espalda queda erguida.",
        "Abrir los codos hacia los lados.",
        "Levantar las caderas de los talones al saludar."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.shizentai",
      "japanese": "Shizentai",
      "translation": "Natural posture",
      "literal": "shizen (natural) + tai (body, posture)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Stand with the feet about shoulder-width apart, the weight even, the knees soft and the body upright.",
      "key_points": [
        "Feet parallel about shoulder-width apart, with the weight spread evenly over both feet.",
        "Knees soft and slightly bent, never locked.",
        "Hips level and back straight; chest open and shoulders relaxed.",
        "Arms hang naturally at the sides and the head sits tall over the shoulders."
      ],
      "mistakes": [
        "Locking the knees and leaning the chest back.",
        "Standing with the weight on one leg or one hip dropped.",
        "Pushing the chin forward or slumping the shoulders."
      ],
      "source": {
        "title": "Shisei Posturas",
        "channel": "Judô Taboão SBC",
        "url": "https://www.youtube.com/watch?v=hyplT-WSY6U",
        "start": 2
      },
      "hero": 2,
      "order": 3,
      "frames": [
        {
          "src": "cards/kihon.shizentai/01.jpg",
          "phase": "Stand",
          "source_time": 2
        },
        {
          "src": "cards/kihon.shizentai/02.jpg",
          "phase": "Natural stance",
          "source_time": 4
        },
        {
          "src": "cards/kihon.shizentai/03.jpg",
          "phase": "Balance",
          "source_time": 6
        }
      ],
      "views": 1239,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Postura natural",
      "literal_es": "shizen (natural) + tai (cuerpo, postura)",
      "cue_es": "De pie con los pies a la anchura de los hombros, el peso repartido, las rodillas suaves y el cuerpo erguido.",
      "key_points_es": [
        "Pies paralelos, a la anchura de los hombros, con el peso repartido por igual sobre ambos pies.",
        "Rodillas suaves y ligeramente flexionadas, nunca bloqueadas.",
        "Caderas niveladas y espalda recta; pecho abierto y hombros relajados.",
        "Brazos colgando con naturalidad a los lados y cabeza alta sobre los hombros."
      ],
      "mistakes_es": [
        "Bloquear las rodillas e inclinar el pecho hacia atrás.",
        "Cargar el peso sobre una sola pierna o dejar caer una cadera.",
        "Adelantar la barbilla o dejar caer los hombros."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.jigotai",
      "japanese": "Jigotai",
      "translation": "Defensive posture",
      "literal": "jigo (self-protection) + tai (body, posture)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Step the feet wider than the shoulders, bend the knees and sink the hips down and back to lower your centre.",
      "key_points": [
        "Feet wider than shoulder-width and turned slightly out.",
        "Bend the knees and push the hips down and back, keeping the back straight.",
        "Weight even over both feet, with the knees tracking over the toes.",
        "Keep the guard up and the chest facing forward."
      ],
      "mistakes": [
        "Sitting too low so the legs lose mobility.",
        "Letting the knees collapse inward.",
        "Leaning the chest forward past the toes."
      ],
      "source": {
        "title": "Shisei Posturas",
        "channel": "Judô Taboão SBC",
        "url": "https://www.youtube.com/watch?v=hyplT-WSY6U",
        "start": 28
      },
      "hero": 2,
      "order": 4,
      "frames": [
        {
          "src": "cards/kihon.jigotai/01.jpg",
          "phase": "Widen",
          "source_time": 28
        },
        {
          "src": "cards/kihon.jigotai/02.jpg",
          "phase": "Defensive stance",
          "source_time": 30
        },
        {
          "src": "cards/kihon.jigotai/03.jpg",
          "phase": "Balance",
          "source_time": 32
        }
      ],
      "views": 1239,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Postura defensiva",
      "literal_es": "jigo (autoprotección) + tai (cuerpo, postura)",
      "cue_es": "Abre los pies más que la anchura de los hombros, flexiona las rodillas y hunde las caderas abajo y atrás para bajar el centro.",
      "key_points_es": [
        "Pies más anchos que los hombros y ligeramente girados hacia fuera.",
        "Flexiona las rodillas y lleva las caderas abajo y atrás, manteniendo la espalda recta.",
        "Peso repartido sobre ambos pies, con las rodillas alineadas sobre los dedos.",
        "Mantén la guardia arriba y el pecho orientado al frente."
      ],
      "mistakes_es": [
        "Bajar demasiado y perder movilidad en las piernas.",
        "Dejar que las rodillas se metan hacia dentro.",
        "Inclinar el pecho hacia delante por encima de los dedos."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.shiko-dachi",
      "japanese": "Shiko Dachi",
      "translation": "Sumo / horse stance",
      "literal": "shiko (sumo) + dachi (stance)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Step wide with both feet turned out about 45 degrees, then sink the hips straight down between the knees.",
      "key_points": [
        "Feet about twice shoulder-width apart, with the toes turned out roughly 45 degrees.",
        "Bend the knees and drop the hips straight down, as if sitting between the heels.",
        "Knees track over the toes; the thighs come close to parallel with the floor.",
        "Torso upright, back straight and weight even over both feet."
      ],
      "mistakes": [
        "Knees falling inward instead of over the toes.",
        "Leaning the chest forward to go lower.",
        "Feet too narrow so the stance turns into a squat."
      ],
      "source": {
        "title": "Shisei Posturas",
        "channel": "Judô Taboão SBC",
        "url": "https://www.youtube.com/watch?v=hyplT-WSY6U",
        "start": 42
      },
      "hero": 2,
      "order": 5,
      "frames": [
        {
          "src": "cards/kihon.shiko-dachi/01.jpg",
          "phase": "Widen",
          "source_time": 42
        },
        {
          "src": "cards/kihon.shiko-dachi/02.jpg",
          "phase": "Shiko dachi",
          "source_time": 44
        },
        {
          "src": "cards/kihon.shiko-dachi/03.jpg",
          "phase": "Hold",
          "source_time": 46
        }
      ],
      "views": 1239,
      "common": 2,
      "grade_id": "5th",
      "translation_es": "Postura de sumo / caballo",
      "literal_es": "shiko (sumo) + dachi (postura)",
      "cue_es": "Da un paso amplio con los pies girados unos 45 grados hacia fuera y hunde las caderas recto entre las rodillas.",
      "key_points_es": [
        "Pies a unas dos anchuras de hombros, con las puntas giradas unos 45 grados hacia fuera.",
        "Flexiona las rodillas y baja las caderas recto, como si te sentaras entre los talones.",
        "Las rodillas siguen la línea de los dedos; los muslos quedan casi paralelos al suelo.",
        "Torso erguido, espalda recta y peso repartido sobre ambos pies."
      ],
      "mistakes_es": [
        "Rodillas que caen hacia dentro en lugar de seguir los dedos.",
        "Inclinar el pecho hacia delante para bajar más.",
        "Pies demasiado juntos y convertir la postura en una sentadilla."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.zenkutsu-dachi",
      "japanese": "Zenkutsu Dachi",
      "translation": "Front stance",
      "literal": "zenkutsu (forward bend) + dachi (stance)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Step one long pace forward, bend the front knee over the ankle and drive the rear leg straight with the heel down.",
      "key_points": [
        "Front foot points forward; the rear foot turns out about 45 degrees with the heel pressed down.",
        "Front knee bends until it sits over the ankle, not past the toes.",
        "Rear leg stays straight and pushes into the floor.",
        "Hips and shoulders square to the front; weight roughly 60/40 front to rear."
      ],
      "mistakes": [
        "Front knee travelling past the toes.",
        "Rear heel lifting or the rear leg bending.",
        "Stance too short so the hips rise."
      ],
      "source": {
        "title": "Front stance (Zenkutsudachi)",
        "channel": "Sensei TylerMurphy",
        "url": "https://www.youtube.com/watch?v=DjbMmmIpMFk",
        "start": 27.5
      },
      "hero": 2,
      "order": 6,
      "frames": [
        {
          "src": "cards/kihon.zenkutsu-dachi/01.jpg",
          "phase": "Step",
          "source_time": 29
        },
        {
          "src": "cards/kihon.zenkutsu-dachi/02.jpg",
          "phase": "Front stance",
          "source_time": 33.5
        },
        {
          "src": "cards/kihon.zenkutsu-dachi/03.jpg",
          "phase": "Rear heel down",
          "source_time": 41
        }
      ],
      "views": 16,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Postura adelantada",
      "literal_es": "zenkutsu (adelante) + dachi (postura)",
      "cue_es": "Da un paso largo hacia delante, flexiona la rodilla delantera sobre el tobillo y estira la pierna trasera con el talón apoyado.",
      "key_points_es": [
        "El pie delantero apunta al frente; el trasero gira unos 45 grados con el talón presionado contra el suelo.",
        "La rodilla delantera se flexiona hasta quedar sobre el tobillo, sin pasar los dedos.",
        "La pierna trasera queda estirada y empuja contra el suelo.",
        "Caderas y hombros cuadrados al frente; peso repartido aproximadamente 60/40 entre delante y atrás."
      ],
      "mistakes_es": [
        "Rodilla delantera que sobrepasa los dedos.",
        "Levantar el talón trasero o flexionar la pierna de atrás.",
        "Postura demasiado corta que hace subir las caderas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.seiza",
      "japanese": "Seiza",
      "translation": "Formal kneeling sit",
      "literal": "seiza (formal kneeling sit)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Kneel with the big toes together and the knees apart, then sit back onto the heels with the back tall.",
      "key_points": [
        "Kneel with the big toes touching and the knees about two fist-widths apart.",
        "Sit back and settle the buttocks onto the heels, not the insteps.",
        "Keep the back straight and the head over the hips.",
        "Rest the hands lightly on the thighs with the elbows relaxed."
      ],
      "mistakes": [
        "Sitting on the insteps instead of the heels.",
        "Slumping the chest and rounding the shoulders.",
        "Letting the knees splay too wide or collapse together."
      ],
      "source": {
        "title": "How to do Seiza (Japanese Formal Sitting)",
        "channel": "Samurai Kids",
        "url": "https://www.youtube.com/watch?v=W_df59l-HR8",
        "start": 7
      },
      "hero": 2,
      "order": 7,
      "frames": [
        {
          "src": "cards/kihon.seiza/01.jpg",
          "phase": "Sit back",
          "source_time": 7
        },
        {
          "src": "cards/kihon.seiza/02.jpg",
          "phase": "Seiza",
          "source_time": 8
        },
        {
          "src": "cards/kihon.seiza/03.jpg",
          "phase": "Upright",
          "source_time": 10
        }
      ],
      "views": 8607,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Posición de rodillas formal",
      "literal_es": "seiza (sentarse formalmente)",
      "cue_es": "Arrodíllate con los dedos gordos juntos y las rodillas separadas, y siéntate sobre los talones con la espalda alta.",
      "key_points_es": [
        "Arrodíllate con los dedos gordos tocándose y las rodillas separadas unos dos puños.",
        "Siéntate y apoya los glúteos sobre los talones, no sobre el empeine.",
        "Mantén la espalda recta y la cabeza sobre las caderas.",
        "Apoya las manos con suavidad sobre los muslos, con los codos relajados."
      ],
      "mistakes_es": [
        "Sentarse sobre el empeine en lugar de sobre los talones.",
        "Dejar caer el pecho y redondear los hombros.",
        "Abrir demasiado las rodillas o juntarlas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.choku-ritsu",
      "japanese": "Choku Ritsu",
      "translation": "Straight standing",
      "literal": "choku (straight) + ritsu (standing)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Bring the feet together under the hips and stand in one straight line from the head to the heels.",
      "key_points": [
        "Feet together or hip-width, toes forward and weight even.",
        "Head up and eyes forward with the chin level.",
        "Shoulders relaxed and arms hanging at the sides.",
        "Hips tucked under, knees soft and the body stacked in one vertical line."
      ],
      "mistakes": [
        "Chin up and chest puffed out, arching the lower back.",
        "Hips pushed forward and knees locked.",
        "Standing with the feet apart and the weight on one leg."
      ],
      "source": {
        "title": "Heisoku Dachi Feet Together Stance",
        "channel": "Blind Sensei",
        "url": "https://www.youtube.com/watch?v=8gJhtc_9lqM",
        "start": 74
      },
      "hero": 2,
      "order": 8,
      "frames": [
        {
          "src": "cards/kihon.choku-ritsu/01.jpg",
          "phase": "Turn to front"
        },
        {
          "src": "cards/kihon.choku-ritsu/02.jpg",
          "phase": "Stand straight"
        }
      ],
      "views": 468,
      "common": 2,
      "grade_id": "5th",
      "translation_es": "Posición recta de pie",
      "literal_es": "choku (recto) + ritsu (de pie)",
      "cue_es": "Junta los pies bajo las caderas y mantén el cuerpo en una línea recta desde la cabeza hasta los talones.",
      "key_points_es": [
        "Pies juntos o a la anchura de las caderas, puntas al frente y peso repartido.",
        "Cabeza alta y mirada al frente, con la barbilla nivelada.",
        "Hombros relajados y brazos colgando a los lados.",
        "Caderas metidas, rodillas suaves y cuerpo apilado en una línea vertical."
      ],
      "mistakes_es": [
        "Sacar la barbilla y el pecho, arqueando la zona lumbar.",
        "Adelantar las caderas y bloquear las rodillas.",
        "Separar los pies y cargar el peso sobre una sola pierna."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.tsugi-ashi",
      "japanese": "Tsugi Ashi",
      "translation": "Following / sliding step",
      "literal": "tsugi (following) + ashi (foot)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Slide the lead foot forward, then bring the rear foot up the same distance without crossing.",
      "key_points": [
        "Lead foot slides forward first, staying low to the mat.",
        "Rear foot follows and closes the same distance, so the gap between the feet never changes.",
        "Keep the hips level and the weight even; no bobbing.",
        "Feet stay parallel and never cross."
      ],
      "mistakes": [
        "Crossing the feet or bringing the rear foot past the lead.",
        "Stepping too far so the stance stretches and balance goes.",
        "Bobbing the hips up and down between steps."
      ],
      "source": {
        "title": "Ayumi-Ashi & Tsugi-Ashi ( Basic Judo Movement )",
        "channel": "El Idrissi Judo Academy",
        "url": "https://www.youtube.com/watch?v=ikmrdnwELlk",
        "start": 28
      },
      "hero": 2,
      "order": 9,
      "frames": [
        {
          "src": "cards/kihon.tsugi-ashi/01.jpg",
          "phase": "Stand",
          "source_time": 28
        },
        {
          "src": "cards/kihon.tsugi-ashi/02.jpg",
          "phase": "Slide",
          "source_time": 30
        },
        {
          "src": "cards/kihon.tsugi-ashi/03.jpg",
          "phase": "Follow",
          "source_time": 34
        }
      ],
      "views": 72147,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Paso de seguimiento / deslizante",
      "literal_es": "tsugi (seguir) + ashi (pie)",
      "cue_es": "Desliza el pie delantero hacia delante y acerca el trasero la misma distancia sin cruzarlos.",
      "key_points_es": [
        "El pie delantero se desliza primero, pegado al tatami.",
        "El pie trasero le sigue y cierra la misma distancia, así la separación entre los pies no cambia.",
        "Mantén las caderas niveladas y el peso repartido; sin rebotes.",
        "Los pies quedan paralelos y nunca se cruzan."
      ],
      "mistakes_es": [
        "Cruzar los pies o llevar el trasero por delante del delantero.",
        "Dar un paso demasiado largo que estira la postura y rompe el equilibrio.",
        "Subir y bajar las caderas entre paso y paso."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.ayumi-ashi",
      "japanese": "Ayumi Ashi",
      "translation": "Walking step",
      "literal": "ayumi (walking) + ashi (foot)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Walk with a natural stride, landing the heel first and rolling the weight to the ball of the foot.",
      "key_points": [
        "Step forward with a natural stride, the heel touching down before the sole.",
        "Transfer the weight smoothly from the rear foot to the front, rolling heel to ball.",
        "Keep the torso tall and the head level; the arms swing relaxed.",
        "Feet pass close to the mat, not lifted high."
      ],
      "mistakes": [
        "Stiff legs and a heavy, flat-footed landing.",
        "Looking down and letting the chest collapse.",
        "Over-striding so the body rocks side to side."
      ],
      "source": {
        "title": "Ayumi-Ashi & Tsugi-Ashi ( Basic Judo Movement )",
        "channel": "El Idrissi Judo Academy",
        "url": "https://www.youtube.com/watch?v=ikmrdnwELlk",
        "start": 4
      },
      "hero": 3,
      "order": 10,
      "frames": [
        {
          "src": "cards/kihon.ayumi-ashi/01.jpg",
          "phase": "Stand",
          "source_time": 4
        },
        {
          "src": "cards/kihon.ayumi-ashi/02.jpg",
          "phase": "Step",
          "source_time": 6
        },
        {
          "src": "cards/kihon.ayumi-ashi/03.jpg",
          "phase": "Walk",
          "source_time": 8
        }
      ],
      "views": 72147,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Paso caminando",
      "literal_es": "ayumi (caminar) + ashi (pie)",
      "cue_es": "Camina con una zancada natural, apoyando primero el talón y rodando el peso hasta la base de los dedos.",
      "key_points_es": [
        "Avanza con una zancada natural, apoyando el talón antes que la planta.",
        "Pasa el peso con suavidad del pie trasero al delantero, rodando del talón a la base de los dedos.",
        "Mantén el torso erguido y la cabeza nivelada; los brazos se balancean relajados.",
        "Los pies pasan cerca del tatami, sin levantar mucho."
      ],
      "mistakes_es": [
        "Piernas rígidas y un aterrizaje pesado con toda la planta.",
        "Mirar hacia abajo y dejar caer el pecho.",
        "Dar zancadas demasiado largas que hacen balancear el cuerpo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.tai-sabaki",
      "japanese": "Tai Sabaki",
      "translation": "Body turning / evasion",
      "literal": "tai (body) + sabaki (turning)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Pivot on the ball of the lead foot and swing the hips and rear foot together to turn the body off the line.",
      "key_points": [
        "Pivot on the ball of the lead foot, letting the heel lift and swing around.",
        "Turn the hips and shoulders as one unit; the rear foot steps to the new angle.",
        "Keep the centre of gravity over the base and the head over the hips.",
        "Finish square to the new direction with the guard up."
      ],
      "mistakes": [
        "Twisting the knees while the feet stay planted.",
        "Turning only the shoulders and leaving the hips behind.",
        "Leaning away from the direction of the turn and losing balance."
      ],
      "source": {
        "title": "Tai-Sabaki ( Basic Judo Movement )",
        "channel": "El Idrissi Judo Academy",
        "url": "https://www.youtube.com/watch?v=vXb1VI_M9WA",
        "start": 20
      },
      "hero": 2,
      "order": 11,
      "frames": [
        {
          "src": "cards/kihon.tai-sabaki/01.jpg",
          "phase": "Step",
          "source_time": 20
        },
        {
          "src": "cards/kihon.tai-sabaki/02.jpg",
          "phase": "Pivot",
          "source_time": 26
        },
        {
          "src": "cards/kihon.tai-sabaki/03.jpg",
          "phase": "Turn through",
          "source_time": 28
        }
      ],
      "views": 69252,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Giro del cuerpo / evasión",
      "literal_es": "tai (cuerpo) + sabaki (giro)",
      "cue_es": "Gira sobre la base del pie delantero y lleva caderas y pie trasero juntos para sacar el cuerpo de la línea.",
      "key_points_es": [
        "Gira sobre la base del pie delantero, dejando que el talón se levante y gire.",
        "Gira caderas y hombros como un solo bloque; el pie trasero se desplaza al nuevo ángulo.",
        "Mantén el centro de gravedad sobre la base y la cabeza sobre las caderas.",
        "Termina cuadrado hacia la nueva dirección con la guardia arriba."
      ],
      "mistakes_es": [
        "Torcer las rodillas con los pies plantados.",
        "Girar solo los hombros y dejar las caderas atrás.",
        "Inclinarse en dirección contraria al giro y perder el equilibrio."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.kumikata",
      "japanese": "Kumikata",
      "translation": "Gripping method",
      "literal": "kumikata (gripping method)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Take the lapel with one hand at chest height and the sleeve with the other just below the elbow.",
      "key_points": [
        "Right hand grips uke's left lapel with the thumb inside and the fingers outside, at chest height.",
        "Left hand grips uke's right sleeve on the outside, just below the elbow.",
        "Pull both hands slightly down and in to break uke's posture and close the distance.",
        "Keep the shoulders relaxed, the elbows close to the body and the grip at chest height."
      ],
      "mistakes": [
        "Gripping too high near the collar so the arms stiffen.",
        "Gripping the sleeve at the wrist instead of near the elbow.",
        "Stiff arms and locked shoulders pushing uke away."
      ],
      "source": {
        "title": "La saisie kumi-kata - Judo - Les essentiels",
        "channel": "L'ÉQUIPE",
        "url": "https://www.youtube.com/watch?v=-youCEQOLBk",
        "start": 14
      },
      "hero": 3,
      "order": 12,
      "frames": [
        {
          "src": "cards/kihon.kumikata/01.jpg",
          "phase": "Face off",
          "source_time": 14
        },
        {
          "src": "cards/kihon.kumikata/02.jpg",
          "phase": "Lapel grip",
          "source_time": 18
        },
        {
          "src": "cards/kihon.kumikata/03.jpg",
          "phase": "Sleeve + lapel",
          "source_time": 20
        }
      ],
      "views": 21367,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Forma de agarrar",
      "literal_es": "kumikata (forma de agarrar)",
      "cue_es": "Agarra la solapa con una mano a la altura del pecho y la manga con la otra justo por debajo del codo.",
      "key_points_es": [
        "La mano derecha agarra la solapa izquierda de uke con el pulgar dentro y los dedos fuera, a la altura del pecho.",
        "La mano izquierda agarra la manga derecha de uke por fuera, justo por debajo del codo.",
        "Tira ligeramente de ambas manos hacia abajo y hacia dentro para romper la postura de uke y acercarlo.",
        "Mantén los hombros relajados, los codos cerca del cuerpo y el agarre a la altura del pecho."
      ],
      "mistakes_es": [
        "Agarrar demasiado alto, cerca del cuello, y endurecer los brazos.",
        "Agarrar la manga por la muñeca en lugar de cerca del codo.",
        "Brazos rígidos y hombros bloqueados que empujan a uke."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.ushiro-ukemi",
      "japanese": "Ushiro Ukemi",
      "translation": "Backward breakfall",
      "literal": "ushiro (back) + ukemi (breakfall)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Tuck the chin, round the back, roll backward onto the shoulders and slap the mat with both arms.",
      "key_points": [
        "Tuck the chin to the chest before the back touches the mat.",
        "Roll on the rounded upper back and shoulders, never on the head or the lower spine.",
        "Both arms slap the mat at about 45 degrees from the body, palms down.",
        "Bring the knees over the chest and rock back up to standing."
      ],
      "mistakes": [
        "Letting the head go back so it hits the mat.",
        "Landing flat and taking the impact on the spine.",
        "Slapping with the arms too close to the body or too late."
      ],
      "source": {
        "title": "Ushiro-ukemi - Demo",
        "channel": "Efficient Judo",
        "url": "https://www.youtube.com/watch?v=_g7rvsxTkz8",
        "start": 2
      },
      "hero": 3,
      "order": 13,
      "frames": [
        {
          "src": "cards/kihon.ushiro-ukemi/01.jpg",
          "phase": "Stand",
          "source_time": 2
        },
        {
          "src": "cards/kihon.ushiro-ukemi/02.jpg",
          "phase": "Roll back",
          "source_time": 4
        },
        {
          "src": "cards/kihon.ushiro-ukemi/03.jpg",
          "phase": "Land",
          "source_time": 8
        }
      ],
      "views": 104791,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Caída de espaldas",
      "literal_es": "ushiro (atrás) + ukemi (caída)",
      "cue_es": "Mete la barbilla, redondea la espalda, rueda hacia atrás sobre los hombros y golpea el tatami con ambos brazos.",
      "key_points_es": [
        "Mete la barbilla en el pecho antes de que la espalda toque el tatami.",
        "Rueda sobre la parte alta de la espalda redondeada y los hombros, nunca sobre la cabeza ni la zona lumbar.",
        "Ambos brazos golpean el tatami a unos 45 grados del cuerpo, con las palmas hacia abajo.",
        "Lleva las rodillas al pecho y balancéate para volver de pie."
      ],
      "mistakes_es": [
        "Dejar que la cabeza vaya hacia atrás y golpee el tatami.",
        "Caer plano y recibir el impacto en la columna.",
        "Golpear con los brazos demasiado cerca del cuerpo o demasiado tarde."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.yoko-ukemi",
      "japanese": "Yoko Ukemi",
      "translation": "Side breakfall",
      "literal": "yoko (side) + ukemi (breakfall)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Turn onto your side, tuck the lower arm across the chest and slap the mat with the top arm as the side lands.",
      "key_points": [
        "Turn the body onto its side and land on the side of the torso, not flat on the back.",
        "Tuck the lower arm across the chest so the shoulder takes the impact.",
        "Bend the top leg and keep the bottom leg long, with the feet off the mat.",
        "Slap the mat with the top arm, palm down, just before the body lands; keep the head off the mat."
      ],
      "mistakes": [
        "Landing flat on the back instead of on the side.",
        "Keeping the slapping arm straight and rigid.",
        "Letting the head hit the mat."
      ],
      "source": {
        "title": "Yoko-ukemi - Demo",
        "channel": "Efficient Judo",
        "url": "https://www.youtube.com/watch?v=JCwK1Ia4jsc",
        "start": 3
      },
      "hero": 3,
      "order": 14,
      "frames": [
        {
          "src": "cards/kihon.yoko-ukemi/01.jpg",
          "phase": "Turn",
          "source_time": 3
        },
        {
          "src": "cards/kihon.yoko-ukemi/02.jpg",
          "phase": "Land",
          "source_time": 4
        },
        {
          "src": "cards/kihon.yoko-ukemi/03.jpg",
          "phase": "Thrown",
          "source_time": 11
        }
      ],
      "views": 118683,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Caída de lado",
      "literal_es": "yoko (lado) + ukemi (caída)",
      "cue_es": "Gírate de lado, recoge el brazo inferior sobre el pecho y golpea el tatami con el brazo superior al aterrizar el costado.",
      "key_points_es": [
        "Gira el cuerpo de lado y aterriza sobre el costado del torso, no plano sobre la espalda.",
        "Recoge el brazo inferior sobre el pecho para que el hombro reciba el impacto.",
        "Flexiona la pierna superior y mantén la inferior estirada, con los pies separados del tatami.",
        "Golpea el tatami con el brazo superior, palma hacia abajo, justo antes de que el cuerpo caiga; mantén la cabeza separada del suelo."
      ],
      "mistakes_es": [
        "Caer plano de espaldas en lugar de de lado.",
        "Golpear con el brazo rígido y estirado.",
        "Dejar que la cabeza golpee el tatami."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.mae-ukemi",
      "japanese": "Mae Ukemi",
      "translation": "Forward breakfall",
      "literal": "mae (front) + ukemi (breakfall)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "From kneeling, lean forward and slap the mat with both forearms before the chest settles.",
      "key_points": [
        "Start kneeling with the toes tucked under and the knees together.",
        "Lean forward and place both hands shoulder-width apart, fingers pointing forward.",
        "Slap the mat with the forearms, palms down, before the chest lands.",
        "Keep the head up and the back flat; the chest settles between the arms."
      ],
      "mistakes": [
        "Landing chest-first without the arm slap.",
        "Bending the elbows and hitting the mat with the hands only.",
        "Dropping the head so the face hits the mat."
      ],
      "source": {
        "title": "Mae-ukemi - Demo",
        "channel": "Efficient Judo",
        "url": "https://www.youtube.com/watch?v=veM5RFdjo0U",
        "start": 3
      },
      "hero": 3,
      "order": 15,
      "frames": [
        {
          "src": "cards/kihon.mae-ukemi/01.jpg",
          "phase": "Bend",
          "source_time": 3
        },
        {
          "src": "cards/kihon.mae-ukemi/02.jpg",
          "phase": "Land",
          "source_time": 4
        },
        {
          "src": "cards/kihon.mae-ukemi/03.jpg",
          "phase": "Thrown",
          "source_time": 11
        }
      ],
      "views": 88116,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Caída hacia delante",
      "literal_es": "mae (delante) + ukemi (caída)",
      "cue_es": "Desde arrodillado, inclínate hacia delante y golpea el tatami con ambos antebrazos antes de que el pecho se apoye.",
      "key_points_es": [
        "Empieza arrodillado con los dedos de los pies recogidos y las rodillas juntas.",
        "Inclínate hacia delante y apoya ambas manos a la anchura de los hombros, con los dedos hacia delante.",
        "Golpea el tatami con los antebrazos, palmas hacia abajo, antes de que el pecho llegue.",
        "Mantén la cabeza alta y la espalda plana; el pecho se apoya entre los brazos."
      ],
      "mistakes_es": [
        "Caer de pecho sin el golpe de antebrazos.",
        "Doblar los codos y golpear solo con las manos.",
        "Bajar la cabeza y golpear el tatami con la cara."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.mae-mawari-ukemi",
      "japanese": "Mae Mawari Ukemi",
      "translation": "Forward rolling breakfall",
      "literal": "mae (front) + mawari (turning) + ukemi (breakfall)",
      "category": "kihon",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Place one hand and the same-side shoulder on the mat, tuck the head and roll diagonally from shoulder to opposite hip.",
      "key_points": [
        "Step forward, place the lead hand palm down and tuck the head toward the opposite shoulder.",
        "Roll over the shoulder and diagonally across the back to the opposite hip, not over the head.",
        "Keep the body rounded and the legs tucked during the roll.",
        "Slap the mat with the free arm and come up onto the feet without using the hands."
      ],
      "mistakes": [
        "Rolling straight over the head or neck.",
        "Rolling in a straight line instead of diagonally.",
        "Landing flat and stopping on the back."
      ],
      "source": {
        "title": "Mae-mawari-ukemi - Demo",
        "channel": "Efficient Judo",
        "url": "https://www.youtube.com/watch?v=kbiLot6laks",
        "start": 3
      },
      "hero": 3,
      "order": 16,
      "frames": [
        {
          "src": "cards/kihon.mae-mawari-ukemi/01.jpg",
          "phase": "Crouch",
          "source_time": 3
        },
        {
          "src": "cards/kihon.mae-mawari-ukemi/02.jpg",
          "phase": "Roll",
          "source_time": 7
        },
        {
          "src": "cards/kihon.mae-mawari-ukemi/03.jpg",
          "phase": "Land",
          "source_time": 8
        }
      ],
      "views": 88667,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Caída rodando hacia delante",
      "literal_es": "mae (delante) + mawari (giro) + ukemi (caída)",
      "cue_es": "Apoya una mano y el hombro del mismo lado, mete la cabeza y rueda en diagonal desde el hombro hasta la cadera opuesta.",
      "key_points_es": [
        "Avanza, apoya la mano delantera con la palma hacia abajo y mete la cabeza hacia el hombro opuesto.",
        "Rueda sobre el hombro y en diagonal por la espalda hasta la cadera opuesta, no sobre la cabeza.",
        "Mantén el cuerpo redondeado y las piernas recogidas durante el giro.",
        "Golpea el tatami con el brazo libre y levántate de pie sin apoyar las manos."
      ],
      "mistakes_es": [
        "Rodar recto sobre la cabeza o el cuello.",
        "Rodar en línea recta en lugar de en diagonal.",
        "Caer plano y quedarse sobre la espalda."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.mae-tsuki",
      "japanese": "Mae Tsuki",
      "translation": "Front thrust",
      "literal": "mae (front) + tsuki (thrust)",
      "category": "atemi",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Drive off the rear foot, rotate the hips and punch straight down the centre line at chest height.",
      "key_points": [
        "Rear foot pushes into the floor and the hips rotate toward the target.",
        "Punch with the lead hand straight down the centre line at chest or face height.",
        "The non-punching hand pulls back to the ribs as the punch extends.",
        "Keep the wrist straight and the fist aligned with the forearm; recover the hand to guard."
      ],
      "mistakes": [
        "Punching with the arm only and leaving the hips still.",
        "Dropping the non-punching hand and opening the guard.",
        "Punching off the centre line or with a bent wrist."
      ],
      "source": {
        "title": "MAE TSUKI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=ddDqbhKlGhQ",
        "start": 2
      },
      "hero": 3,
      "order": 17,
      "frames": [
        {
          "src": "cards/atemi.mae-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 2
        },
        {
          "src": "cards/atemi.mae-tsuki/02.jpg",
          "phase": "Step in",
          "source_time": 7
        },
        {
          "src": "cards/atemi.mae-tsuki/03.jpg",
          "phase": "Impact",
          "source_time": 8
        },
        {
          "src": "cards/atemi.mae-tsuki/04.jpg",
          "phase": "Recover",
          "source_time": 9
        }
      ],
      "views": 1230,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Puñetazo frontal",
      "literal_es": "mae (delante) + tsuki (puñetazo)",
      "cue_es": "Impulsa desde el pie trasero, gira las caderas y golpea recto por la línea central a la altura del pecho.",
      "key_points_es": [
        "El pie trasero empuja contra el suelo y las caderas giran hacia el objetivo.",
        "Golpea con la mano delantera recto por la línea central, a la altura del pecho o la cara.",
        "La mano que no golpea vuelve a las costillas mientras el puño se extiende.",
        "Mantén la muñeca recta y el puño alineado con el antebrazo; recupera la mano a la guardia."
      ],
      "mistakes_es": [
        "Golpear solo con el brazo y dejar las caderas quietas.",
        "Bajar la mano que no golpea y abrir la guardia.",
        "Golpear fuera de la línea central o con la muñeca doblada."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.oi-tsuki",
      "japanese": "Oi Tsuki",
      "translation": "Lunge / chasing thrust",
      "literal": "oi (chase, lunge) + tsuki (thrust)",
      "category": "atemi",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Step deep with the lead foot and punch with the same-side hand as the foot lands.",
      "key_points": [
        "Drive off the rear leg and step deep with the lead foot into a long front stance.",
        "Punch with the hand on the same side as the stepping foot, so hand and foot land together.",
        "Rotate the hips into the punch and keep the punch on the centre line.",
        "Keep the rear heel down at impact and recover the hand to guard."
      ],
      "mistakes": [
        "Stepping short and reaching with the arm.",
        "Lifting the rear heel too early and falling forward.",
        "Punching before the foot lands."
      ],
      "source": {
        "title": "OI TSUKI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=aG5YDHU_JZk",
        "start": 1
      },
      "hero": 3,
      "order": 18,
      "frames": [
        {
          "src": "cards/atemi.oi-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 1
        },
        {
          "src": "cards/atemi.oi-tsuki/02.jpg",
          "phase": "Drive",
          "source_time": 2
        },
        {
          "src": "cards/atemi.oi-tsuki/03.jpg",
          "phase": "Impact",
          "source_time": 3
        },
        {
          "src": "cards/atemi.oi-tsuki/04.jpg",
          "phase": "Recover",
          "source_time": 4
        }
      ],
      "views": 281,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Puñetazo con paso / persecución",
      "literal_es": "oi (perseguir, avanzar) + tsuki (puñetazo)",
      "cue_es": "Da un paso profundo con el pie delantero y golpea con la mano del mismo lado al aterrizar el pie.",
      "key_points_es": [
        "Impulsa desde la pierna trasera y da un paso profundo con el pie delantero hacia una postura adelantada larga.",
        "Golpea con la mano del mismo lado que el pie que avanza, de modo que mano y pie lleguen juntos.",
        "Gira las caderas hacia el golpe y mantén el puño en la línea central.",
        "Mantén el talón trasero apoyado en el impacto y recupera la mano a la guardia."
      ],
      "mistakes_es": [
        "Dar un paso corto y estirar el brazo.",
        "Levantar el talón trasero demasiado pronto y caer hacia delante.",
        "Golpear antes de que el pie aterrice."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.gyaku-tsuki",
      "japanese": "Gyaku Tsuki",
      "translation": "Reverse punch",
      "literal": "gyaku (reverse) + tsuki (thrust)",
      "category": "atemi",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Punch with the hand opposite the forward foot, rotating the hips and driving off the rear leg.",
      "key_points": [
        "From the guard, the rear hand (opposite the lead foot) punches straight down the centre line.",
        "Rotate the hips sharply toward the target and drive the rear heel down.",
        "The non-punching hand pulls back to the ribs.",
        "Keep the front knee over the toes and the weight between the feet at impact."
      ],
      "mistakes": [
        "Turning the shoulders without the hips.",
        "Leaning past the front foot and losing balance.",
        "Dropping the guard hand or letting the fist drift off the centre line."
      ],
      "source": {
        "title": "GYAKU TSUKI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=OsDnisrv5E4",
        "start": 6
      },
      "hero": 3,
      "order": 19,
      "frames": [
        {
          "src": "cards/atemi.gyaku-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 6
        },
        {
          "src": "cards/atemi.gyaku-tsuki/02.jpg",
          "phase": "Chamber",
          "source_time": 8
        },
        {
          "src": "cards/atemi.gyaku-tsuki/03.jpg",
          "phase": "Strike",
          "source_time": 9
        },
        {
          "src": "cards/atemi.gyaku-tsuki/04.jpg",
          "phase": "Retract",
          "source_time": 11
        }
      ],
      "views": 320,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Puñetazo inverso",
      "literal_es": "gyaku (inverso) + tsuki (puñetazo)",
      "cue_es": "Golpea con la mano opuesta al pie adelantado, girando las caderas y empujando desde la pierna trasera.",
      "key_points_es": [
        "Desde la guardia, la mano trasera (la opuesta al pie adelantado) golpea recto por la línea central.",
        "Gira las caderas con fuerza hacia el objetivo y clava el talón trasero.",
        "La mano que no golpea vuelve a las costillas.",
        "Mantén la rodilla delantera sobre los dedos y el peso repartido entre los pies en el impacto."
      ],
      "mistakes_es": [
        "Girar los hombros sin las caderas.",
        "Inclinarse más allá del pie delantero y perder el equilibrio.",
        "Bajar la mano de la guardia o desviar el puño de la línea central."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.mae-geri",
      "japanese": "Mae Geri",
      "translation": "Front kick",
      "literal": "mae (front) + geri (kick)",
      "category": "atemi",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Chamber the knee high, snap the foot forward with the ball of the foot and rechamber quickly.",
      "key_points": [
        "Lift the knee high first, with the foot close to the support leg.",
        "Snap the lower leg forward and strike with the ball of the foot.",
        "Keep the support leg slightly bent and the guard up.",
        "Rechamber the heel to the knee and place the foot down under control."
      ],
      "mistakes": [
        "Kicking with a straight leg and no chamber.",
        "Leaning back so far that the support leg becomes unstable.",
        "Dropping the guard or the kicking foot on the way down."
      ],
      "source": {
        "title": "Mae Geri - Kyushin Ryu Jujitsu",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=88ipOGgk2IY",
        "start": 14
      },
      "hero": 3,
      "order": 20,
      "frames": [
        {
          "src": "cards/atemi.mae-geri/01.jpg",
          "phase": "Guard",
          "source_time": 14
        },
        {
          "src": "cards/atemi.mae-geri/02.jpg",
          "phase": "Chamber",
          "source_time": 16
        },
        {
          "src": "cards/atemi.mae-geri/03.jpg",
          "phase": "Kick",
          "source_time": 18
        },
        {
          "src": "cards/atemi.mae-geri/04.jpg",
          "phase": "Recover",
          "source_time": 20
        }
      ],
      "views": 1387,
      "common": 2,
      "grade_id": "5th",
      "translation_es": "Patada frontal",
      "literal_es": "mae (delante) + geri (patada)",
      "cue_es": "Recoge la rodilla alta, lanza el pie con la base de los dedos y vuelve a recoger rápido.",
      "key_points_es": [
        "Sube primero la rodilla, con el pie cerca de la pierna de apoyo.",
        "Lanza la parte inferior de la pierna y golpea con la base de los dedos del pie.",
        "Mantén la pierna de apoyo ligeramente flexionada y la guardia arriba.",
        "Vuelve a recoger el talón hacia la rodilla y baja el pie con control."
      ],
      "mistakes_es": [
        "Patear con la pierna estirada y sin recoger la rodilla.",
        "Inclinarse tanto hacia atrás que la pierna de apoyo se vuelve inestable.",
        "Bajar la guardia o dejar caer el pie de golpe al recuperar."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.oi-geri",
      "japanese": "Oi Geri",
      "translation": "Lunge / chasing kick",
      "literal": "oi (chase, lunge) + geri (kick)",
      "category": "atemi",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Step in with the lead foot, then drive the rear leg through with a front kick as the step lands.",
      "key_points": [
        "Step forward with the lead foot first and shift the weight onto it.",
        "Drive the rear knee up and kick through the target with the ball of the foot.",
        "Keep the support leg strong and the guard up.",
        "Rechamber and place the kicking foot down in front, recovering to a stable stance."
      ],
      "mistakes": [
        "Kicking before the step lands.",
        "Dropping the hands and leaving the head open.",
        "Over-committing the kick and losing balance."
      ],
      "source": {
        "title": "OI GERI (5º Kyu)",
        "channel": "emberck",
        "url": "https://www.youtube.com/watch?v=4infgnfTmh8",
        "start": 12
      },
      "hero": 3,
      "order": 21,
      "frames": [
        {
          "src": "cards/atemi.oi-geri/01.jpg",
          "phase": "Guard",
          "source_time": 12
        },
        {
          "src": "cards/atemi.oi-geri/02.jpg",
          "phase": "Chamber",
          "source_time": 13
        },
        {
          "src": "cards/atemi.oi-geri/03.jpg",
          "phase": "Kick",
          "source_time": 15
        },
        {
          "src": "cards/atemi.oi-geri/04.jpg",
          "phase": "Recover",
          "source_time": 17
        }
      ],
      "views": 6390,
      "common": 2,
      "grade_id": "5th",
      "translation_es": "Patada con paso / persecución",
      "literal_es": "oi (perseguir, avanzar) + geri (patada)",
      "cue_es": "Da un paso con el pie delantero y, al aterrizar, impulsa la pierna trasera en una patada frontal.",
      "key_points_es": [
        "Avanza primero con el pie delantero y pasa el peso sobre él.",
        "Sube la rodilla trasera y patea a través del objetivo con la base de los dedos.",
        "Mantén la pierna de apoyo firme y la guardia arriba.",
        "Recoge la pierna y apoya el pie delante, volviendo a una postura estable."
      ],
      "mistakes_es": [
        "Patear antes de que el paso aterrice.",
        "Bajar las manos y dejar la cabeza descubierta.",
        "Comprometer demasiado la patada y perder el equilibrio."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.gedan-barai",
      "japanese": "Gedan Barai",
      "translation": "Low-level sweep",
      "literal": "gedan (low level) + barai (sweep)",
      "category": "uke",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Sweep the forearm down and across the centre line to deflect a low attack.",
      "key_points": [
        "Wind up with the blocking fist at the opposite shoulder, palm facing in.",
        "Sweep the forearm down and across the body, rotating the fist outward at the end.",
        "Stop the sweep at about hip height, with the elbow slightly bent.",
        "Keep the other hand at the ribs and the weight over the front foot."
      ],
      "mistakes": [
        "Reaching too far down with a straight arm.",
        "Blocking with the hand instead of the forearm.",
        "Sweeping past the centre line and leaving the body open."
      ],
      "source": {
        "title": "GEDAN BARAI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=RXVYgIYE0hg",
        "start": 2
      },
      "hero": 3,
      "order": 22,
      "frames": [
        {
          "src": "cards/uke.gedan-barai/01.jpg",
          "phase": "Wind up",
          "source_time": 2
        },
        {
          "src": "cards/uke.gedan-barai/02.jpg",
          "phase": "Sweep",
          "source_time": 3
        },
        {
          "src": "cards/uke.gedan-barai/03.jpg",
          "phase": "Block",
          "source_time": 4
        }
      ],
      "views": 201,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Barrido bajo",
      "literal_es": "gedan (nivel bajo) + barai (barrido)",
      "cue_es": "Barre el antebrazo hacia abajo y en diagonal por la línea central para desviar un ataque bajo.",
      "key_points_es": [
        "Prepara el puño que bloquea en el hombro opuesto, con la palma hacia dentro.",
        "Barre el antebrazo hacia abajo y en diagonal por delante del cuerpo, girando el puño hacia fuera al final.",
        "Detén el barrido a la altura de la cadera, con el codo ligeramente flexionado.",
        "Mantén la otra mano en las costillas y el peso sobre el pie delantero."
      ],
      "mistakes_es": [
        "Estirar el brazo demasiado hacia abajo.",
        "Bloquear con la mano en lugar del antebrazo.",
        "Barrer más allá de la línea central y dejar el cuerpo descubierto."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.soto-uke",
      "japanese": "Soto Uke",
      "translation": "Outside block",
      "literal": "soto (outside) + uke (receive, block)",
      "category": "uke",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Sweep the forearm from inside to outside to deflect the attack away from the centre line.",
      "key_points": [
        "Wind up with the blocking fist near the opposite shoulder and the elbow bent.",
        "Sweep the forearm outward and up, rotating the fist so the back of the hand faces out.",
        "Stop with the fist at shoulder height, outside the shoulder line.",
        "Keep the elbow close to the body and the other hand at the ribs."
      ],
      "mistakes": [
        "Swinging the arm too wide so the block misses the centre.",
        "Turning the head away from the attack.",
        "Straightening the elbow and losing the forearm contact."
      ],
      "source": {
        "title": "SOTO UKE",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=8Mw0Egazbxc",
        "start": 2
      },
      "hero": 3,
      "order": 23,
      "frames": [
        {
          "src": "cards/uke.soto-uke/01.jpg",
          "phase": "Wind up",
          "source_time": 2
        },
        {
          "src": "cards/uke.soto-uke/02.jpg",
          "phase": "Block",
          "source_time": 3
        },
        {
          "src": "cards/uke.soto-uke/03.jpg",
          "phase": "Hold",
          "source_time": 4
        }
      ],
      "views": 247,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Bloqueo exterior",
      "literal_es": "soto (exterior) + uke (recibir, bloquear)",
      "cue_es": "Barre el antebrazo de dentro hacia fuera para desviar el ataque lejos de la línea central.",
      "key_points_es": [
        "Prepara el puño que bloquea cerca del hombro opuesto, con el codo flexionado.",
        "Barre el antebrazo hacia fuera y arriba, girando el puño para que el dorso de la mano mire hacia fuera.",
        "Detén el movimiento con el puño a la altura del hombro, por fuera de la línea del hombro.",
        "Mantén el codo cerca del cuerpo y la otra mano en las costillas."
      ],
      "mistakes_es": [
        "Abrir demasiado el brazo y fallar el centro.",
        "Girar la cabeza hacia otro lado.",
        "Estirar el codo y perder el contacto del antebrazo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.uchi-uke",
      "japanese": "Uchi Uke",
      "translation": "Inside block",
      "literal": "uchi (inside) + uke (receive, block)",
      "category": "uke",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Sweep the forearm from outside to inside across the centre line to deflect.",
      "key_points": [
        "Wind up with the blocking fist near the opposite shoulder.",
        "Sweep the forearm inward across the centre line, rotating the fist inward.",
        "Stop with the fist in front of the chest and the elbow in front of the ribs.",
        "Keep the other hand at the ribs and the shoulders relaxed."
      ],
      "mistakes": [
        "Blocking past the centre line so the body opens.",
        "Dropping the elbow and leaving the ribs open.",
        "Swinging the arm from the shoulder instead of the forearm."
      ],
      "source": {
        "title": "UCHI UKE",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=jLiqzXvcLYo",
        "start": 7
      },
      "hero": 3,
      "order": 24,
      "frames": [
        {
          "src": "cards/uke.uchi-uke/01.jpg",
          "phase": "Wind up",
          "source_time": 7
        },
        {
          "src": "cards/uke.uchi-uke/02.jpg",
          "phase": "Block",
          "source_time": 8
        },
        {
          "src": "cards/uke.uchi-uke/03.jpg",
          "phase": "Hold",
          "source_time": 9
        }
      ],
      "views": 246,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Bloqueo interior",
      "literal_es": "uchi (interior) + uke (recibir, bloquear)",
      "cue_es": "Barre el antebrazo de fuera hacia dentro cruzando la línea central para desviar.",
      "key_points_es": [
        "Prepara el puño que bloquea cerca del hombro opuesto.",
        "Barre el antebrazo hacia dentro cruzando la línea central, girando el puño hacia dentro.",
        "Detén el movimiento con el puño delante del pecho y el codo delante de las costillas.",
        "Mantén la otra mano en las costillas y los hombros relajados."
      ],
      "mistakes_es": [
        "Bloquear más allá de la línea central y abrir el cuerpo.",
        "Bajar el codo y dejar las costillas descubiertas.",
        "Mover el brazo desde el hombro en lugar del antebrazo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.o-soto-otoshi",
      "japanese": "O Soto Otoshi",
      "translation": "Major outer drop",
      "literal": "o (major) + soto (outside) + otoshi (drop)",
      "category": "nage",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Break uke back onto their right leg, thread your right leg behind it, and drop your hips straight down to throw them.",
      "key_points": [
        "Grip uke's left lapel with your right hand and their right sleeve with your left.",
        "Step in with your left foot and break uke's balance back and onto their right leg.",
        "Thread your right leg from outside, behind uke's right leg, hooking the back of the knee or calf.",
        "Drive that leg straight down to the mat as your hips drop and your arms pull uke down; the leg blocks, it does not sweep.",
        "Follow uke down and recover to a safe stance."
      ],
      "mistakes": [
        "Sweeping the leg across uke's leg instead of driving it straight down.",
        "Threading the leg in front of uke's leg instead of behind it.",
        "Lifting with the arms instead of dropping the hips.",
        "Stepping past uke's leg so the block lands in the wrong place."
      ],
      "source": {
        "title": "O SOTO OTOSHI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=XSIsZFoJfBY",
        "start": 16
      },
      "hero": 3,
      "order": 25,
      "frames": [
        {
          "src": "cards/nage.o-soto-otoshi/01.jpg",
          "phase": "Grip",
          "source_time": 16
        },
        {
          "src": "cards/nage.o-soto-otoshi/02.jpg",
          "phase": "Entry",
          "source_time": 17.5
        },
        {
          "src": "cards/nage.o-soto-otoshi/03.jpg",
          "phase": "Drop",
          "source_time": 18.5
        },
        {
          "src": "cards/nage.o-soto-otoshi/04.jpg",
          "phase": "Control",
          "source_time": 19.25
        }
      ],
      "views": 501,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Gran caída exterior",
      "literal_es": "o (grande) + soto (exterior) + otoshi (caída)",
      "cue_es": "Rompe el equilibrio de uke hacia atrás sobre su pierna derecha, enhebra tu pierna derecha por detrás y baja las caderas recto para lanzarlo.",
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y su manga derecha con la izquierda.",
        "Entra con el pie izquierdo y rompe el equilibrio de uke hacia atrás y sobre su pierna derecha.",
        "Enhebra tu pierna derecha desde fuera, por detrás de la pierna derecha de uke, enganchando la parte posterior de la rodilla o la pantorrilla.",
        "Clava esa pierna recta en el tapiz mientras bajas las caderas y los brazos atraen a uke hacia abajo; la pierna bloquea, no siega.",
        "Acompaña a uke en la caída y recupérate a una posición estable."
      ],
      "mistakes_es": [
        "Segar la pierna cruzada sobre la de uke en lugar de clavarla recta hacia abajo.",
        "Enhebrar la pierna por delante de la de uke en lugar de por detrás.",
        "Levantar con los brazos en lugar de bajar las caderas.",
        "Entrar pasado de la pierna de uke y que el bloqueo caiga en el sitio equivocado."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.uki-goshi",
      "japanese": "Uki Goshi",
      "translation": "Floating hip throw",
      "literal": "uki (float) + goshi (hip)",
      "category": "nage",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Wrap your arm around uke's back, pull them onto your hip, and float them over in a tight arc.",
      "key_points": [
        "Grip uke's collar with your right hand and their sleeve with your left, then slide your right arm around their back to the far side.",
        "Step in with your left foot and pivot so your hip meets uke's hip.",
        "Pull uke tight against you and lift so both their feet leave the mat; the hips do the lifting, not the arms.",
        "Turn your hips through and float uke over the hip in a tight arc, keeping them close.",
        "Follow uke down and recover to a safe stance."
      ],
      "mistakes": [
        "Standing too far away so uke never reaches the hip.",
        "Trying to lift uke with the arms instead of driving with the hips.",
        "Bending the back instead of the knees.",
        "Letting uke drift away so they clear the hip instead of rolling over it."
      ],
      "source": {
        "title": "Uki Goshi",
        "channel": "Pudsey Judo",
        "url": "https://www.youtube.com/watch?v=LkBI0uDUXBc",
        "start": 4
      },
      "hero": 3,
      "order": 26,
      "frames": [
        {
          "src": "cards/nage.uki-goshi/01.jpg",
          "phase": "Grip",
          "source_time": 4
        },
        {
          "src": "cards/nage.uki-goshi/02.jpg",
          "phase": "Entry",
          "source_time": 5
        },
        {
          "src": "cards/nage.uki-goshi/03.jpg",
          "phase": "Throw",
          "source_time": 5.5
        },
        {
          "src": "cards/nage.uki-goshi/04.jpg",
          "phase": "Finish",
          "source_time": 7
        }
      ],
      "views": 265,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Proyección de cadera flotante",
      "literal_es": "uki (flotar) + goshi (cadera)",
      "cue_es": "Envuelve la espalda de uke con el brazo, atraelo sobre tu cadera y hazlo flotar en un arco cerrado.",
      "key_points_es": [
        "Agarra la solapa de uke con la mano derecha y su manga con la izquierda, y desliza el brazo derecho alrededor de su espalda hasta el lado opuesto.",
        "Entra con el pie izquierdo y gira para que tu cadera se encuentre con la de uke.",
        "Atrae a uke pegado a ti y levántalo hasta que ambos pies dejen el tapiz; las caderas levantan, no los brazos.",
        "Gira las caderas y haz flotar a uke sobre la cadera en un arco cerrado, manteniéndolo cerca.",
        "Acompaña a uke en la caída y recupérate a una posición estable."
      ],
      "mistakes_es": [
        "Quedarse demasiado lejos y que uke nunca llegue a la cadera.",
        "Intentar levantar a uke con los brazos en lugar de impulsar con las caderas.",
        "Doblar la espalda en lugar de las rodillas.",
        "Dejar que uke se aleje y pase por fuera de la cadera en lugar de rodar sobre ella."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.koshi-guruma",
      "japanese": "Koshi Guruma",
      "translation": "Hip wheel",
      "literal": "koshi (hip) + guruma (wheel)",
      "category": "nage",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Trap uke's neck under your arm, turn your hip into them, and wheel them over the hip.",
      "key_points": [
        "Grip uke's right sleeve with your left hand and wrap your right arm around their neck, pulling their head to your right side.",
        "Step in with your left foot and pivot your hip against uke's hip.",
        "Pull uke's head and upper body tight to you so there is no space between you.",
        "Turn your hips through and wheel uke over the hip; their legs swing up and over.",
        "Follow uke down and recover to a safe stance."
      ],
      "mistakes": [
        "Leaving space between your head and uke's so they slip out.",
        "Trying to throw with the arms instead of turning the hips.",
        "Rolling uke over the shoulder instead of over the hip.",
        "Turning in too shallow so uke stays in front of you."
      ],
      "source": {
        "title": "Nage waza – koshi-guruma (judo, 4 kyu)",
        "channel": "alexxxmartart",
        "url": "https://www.youtube.com/watch?v=nIpKJzgrCxM",
        "start": 1
      },
      "hero": 3,
      "order": 27,
      "frames": [
        {
          "src": "cards/nage.koshi-guruma/01.jpg",
          "phase": "Grip",
          "source_time": 1
        },
        {
          "src": "cards/nage.koshi-guruma/02.jpg",
          "phase": "Turn",
          "source_time": 5
        },
        {
          "src": "cards/nage.koshi-guruma/03.jpg",
          "phase": "Throw",
          "source_time": 7
        },
        {
          "src": "cards/nage.koshi-guruma/04.jpg",
          "phase": "Finish",
          "source_time": 8
        }
      ],
      "views": 52414,
      "common": 2,
      "grade_id": "5th",
      "translation_es": "Rueda de cadera",
      "literal_es": "koshi (cadera) + guruma (rueda)",
      "cue_es": "Atrapa el cuello de uke bajo tu brazo, gira la cadera contra él y hazlo rodar por encima de la cadera.",
      "key_points_es": [
        "Agarra la manga derecha de uke con la mano izquierda y envuelve su cuello con el brazo derecho, atrayendo su cabeza hacia tu lado derecho.",
        "Entra con el pie izquierdo y gira la cadera contra la cadera de uke.",
        "Atrae la cabeza y el tren superior de uke pegados a ti para que no quede espacio.",
        "Gira las caderas y haz rodar a uke por encima de la cadera; sus piernas suben y pasan por encima.",
        "Acompaña a uke en la caída y recupérate a una posición estable."
      ],
      "mistakes_es": [
        "Dejar espacio entre tu cabeza y la de uke y que se escape.",
        "Intentar proyectar con los brazos en lugar de girar las caderas.",
        "Hacer rodar a uke por encima del hombro en lugar de la cadera.",
        "Girar demasiado poco y que uke se quede delante de ti."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.ikkyo",
      "japanese": "Ikkyo",
      "translation": "First teaching",
      "literal": "ikkyo (first teaching)",
      "category": "katame",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Control the elbow, then the wrist, and pin the arm down with your weight.",
      "key_points": [
        "Take uke's arm with both hands, your near hand on the elbow and your far hand on the wrist.",
        "Keep uke's arm straight and press the elbow down toward the mat.",
        "Step to uke's side and turn your body so your weight settles over the arm.",
        "Pin the arm against the mat with the elbow controlled, not just the wrist.",
        "Keep your base low and wide so uke cannot roll you over."
      ],
      "mistakes": [
        "Pushing on the wrist only and leaving the elbow free.",
        "Standing too high and using arm strength instead of body weight.",
        "Letting uke's arm bend so they can pull it back.",
        "Leaning over the arm so uke can roll you."
      ],
      "source": {
        "title": "KATATORI IKKYO",
        "channel": "Essential Aikido Kokikai",
        "url": "https://www.youtube.com/watch?v=ArUSs6ABLfU",
        "start": 7
      },
      "hero": 3,
      "order": 28,
      "frames": [
        {
          "src": "cards/katame.ikkyo/01.jpg",
          "phase": "Grip",
          "source_time": 7
        },
        {
          "src": "cards/katame.ikkyo/02.jpg",
          "phase": "Lock",
          "source_time": 8
        },
        {
          "src": "cards/katame.ikkyo/03.jpg",
          "phase": "Pin",
          "source_time": 9
        },
        {
          "src": "cards/katame.ikkyo/04.jpg",
          "phase": "Control",
          "source_time": 10
        }
      ],
      "views": 818,
      "common": 2,
      "grade_id": "5th",
      "translation_es": "Primera enseñanza",
      "literal_es": "ikkyo (primera enseñanza)",
      "cue_es": "Controla el codo, luego la muñeca, y fija el brazo contra el tapiz con tu peso.",
      "key_points_es": [
        "Toma el brazo de uke con las dos manos, la mano cercana en el codo y la lejana en la muñeca.",
        "Mantén el brazo de uke estirado y presiona el codo hacia el tapiz.",
        "Colócate al lado de uke y gira el cuerpo para que tu peso caiga sobre el brazo.",
        "Fija el brazo contra el tapiz con el codo controlado, no solo la muñeca.",
        "Mantén una base baja y ancha para que uke no pueda voltearte."
      ],
      "mistakes_es": [
        "Empujar solo la muñeca y dejar el codo libre.",
        "Estar demasiado alto y usar la fuerza de los brazos en lugar del peso del cuerpo.",
        "Dejar que el brazo de uke se doble y lo recupere.",
        "Inclinarte sobre el brazo y que uke te haga rodar."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.kote-gaeshi",
      "japanese": "Kote Gaeshi",
      "translation": "Wrist reversal",
      "literal": "kote (wrist, forearm) + gaeshi (reversal)",
      "category": "katame",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Trap the hand, twist the wrist outward, and turn uke over onto their back.",
      "key_points": [
        "Grip uke's hand with your thumb in the back of their hand and your fingers in the palm.",
        "Step back and turn your body to twist the wrist outward and down.",
        "Keep uke's arm bent so the twist goes into the wrist, not the shoulder.",
        "Guide uke down in a tight arc and keep the wrist controlled as they land.",
        "Settle your weight and keep the wrist pinned."
      ],
      "mistakes": [
        "Twisting the wrist without turning the body.",
        "Letting uke's arm straighten so the lock escapes.",
        "Jerking the wrist instead of turning smoothly.",
        "Losing the wrist as uke lands so they can escape."
      ],
      "source": {
        "title": "KOTE GAESHI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=o3BYfDInMBs",
        "start": 1
      },
      "hero": 3,
      "order": 29,
      "frames": [
        {
          "src": "cards/katame.kote-gaeshi/01.jpg",
          "phase": "Grip",
          "source_time": 1
        },
        {
          "src": "cards/katame.kote-gaeshi/02.jpg",
          "phase": "Turn",
          "source_time": 4.5
        },
        {
          "src": "cards/katame.kote-gaeshi/03.jpg",
          "phase": "Throw",
          "source_time": 5
        },
        {
          "src": "cards/katame.kote-gaeshi/04.jpg",
          "phase": "Control",
          "source_time": 7
        }
      ],
      "views": 339,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Inversión de muñeca",
      "literal_es": "kote (muñeca, antebrazo) + gaeshi (inversión)",
      "cue_es": "Atrapa la mano, gira la muñeca hacia fuera y voltea a uke de espaldas.",
      "key_points_es": [
        "Agarra la mano de uke con el pulgar en el dorso y los dedos en la palma.",
        "Retrocede y gira el cuerpo para torcer la muñeca hacia fuera y hacia abajo.",
        "Mantén el brazo de uke doblado para que el giro vaya a la muñeca y no al hombro.",
        "Guía a uke en un arco cerrado y controla la muñeca hasta que caiga.",
        "Asienta tu peso y mantén la muñeca fijada."
      ],
      "mistakes_es": [
        "Torcer la muñeca sin girar el cuerpo.",
        "Dejar que el brazo de uke se estire y se escape la luxación.",
        "Sacudir la muñeca en lugar de girar de forma fluida.",
        "Perder la muñeca al caer uke y que se escape."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.ude-gatame",
      "japanese": "Ude Gatame",
      "translation": "Arm lock",
      "literal": "ude (arm) + gatame (hold, lock)",
      "category": "katame",
      "grade": "4th kyu",
      "belt": "Orange",
      "cue": "Trap uke's arm against your body, lock the elbow, and take them down.",
      "key_points": [
        "Grip uke's wrist and pull their arm tight against your chest or ribs.",
        "Trap their hand under your arm so the arm cannot straighten.",
        "Lock the elbow against your body and turn your torso to apply pressure.",
        "Drive uke down with your legs and hips, keeping the arm pinned to your side.",
        "Follow uke to the mat and keep the elbow controlled."
      ],
      "mistakes": [
        "Applying force with the arms only.",
        "Leaving space under the elbow so the lock slips.",
        "Letting uke's arm straighten out of the trap.",
        "Standing tall instead of using the legs and hips."
      ],
      "source": {
        "title": "Ude Gatame",
        "channel": "Ronin Do",
        "url": "https://www.youtube.com/watch?v=4DYWcZIuq7U",
        "start": 0
      },
      "hero": 3,
      "order": 50,
      "frames": [
        {
          "src": "cards/katame.ude-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 0
        },
        {
          "src": "cards/katame.ude-gatame/02.jpg",
          "phase": "Lock",
          "source_time": 1
        },
        {
          "src": "cards/katame.ude-gatame/03.jpg",
          "phase": "Drop",
          "source_time": 2.5
        },
        {
          "src": "cards/katame.ude-gatame/04.jpg",
          "phase": "Control",
          "source_time": 3
        }
      ],
      "views": 1072,
      "common": 2,
      "grade_id": "4th",
      "translation_es": "Luxación de brazo",
      "literal_es": "ude (brazo) + gatame (control, luxación)",
      "cue_es": "Atrapa el brazo de uke contra tu cuerpo, bloquea el codo y llévalo al suelo.",
      "key_points_es": [
        "Agarra la muñeca de uke y atrae su brazo pegado a tu pecho o costillas.",
        "Atrapa su mano bajo tu brazo para que el brazo no se estire.",
        "Bloquea el codo contra tu cuerpo y gira el torso para aplicar presión.",
        "Lleva a uke al suelo con las piernas y las caderas, manteniendo el brazo pegado a tu costado.",
        "Acompaña a uke al tapiz y mantén el codo controlado."
      ],
      "mistakes_es": [
        "Aplicar fuerza solo con los brazos.",
        "Dejar espacio debajo del codo y que la llave se escape.",
        "Dejar que el brazo de uke se estire fuera del control.",
        "Mantenerte erguido en lugar de usar las piernas y las caderas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.kesa-gatame",
      "japanese": "Kesa Gatame",
      "translation": "Kesa position",
      "literal": "kesa (scarf) + gatame (hold)",
      "category": "osae",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "Take the basic kesa position at uke's side: hips low, the near arm clamped, the head controlled and a wide base.",
      "key_points": [
        "Sit at uke's side with your hips low and your chest over theirs.",
        "Clamp uke's near arm under your armpit, without yet settling the pin.",
        "Control the head with your far arm, keeping your elbow tight.",
        "Keep one leg forward and one back for a wide base."
      ],
      "mistakes": [
        "Sitting upright with your weight back.",
        "Leaving space between your ribs and uke's arm.",
        "Crossing the feet or narrowing the base."
      ],
      "source": {
        "title": "KESA GATAME",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=rgtk4c7jya8",
        "start": 1
      },
      "hero": 3,
      "order": 30,
      "frames": [
        {
          "src": "cards/osae.kesa-gatame/01.jpg",
          "phase": "Uke down",
          "source_time": 1
        },
        {
          "src": "cards/osae.kesa-gatame/02.jpg",
          "phase": "Entry",
          "source_time": 4
        },
        {
          "src": "cards/osae.kesa-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 8
        },
        {
          "src": "cards/osae.kesa-gatame/04.jpg",
          "phase": "Settle",
          "source_time": 10
        }
      ],
      "views": 299,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Posición kesa",
      "literal_es": "kesa (bufanda) + gatame (inmovilización)",
      "cue_es": "Toma la posición kesa básica al costado de uke: caderas bajas, el brazo cercano atrapado, la cabeza controlada y una base ancha.",
      "key_points_es": [
        "Siéntate al costado de uke con las caderas bajas y el pecho sobre el suyo.",
        "Atrapa el brazo cercano de uke bajo tu axila, sin cerrar todavía la inmovilización.",
        "Controla la cabeza con el brazo lejano, con el codo pegado.",
        "Mantén una pierna adelante y otra atrás para una base ancha."
      ],
      "mistakes_es": [
        "Sentarte erguido con el peso atrás.",
        "Dejar espacio entre tus costillas y el brazo de uke.",
        "Cruzar los pies o estrechar la base."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.kami-shiho-gatame",
      "japanese": "Kami Shiho Gatame",
      "translation": "Upper four-corner hold",
      "literal": "kami (upper) + shiho (four directions) + gatame (hold)",
      "category": "osae",
      "grade": "4th kyu",
      "belt": "Orange",
      "cue": "Sit at uke's head, spread your legs wide, and hook your arms under their shoulders.",
      "key_points": [
        "Kneel or sit at uke's head with your legs spread wide and your toes on the mat.",
        "Slide both arms under uke's upper arms from the outside.",
        "Grip uke's belt or collar to stop them turning away.",
        "Lower your chest onto uke's chest and keep your head low beside theirs.",
        "Keep your hips heavy and your legs wide to smother the bridge."
      ],
      "mistakes": [
        "Sitting too high so uke can bridge and turn.",
        "Leaving your arms loose so uke slips a shoulder free.",
        "Keeping your legs narrow so uke rolls you to the side.",
        "Raising your head and giving uke room to grab it."
      ],
      "source": {
        "title": "KAMI SHIHO GATAME",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=CJ-hr7LhFo4",
        "start": 2
      },
      "hero": 3,
      "order": 55,
      "frames": [
        {
          "src": "cards/osae.kami-shiho-gatame/01.jpg",
          "phase": "Approach",
          "source_time": 2
        },
        {
          "src": "cards/osae.kami-shiho-gatame/02.jpg",
          "phase": "Grip",
          "source_time": 6
        },
        {
          "src": "cards/osae.kami-shiho-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 10
        },
        {
          "src": "cards/osae.kami-shiho-gatame/04.jpg",
          "phase": "Settle",
          "source_time": 12
        }
      ],
      "views": 408,
      "common": 1,
      "grade_id": "4th",
      "translation_es": "Inmovilización superior en cuatro direcciones",
      "literal_es": "kami (superior) + shiho (cuatro direcciones) + gatame (inmovilización)",
      "cue_es": "Siéntate a la cabeza de uke, abre bien las piernas y engancha los brazos bajo sus hombros.",
      "key_points_es": [
        "Arrodíllate o siéntate a la cabeza de uke con las piernas bien abiertas y los dedos de los pies en el tapiz.",
        "Desliza ambos brazos bajo los brazos de uke desde fuera.",
        "Agarra el cinturón o la solapa de uke para evitar que gire.",
        "Baja el pecho sobre el pecho de uke y mantén la cabeza baja junto a la suya.",
        "Mantén las caderas pesadas y las piernas abiertas para ahogar el puente."
      ],
      "mistakes_es": [
        "Sentarte demasiado alto y que uke haga puente y gire.",
        "Dejar los brazos sueltos y que uke libere un hombro.",
        "Mantener las piernas estrechas y que uke te haga rodar de lado.",
        "Levantar la cabeza y darle a uke espacio para agarrarla."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.yoko-shiho-gatame",
      "japanese": "Yoko Shiho Gatame",
      "translation": "Side four-corner hold",
      "literal": "yoko (side) + shiho (four directions) + gatame (hold)",
      "category": "osae",
      "grade": "4th kyu",
      "belt": "Orange",
      "cue": "Lie across uke's chest from the side, trap their near arm, and spread your legs.",
      "key_points": [
        "Lie on your side across uke's chest with your hip against their ribs.",
        "Trap uke's near arm under your body or pin it against your side.",
        "Wrap your near arm under uke's head or far shoulder to stop them turning.",
        "Spread your legs wide, one forward and one back, with your toes on the mat.",
        "Keep your chest on uke's chest and your hips low."
      ],
      "mistakes": [
        "Lying too high so uke can bridge you over.",
        "Leaving the near arm free so uke turns into you.",
        "Keeping your legs together so uke rolls you sideways.",
        "Lifting your hips and losing contact with uke's chest."
      ],
      "source": {
        "title": "YOKO SHIHO GATAME",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=LQXFeaud4BU",
        "start": 2
      },
      "hero": 3,
      "order": 56,
      "frames": [
        {
          "src": "cards/osae.yoko-shiho-gatame/01.jpg",
          "phase": "Kneel",
          "source_time": 2
        },
        {
          "src": "cards/osae.yoko-shiho-gatame/02.jpg",
          "phase": "Entry",
          "source_time": 4
        },
        {
          "src": "cards/osae.yoko-shiho-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 8
        },
        {
          "src": "cards/osae.yoko-shiho-gatame/04.jpg",
          "phase": "Settle",
          "source_time": 10
        }
      ],
      "views": 460,
      "common": 1,
      "grade_id": "4th",
      "translation_es": "Inmovilización lateral en cuatro direcciones",
      "literal_es": "yoko (lado) + shiho (cuatro direcciones) + gatame (inmovilización)",
      "cue_es": "Acuéstate de lado sobre el pecho de uke, atrapa su brazo cercano y abre las piernas.",
      "key_points_es": [
        "Acuéstate de lado sobre el pecho de uke con la cadera contra sus costillas.",
        "Atrapa el brazo cercano de uke bajo tu cuerpo o fíjalo contra tu costado.",
        "Rodea con tu brazo cercano la cabeza o el hombro lejano de uke para evitar que gire.",
        "Abre las piernas, una adelante y otra atrás, con los dedos de los pies en el tapiz.",
        "Mantén el pecho sobre el pecho de uke y las caderas bajas."
      ],
      "mistakes_es": [
        "Acostarte demasiado alto y que uke te levante con el puente.",
        "Dejar libre el brazo cercano y que uke gire hacia ti.",
        "Mantener las piernas juntas y que uke te haga rodar de lado.",
        "Levantar las caderas y perder el contacto con el pecho de uke."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.tate-shiho-gatame",
      "japanese": "Tate Shiho Gatame",
      "translation": "Lengthwise four-corner hold",
      "literal": "tate (lengthwise, vertical) + shiho (four directions) + gatame (hold)",
      "category": "osae",
      "grade": "4th kyu",
      "belt": "Orange",
      "cue": "Lie chest to chest along uke, hook their shoulders, and spread your legs for base.",
      "key_points": [
        "Lie on top of uke chest to chest with your head beside theirs.",
        "Slide both arms under uke's shoulders and press your elbows to the mat.",
        "Squeeze your knees against uke's hips and spread your feet wide.",
        "Keep your hips heavy and your head low to stop the bridge.",
        "Hold the shoulders pinned so uke cannot turn to either side."
      ],
      "mistakes": [
        "Lying too high on uke's chest so they can bridge.",
        "Letting your elbows come off the mat so uke turns.",
        "Keeping your legs loose so uke escapes the straddle.",
        "Raising your head and letting uke grab it."
      ],
      "source": {
        "title": "TATE SHIHO GATAME",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=4gDQb4kbqao",
        "start": 2
      },
      "hero": 3,
      "order": 57,
      "frames": [
        {
          "src": "cards/osae.tate-shiho-gatame/01.jpg",
          "phase": "Kneel",
          "source_time": 2
        },
        {
          "src": "cards/osae.tate-shiho-gatame/02.jpg",
          "phase": "Settle",
          "source_time": 5
        },
        {
          "src": "cards/osae.tate-shiho-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 10
        },
        {
          "src": "cards/osae.tate-shiho-gatame/04.jpg",
          "phase": "Control",
          "source_time": 12
        }
      ],
      "views": 5655,
      "common": 1,
      "grade_id": "4th",
      "translation_es": "Inmovilización longitudinal en cuatro direcciones",
      "literal_es": "tate (vertical, longitudinal) + shiho (cuatro direcciones) + gatame (inmovilización)",
      "cue_es": "Acuéstate pecho contra pecho sobre uke, engancha sus hombros y abre las piernas para tener base.",
      "key_points_es": [
        "Acuéstate boca abajo sobre uke, pecho contra pecho, con la cabeza junto a la suya.",
        "Desliza ambos brazos bajo los hombros de uke y presiona los codos contra el tapiz.",
        "Aprieta las rodillas contra las caderas de uke y abre bien los pies.",
        "Mantén las caderas pesadas y la cabeza baja para frenar el puente.",
        "Fija los hombros para que uke no pueda girar hacia ningún lado."
      ],
      "mistakes_es": [
        "Acostarte demasiado alto sobre el pecho de uke y que haga puente.",
        "Dejar que los codos se levanten del tapiz y que uke gire.",
        "Mantener las piernas sueltas y que uke escape de la montada.",
        "Levantar la cabeza y dejar que uke la agarre."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.tsuki-jitsu-no-kata",
      "japanese": "Tsuki Jitsu no Kata",
      "translation": "Form of the thrusting art",
      "literal": "tsuki (thrust) + jitsu (art, technique) + no (of) + kata (form)",
      "category": "kata",
      "grade": "5th kyu",
      "belt": "Yellow",
      "cue": "A pre-arranged two-person form built around thrusting attacks and defences. It is demonstrated as a pre-arranged set; this atlas does not enumerate its steps.",
      "key_points": [
        "From the guard, the attacker steps in and drives a straight right-hand thrust to the chest; the defender parries it off the centre line.",
        "The attacker repeats with a straight right-hand thrust to the face; the defender slips or blocks it.",
        "The attacker closes the gap and locks an arm around the neck, pulling the head down into a clinch.",
        "The defender breaks the clinch and both return to the guard."
      ],
      "mistakes": [
        "Stopping the thrust short of the chest or face so the strike never lands.",
        "Reaching for the neck from too far out, so the clinch is telegraphed and misses.",
        "Leaving the head upright in the clinch instead of pulling it down and controlling it."
      ],
      "source": {
        "title": "TSUKI JITSU NO KATA",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=Xp6CwU3AY24",
        "start": 10
      },
      "hero": 4,
      "order": 31,
      "frames": [
        {
          "src": "cards/kata.tsuki-jitsu-no-kata/01.jpg",
          "phase": "Start",
          "source_time": 10
        },
        {
          "src": "cards/kata.tsuki-jitsu-no-kata/02.jpg",
          "phase": "First thrust",
          "source_time": 18
        },
        {
          "src": "cards/kata.tsuki-jitsu-no-kata/03.jpg",
          "phase": "Sequence 1",
          "source_time": 30
        },
        {
          "src": "cards/kata.tsuki-jitsu-no-kata/04.jpg",
          "phase": "Second thrust",
          "source_time": 48
        },
        {
          "src": "cards/kata.tsuki-jitsu-no-kata/05.jpg",
          "phase": "Sequence 2",
          "source_time": 66
        },
        {
          "src": "cards/kata.tsuki-jitsu-no-kata/06.jpg",
          "phase": "Finish",
          "source_time": 94
        }
      ],
      "views": 481,
      "common": 1,
      "grade_id": "5th",
      "translation_es": "Forma del arte del golpe recto",
      "literal_es": "tsuki (golpe recto) + jitsu (arte) + no (de) + kata (forma)",
      "cue_es": "Forma a dos personas basada en ataques de estocada y sus defensas. Se demuestra como una serie preestablecida; este atlas no enumera sus pasos.",
      "key_points_es": [
        "Desde la guardia, el atacante entra y lanza una estocada recta con la derecha al pecho; el defensor la desvía fuera de la línea central.",
        "El atacante repite con una estocada recta con la derecha a la cara; el defensor la esquiva o la bloquea.",
        "El atacante cierra la distancia y engancha un brazo alrededor del cuello, atrayendo la cabeza hacia abajo en un clinch.",
        "El defensor se libera del clinch y ambos vuelven a la guardia."
      ],
      "mistakes_es": [
        "Detener la estocada antes de llegar al pecho o a la cara, de modo que el golpe no impacta.",
        "Buscar el cuello desde demasiado lejos, de modo que el clinch se anticipa y falla.",
        "Dejar la cabeza erguida en el clinch en lugar de atraerla hacia abajo y controlarla."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.kokutsu-dachi",
      "japanese": "Kokutsu Dachi",
      "translation": "Back stance",
      "translation_es": "Postura atrasada",
      "literal": "kokutsu (back) + dachi (stance)",
      "literal_es": "kokutsu (atrás) + dachi (postura)",
      "category": "kihon",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Weight 70% on the rear leg and 30% on the front, hips at 45 degrees, with the rear foot turned out about 45 degrees.",
      "cue_es": "70% del peso en la pierna trasera y 30% en la delantera, con las caderas a 45 grados y el pie trasero girado hacia fuera unos 45 grados.",
      "common": 2,
      "source": {
        "title": "Kokutsu Dachi",
        "channel": "TRAIN JKA",
        "url": "https://www.youtube.com/watch?v=LDpDRj2o9qM",
        "start": 3.72
      },
      "frames": [
        {
          "src": "cards/kihon.kokutsu-dachi/01.jpg",
          "phase": "Stance",
          "source_time": 3.72
        },
        {
          "src": "cards/kihon.kokutsu-dachi/02.jpg",
          "phase": "Move",
          "source_time": 15.5
        },
        {
          "src": "cards/kihon.kokutsu-dachi/03.jpg",
          "phase": "Return",
          "source_time": 27.28
        }
      ],
      "order": 32,
      "hero": 2,
      "views": 2120,
      "key_points": [
        "Step back into a long stance with the front foot pointing forward and the rear foot turned out about 45 degrees, heels in line.",
        "Bend the rear knee over the rear toes and keep the front knee slightly bent over the front foot.",
        "Keep the back straight and the hips at about 45 degrees to the front.",
        "Settle the weight on the rear leg, hold the stance, then step back to natural stance."
      ],
      "key_points_es": [
        "Da un paso atrás a una posición larga con el pie delantero apuntando al frente y el trasero girado hacia fuera unos 45 grados, con los talones alineados.",
        "Flexiona la rodilla trasera sobre los dedos del pie trasero y mantén la delantera ligeramente flexionada sobre el pie delantero.",
        "Mantén la espalda recta y las caderas a unos 45 grados respecto al frente.",
        "Asienta el peso en la pierna trasera, sostén la posición y vuelve a la posición natural."
      ],
      "mistakes": [
        "Sitting too low and losing mobility.",
        "Letting the front knee collapse inward.",
        "Leaning the torso forward over the front leg."
      ],
      "mistakes_es": [
        "Bajar demasiado y perder movilidad.",
        "Dejar que la rodilla delantera se hunda hacia dentro.",
        "Inclinar el torso hacia delante sobre la pierna delantera."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.heiko-dachi",
      "japanese": "Heiko Dachi",
      "translation": "Parallel stance",
      "translation_es": "Postura paralela",
      "literal": "heiko (parallel) + dachi (stance)",
      "literal_es": "heiko (paralelo) + dachi (postura)",
      "category": "kihon",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Stand with the feet parallel at shoulder width and the weight even over both feet.",
      "cue_es": "Colócate con los pies paralelos a la anchura de los hombros y el peso repartido por igual.",
      "common": 2,
      "source": {
        "title": "Heiko Dachi",
        "channel": "Blind Sensei",
        "url": "https://www.youtube.com/watch?v=xNfoJm6woVY",
        "start": 6.48
      },
      "frames": [
        {
          "src": "cards/kihon.heiko-dachi/01.jpg",
          "phase": "Stance"
        }
      ],
      "order": 33,
      "hero": 1,
      "views": 734,
      "key_points": [
        "Place the feet parallel at about shoulder width.",
        "Keep the knees soft and the hips level.",
        "Stand tall with the back straight and the arms relaxed at the sides.",
        "Hold the stance without shifting the weight, then return to natural stance."
      ],
      "key_points_es": [
        "Coloca los pies paralelos a la anchura de los hombros.",
        "Mantén las rodillas blandas y las caderas niveladas.",
        "Mantente erguido con la espalda recta y los brazos relajados a los lados.",
        "Sostén la posición sin desplazar el peso y vuelve a la posición natural."
      ],
      "mistakes": [
        "Locking the knees and leaning back.",
        "Turning the feet out so the stance is no longer parallel.",
        "Standing with the weight on one leg."
      ],
      "mistakes_es": [
        "Bloquear las rodillas y echarse atrás.",
        "Girar los pies hacia fuera y que la posición deje de ser paralela.",
        "Quedarse con el peso sobre una sola pierna."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.ushiro-mawari-ukemi",
      "japanese": "Ushiro Mawari Ukemi",
      "translation": "Backward rolling breakfall",
      "translation_es": "Caída hacia atrás rodando",
      "literal": "ushiro (back) + mawari (rolling) + ukemi (breakfall)",
      "literal_es": "ushiro (atrás) + mawari (rodando) + ukemi (caída)",
      "category": "kihon",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Sit with the chin tucked, reach back with your right arm and roll backward over your right shoulder, slapping the mat with your left arm as your back contacts the ground.",
      "cue_es": "Siéntate con la barbilla recogida, lleva el brazo derecho atrás, rueda hacia atrás sobre el hombro derecho y golpea el tatami con el brazo izquierdo al contactar la espalda con el suelo.",
      "common": 2,
      "source": {
        "title": "Ushiro Mawari Ukemi",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=itv21085LTk",
        "start": 16.8
      },
      "frames": [
        {
          "src": "cards/kihon.ushiro-mawari-ukemi/01.jpg",
          "phase": "Stance",
          "source_time": 16.8
        },
        {
          "src": "cards/kihon.ushiro-mawari-ukemi/02.jpg",
          "phase": "Sit back",
          "source_time": 18.3
        },
        {
          "src": "cards/kihon.ushiro-mawari-ukemi/03.jpg",
          "phase": "Roll",
          "source_time": 20.3
        },
        {
          "src": "cards/kihon.ushiro-mawari-ukemi/04.jpg",
          "phase": "Recover",
          "source_time": 23.8
        }
      ],
      "order": 34,
      "hero": 2,
      "views": 104791,
      "key_points": [
        "Sit or squat with the chin tucked to the chest and reach back with your right arm.",
        "Roll backward over your right shoulder, not over the head, keeping the body rounded.",
        "Slap the mat with your left arm as your back contacts the ground, then continue the roll.",
        "Come up onto your feet in a stable stance."
      ],
      "key_points_es": [
        "Siéntate o agáchate con la barbilla recogida hacia el pecho y lleva el brazo derecho atrás.",
        "Rueda hacia atrás sobre el hombro derecho, no sobre la cabeza, manteniendo el cuerpo redondeado.",
        "Golpea el tatami con el brazo izquierdo al contactar la espalda y continúa el giro.",
        "Levántate sobre los pies en una posición estable."
      ],
      "mistakes": [
        "Rolling straight over the head.",
        "Landing flat on the back instead of rolling diagonally over the shoulder.",
        "Reaching the arm back too late and hitting the mat with the elbow."
      ],
      "mistakes_es": [
        "Rodar directamente sobre la cabeza.",
        "Caer plano sobre la espalda en lugar de rodar en diagonal sobre el hombro.",
        "Llevar el brazo atrás demasiado tarde y golpear el tatami con el codo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.yoko-mawari-ukemi",
      "japanese": "Yoko Mawari Ukemi",
      "translation": "Sideways rolling breakfall",
      "translation_es": "Caída lateral rodando",
      "literal": "yoko (side) + mawari (rolling) + ukemi (breakfall)",
      "literal_es": "yoko (lateral) + mawari (rodando) + ukemi (caída)",
      "category": "kihon",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Step in and reach across with your right arm, roll diagonally over your left shoulder and slap the mat with your right arm.",
      "cue_es": "Entra y lleva el brazo derecho cruzado por delante del cuerpo, rueda en diagonal sobre el hombro izquierdo y golpea el tatami con el brazo derecho.",
      "common": 2,
      "source": {
        "title": "Yoko Mawari Ukemi",
        "channel": "Junsei Ryu",
        "url": "https://www.youtube.com/watch?v=L6bG-jwB4bM",
        "start": 7.5
      },
      "frames": [
        {
          "src": "cards/kihon.yoko-mawari-ukemi/01.jpg",
          "phase": "Stance",
          "source_time": 7.5
        },
        {
          "src": "cards/kihon.yoko-mawari-ukemi/02.jpg",
          "phase": "Turn",
          "source_time": 8.5
        },
        {
          "src": "cards/kihon.yoko-mawari-ukemi/03.jpg",
          "phase": "Land",
          "source_time": 9.5
        }
      ],
      "order": 35,
      "hero": 2,
      "views": 957,
      "key_points": [
        "Stand sideways and step into the roll with your right arm reaching across your body.",
        "Roll diagonally over your left shoulder and across the back, keeping the head tucked.",
        "Land on the side of your body, not flat on the back.",
        "Slap the mat with your right arm and come up to a stable stance."
      ],
      "key_points_es": [
        "Colócate de lado y entra en el giro con el brazo derecho cruzado por delante del cuerpo.",
        "Rueda en diagonal sobre el hombro izquierdo y a lo largo de la espalda, manteniendo la cabeza recogida.",
        "Aterriza sobre el costado del cuerpo, no plano sobre la espalda.",
        "Golpea el tatami con el brazo derecho y levántate en una posición estable."
      ],
      "mistakes": [
        "Rolling straight over the back and landing flat.",
        "Landing on the head or neck.",
        "Keeping the slapping arm rigid instead of letting it slap."
      ],
      "mistakes_es": [
        "Rodar directamente sobre la espalda y caer plano.",
        "Aterrizar sobre la cabeza o el cuello.",
        "Mantener el brazo que golpea rígido en lugar de dejar que golpee."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.uraken",
      "japanese": "Uraken",
      "translation": "Backfist",
      "translation_es": "Puñetazo del revés",
      "literal": "ura (back) + ken (fist)",
      "literal_es": "ura (revés) + ken (puño)",
      "category": "atemi",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Snap the back of the fist out from the shoulder and retract it to guard before the arm straightens.",
      "cue_es": "Lanza el dorso del puño desde el hombro y recógelo a la guardia antes de estirar el brazo.",
      "common": 2,
      "source": {
        "title": "Uraken",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=2GnjXiXHdDY",
        "start": 3.3
      },
      "frames": [
        {
          "src": "cards/atemi.uraken/01.jpg",
          "phase": "Guard",
          "source_time": 3.3
        },
        {
          "src": "cards/atemi.uraken/02.jpg",
          "phase": "Chamber",
          "source_time": 13.1
        },
        {
          "src": "cards/atemi.uraken/03.jpg",
          "phase": "Strike",
          "source_time": 23
        },
        {
          "src": "cards/atemi.uraken/04.jpg",
          "phase": "Retract",
          "source_time": 32.8
        }
      ],
      "order": 37,
      "hero": 2,
      "views": 276,
      "key_points": [
        "Start from guard with the striking fist near the opposite shoulder and the elbow bent.",
        "Whip the fist outward so the back of the knuckles leads and the elbow stays as the hinge.",
        "Turn the hips into the strike and keep the non-striking hand at face height.",
        "Retract the arm as fast as it went out and reset the guard."
      ],
      "key_points_es": [
        "Parte de la guardia con el puño que golpea cerca del hombro contrario y el codo flexionado.",
        "Latiga el puño hacia fuera de modo que guíen los nudillos del dorso y el codo quede como bisagra.",
        "Gira las caderas hacia el golpe y mantén la mano que no golpea a la altura de la cara.",
        "Recoge el brazo tan rápido como salió y recompón la guardia."
      ],
      "mistakes": [
        "Swinging the whole arm from the shoulder so the strike becomes a wide hook.",
        "Straightening the elbow, which kills the snap.",
        "Dropping the other hand and leaving the face open."
      ],
      "mistakes_es": [
        "Balancear todo el brazo desde el hombro, con lo que el golpe se convierte en un gancho amplio.",
        "Estirar el codo, lo que mata el latigazo.",
        "Bajar la otra mano y dejar la cara descubierta."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.empi",
      "japanese": "Empi",
      "translation": "Elbow strike",
      "translation_es": "Golpe con el codo",
      "literal": "empi (elbow)",
      "literal_es": "empi (codo)",
      "category": "atemi",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Drive the point of the elbow through the target along the line of the body, turning the hips into it.",
      "cue_es": "Clava la punta del codo en el objetivo siguiendo la línea del cuerpo y girando las caderas.",
      "common": 2,
      "source": {
        "title": "Empi",
        "channel": "Jukido Academy",
        "url": "https://www.youtube.com/watch?v=bkBjHwBMtNA",
        "start": 1.8
      },
      "frames": [
        {
          "src": "cards/atemi.empi/01.jpg",
          "phase": "Guard",
          "source_time": 1.8
        },
        {
          "src": "cards/atemi.empi/02.jpg",
          "phase": "Chamber",
          "source_time": 5.6
        },
        {
          "src": "cards/atemi.empi/03.jpg",
          "phase": "Strike",
          "source_time": 9.4
        },
        {
          "src": "cards/atemi.empi/04.jpg",
          "phase": "Retract",
          "source_time": 13.2
        }
      ],
      "order": 38,
      "hero": 2,
      "views": 821,
      "key_points": [
        "Close the distance and bring the striking elbow in front of the ribs.",
        "Turn the hips and shoulder into the target so the elbow travels on a short line.",
        "Strike with the tip of the elbow and keep the fist against the chest.",
        "Recover to guard with the other hand still up."
      ],
      "key_points_es": [
        "Acorta la distancia y lleva el codo que golpea delante de las costillas.",
        "Gira las caderas y el hombro hacia el objetivo para que el codo recorra una línea corta.",
        "Golpea con la punta del codo y mantén el puño contra el pecho.",
        "Vuelve a la guardia con la otra mano todavía arriba."
      ],
      "mistakes": [
        "Swinging the elbow wide so it becomes a hook instead of a short strike.",
        "Leaving the hips still and pushing with the arm only.",
        "Opening the guard after the impact."
      ],
      "mistakes_es": [
        "Abrir el codo en exceso, con lo que se convierte en un gancho y no en un golpe corto.",
        "Dejar las caderas quietas y empujar solo con el brazo.",
        "Abrir la guardia después del impacto."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.hiza-geri",
      "japanese": "Hiza Geri",
      "translation": "Knee kick",
      "translation_es": "Golpe con la rodilla",
      "literal": "hiza (knee) + geri (kick)",
      "literal_es": "hiza (rodilla) + geri (patada)",
      "category": "atemi",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Pull uke's neck down and drive the knee straight up through the target.",
      "cue_es": "Baja la nuca de uke y clava la rodilla de abajo arriba atravesando el objetivo.",
      "common": 2,
      "source": {
        "title": "Hiza Geri",
        "channel": "National Karate Kobudo Federation",
        "url": "https://www.youtube.com/watch?v=JA8uIeC5prQ",
        "start": 9.2
      },
      "frames": [
        {
          "src": "cards/atemi.hiza-geri/01.jpg",
          "phase": "Guard",
          "source_time": 9.2
        },
        {
          "src": "cards/atemi.hiza-geri/02.jpg",
          "phase": "Pull",
          "source_time": 10
        },
        {
          "src": "cards/atemi.hiza-geri/03.jpg",
          "phase": "Strike",
          "source_time": 10.62
        },
        {
          "src": "cards/atemi.hiza-geri/04.jpg",
          "phase": "Retract",
          "source_time": 11.3
        }
      ],
      "order": 39,
      "hero": 2,
      "views": 573,
      "key_points": [
        "Grip the collar or neck and pull uke's head down to load the strike.",
        "Step the support foot close and turn the hip so the knee points at the target.",
        "Drive the knee up through the target, using the hip and the pull of the arms.",
        "Set the foot down under control and re-form the guard."
      ],
      "key_points_es": [
        "Agarra el cuello o la solapa y baja la cabeza de uke para cargar el golpe.",
        "Acerca el pie de apoyo y gira la cadera para que la rodilla apunte al objetivo.",
        "Clava la rodilla de abajo arriba, usando la cadera y el tirón de los brazos.",
        "Apoya el pie con control y recompón la guardia."
      ],
      "mistakes": [
        "Lifting the knee without pulling uke down, so the strike has no force.",
        "Leaning back and losing balance on the support leg.",
        "Dropping uke's neck before the knee connects."
      ],
      "mistakes_es": [
        "Subir la rodilla sin bajar a uke, con lo que el golpe no tiene fuerza.",
        "Echarse atrás y perder el equilibrio sobre la pierna de apoyo.",
        "Soltar el cuello de uke antes de que conecte la rodilla."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.yoko-geri",
      "japanese": "Yoko Geri",
      "translation": "Side kick",
      "translation_es": "Patada lateral",
      "literal": "yoko (side) + geri (kick)",
      "literal_es": "yoko (lateral) + geri (patada)",
      "category": "atemi",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Chamber the knee across the body and drive the blade of the foot sideways into the target.",
      "cue_es": "Carga la rodilla cruzada y clava el canto del pie de lado en el objetivo.",
      "common": 2,
      "source": {
        "title": "Yoko Geri",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=2NAXvWQmceU",
        "start": 20.8
      },
      "frames": [
        {
          "src": "cards/atemi.yoko-geri/01.jpg",
          "phase": "Guard",
          "source_time": 20.8
        },
        {
          "src": "cards/atemi.yoko-geri/02.jpg",
          "phase": "Chamber",
          "source_time": 21.4
        },
        {
          "src": "cards/atemi.yoko-geri/03.jpg",
          "phase": "Strike",
          "source_time": 21.6
        },
        {
          "src": "cards/atemi.yoko-geri/04.jpg",
          "phase": "Retract",
          "source_time": 21.8
        }
      ],
      "order": 40,
      "hero": 2,
      "views": 2819,
      "key_points": [
        "Turn the support foot and lift the knee across the centre line to chamber.",
        "Point the blade of the foot at the target and keep the guard up.",
        "Extend the leg sideways from the hip and snap the foot into the target.",
        "Rechamber the knee before setting the foot down."
      ],
      "key_points_es": [
        "Gira el pie de apoyo y sube la rodilla cruzada sobre la línea central para cargar.",
        "Apunta el canto del pie al objetivo y mantén la guardia arriba.",
        "Extiende la pierna de lado desde la cadera y latiga el pie contra el objetivo.",
        "Vuelve a cargar la rodilla antes de apoyar el pie."
      ],
      "mistakes": [
        "Kicking with the toes instead of the blade of the foot.",
        "Leaning away from the target and losing the support-leg base.",
        "Swinging the leg from the hip without chambering the knee."
      ],
      "mistakes_es": [
        "Golpear con los dedos en lugar del canto del pie.",
        "Inclinarse lejos del objetivo y perder la base de la pierna de apoyo.",
        "Balancear la pierna desde la cadera sin cargar la rodilla."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.mawashi-geri",
      "japanese": "Mawashi Geri",
      "translation": "Roundhouse kick",
      "translation_es": "Patada circular",
      "literal": "mawashi (circular) + geri (kick)",
      "literal_es": "mawashi (circular) + geri (patada)",
      "category": "atemi",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Whip the leg around from the hip and strike across the target with the ball of the foot.",
      "cue_es": "Latiga la pierna en arco desde la cadera y golpea de través con la bola del pie.",
      "common": 2,
      "source": {
        "title": "Mawashi Geri",
        "channel": "The Phoenix Way",
        "url": "https://www.youtube.com/watch?v=2A8pN3Kic1E",
        "start": 31.95
      },
      "frames": [
        {
          "src": "cards/atemi.mawashi-geri/01.jpg",
          "phase": "Guard",
          "source_time": 31.95
        },
        {
          "src": "cards/atemi.mawashi-geri/02.jpg",
          "phase": "Turn",
          "source_time": 32.15
        },
        {
          "src": "cards/atemi.mawashi-geri/03.jpg",
          "phase": "Strike",
          "source_time": 32.35
        },
        {
          "src": "cards/atemi.mawashi-geri/04.jpg",
          "phase": "Retract",
          "source_time": 32.55
        }
      ],
      "order": 41,
      "hero": 2,
      "views": 14087,
      "key_points": [
        "Pivot the support foot and lift the knee to the side to chamber the round kick.",
        "Rotate the hips through so the leg travels in a horizontal arc.",
        "Strike across the target with the ball of the foot and keep the guard up.",
        "Rechamber the knee and set the foot down under control."
      ],
      "key_points_es": [
        "Gira el pie de apoyo y sube la rodilla al lado para cargar la patada circular.",
        "Rota las caderas para que la pierna recorra un arco horizontal.",
        "Golpea de través con la bola del pie y mantén la guardia arriba.",
        "Vuelve a cargar la rodilla y apoya el pie con control."
      ],
      "mistakes": [
        "Kicking with a straight leg so the arc comes from the hip only.",
        "Leaning back and letting the support leg drift.",
        "Dropping the guard as the leg swings through."
      ],
      "mistakes_es": [
        "Patear con la pierna estirada, con lo que el arco sale solo de la cadera.",
        "Echarse atrás y dejar que la pierna de apoyo se desplace.",
        "Bajar la guardia mientras la pierna pasa."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.jodan-uke",
      "japanese": "Jodan Uke",
      "translation": "High block",
      "translation_es": "Bloqueo alto",
      "literal": "jodan (upper) + uke (block)",
      "literal_es": "jodan (alto) + uke (bloqueo)",
      "category": "uke",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "From guard, sweep the forearm up and across until it finishes above the forehead, turning the forearm outward and keeping the elbow in front of the face.",
      "cue_es": "Desde la guardia, barre el antebrazo hacia arriba y de través hasta terminar por encima de la frente, girando el antebrazo hacia fuera y manteniendo el codo delante de la cara.",
      "common": 2,
      "source": {
        "title": "Karate Kyokushin - Jodan uke - Kapocs Sportprogram",
        "channel": "KAPOCS Sportprogram",
        "url": "https://www.youtube.com/watch?v=tRgtl4r1jZw",
        "start": 4.4
      },
      "frames": [
        {
          "src": "cards/uke.jodan-uke/01.jpg",
          "phase": "Sweep",
          "source_time": 4.6
        },
        {
          "src": "cards/uke.jodan-uke/02.jpg",
          "phase": "Block",
          "source_time": 5
        },
        {
          "src": "cards/uke.jodan-uke/03.jpg",
          "phase": "Return",
          "source_time": 8
        }
      ],
      "order": 42,
      "hero": 2,
      "views": 96,
      "key_points": [
        "Start from guard with the blocking forearm low and the fist near the opposite shoulder.",
        "Sweep the forearm up and across so it finishes above the head.",
        "Turn the forearm outward as it rises and keep the elbow in front of the face.",
        "Return to guard with the other hand still up."
      ],
      "key_points_es": [
        "Parte de la guardia con el antebrazo que bloquea bajo y el puño cerca del hombro contrario.",
        "Barre el antebrazo hacia arriba y de través para que termine por encima de la cabeza.",
        "Gira el antebrazo hacia fuera mientras sube y mantén el codo delante de la cara.",
        "Vuelve a la guardia con la otra mano todavía arriba."
      ],
      "mistakes": [
        "Blocking too wide and leaving the head open.",
        "Leaning away from the attack instead of meeting it.",
        "Dropping the blocking arm after the deflection."
      ],
      "mistakes_es": [
        "Bloquear demasiado abierto y dejar la cabeza descubierta.",
        "Inclinarse lejos del ataque en lugar de salir a su encuentro.",
        "Bajar el brazo que bloquea tras la desviación."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.nagashi-uke",
      "japanese": "Nagashi Uke",
      "translation": "Sweeping block",
      "translation_es": "Bloqueo de barrido",
      "literal": "nagashi (sweeping) + uke (block)",
      "literal_es": "nagashi (barrido) + uke (bloqueo)",
      "category": "uke",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Deflect the attack across the body with a flowing forearm and a turn of the hips.",
      "cue_es": "Desvía el ataque de través del cuerpo con un antebrazo fluido y un giro de caderas.",
      "common": 2,
      "source": {
        "title": "Nagashi Uke",
        "channel": "NATIONAL KARATE KOBUDO FEDERATION",
        "url": "https://www.youtube.com/watch?v=7j-CcKSi2vs",
        "start": 1.68
      },
      "frames": [
        {
          "src": "cards/uke.nagashi-uke/01.jpg",
          "phase": "Guard",
          "source_time": 1.68
        },
        {
          "src": "cards/uke.nagashi-uke/02.jpg",
          "phase": "Block",
          "source_time": 7
        },
        {
          "src": "cards/uke.nagashi-uke/03.jpg",
          "phase": "Return",
          "source_time": 12.32
        }
      ],
      "order": 43,
      "hero": 2,
      "views": 18679,
      "key_points": [
        "Start from guard with the forearm ready across the centre line.",
        "Meet the attack and guide it across the body as the hips turn.",
        "Keep the elbow close and let the forearm flow, not block hard.",
        "Recover to guard with the other hand up."
      ],
      "key_points_es": [
        "Parte de la guardia con el antebrazo listo cruzando la línea central.",
        "Sale al encuentro del ataque y guíalo de través del cuerpo mientras giran las caderas.",
        "Mantén el codo cerca y deja fluir el antebrazo, sin bloquear en seco.",
        "Recupérate a la guardia con la otra mano arriba."
      ],
      "mistakes": [
        "Blocking hard and stopping the attack dead instead of flowing.",
        "Reaching too far across and losing balance.",
        "Turning the head away from the attack."
      ],
      "mistakes_es": [
        "Bloquear en seco y frenar el ataque en lugar de acompañarlo.",
        "Llegar demasiado lejos de través y perder el equilibrio.",
        "Girar la cabeza lejos del ataque."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.shuto-uke",
      "japanese": "Shuto Uke",
      "translation": "Knife-hand block",
      "translation_es": "Bloqueo con el canto de la mano",
      "literal": "shuto (knife hand) + uke (block)",
      "literal_es": "shuto (canto de la mano) + uke (bloqueo)",
      "category": "uke",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Deflect with the knife edge of the hand and the forearm, keeping the elbow close.",
      "cue_es": "Desvía con el canto de la mano y el antebrazo, manteniendo el codo cerca.",
      "common": 2,
      "source": {
        "title": "Shuto Uke",
        "channel": "Ceylon Diary Broadcast",
        "url": "https://www.youtube.com/watch?v=_OggdiGKgDE",
        "start": 3.48
      },
      "frames": [
        {
          "src": "cards/uke.shuto-uke/01.jpg",
          "phase": "Guard",
          "source_time": 3.48
        },
        {
          "src": "cards/uke.shuto-uke/02.jpg",
          "phase": "Block",
          "source_time": 14.5
        },
        {
          "src": "cards/uke.shuto-uke/03.jpg",
          "phase": "Return",
          "source_time": 25.52
        }
      ],
      "order": 44,
      "hero": 2,
      "views": 18,
      "key_points": [
        "Start from guard with the open hand near the opposite shoulder.",
        "Sweep the knife edge of the hand and forearm across the attack.",
        "Keep the elbow close to the body and the wrist firm.",
        "Return to guard with the other hand up."
      ],
      "key_points_es": [
        "Parte de la guardia con la mano abierta cerca del hombro contrario.",
        "Barre el canto de la mano y el antebrazo de través del ataque.",
        "Mantén el codo cerca del cuerpo y la muñeca firme.",
        "Vuelve a la guardia con la otra mano arriba."
      ],
      "mistakes": [
        "Blocking with the fingers instead of the knife edge.",
        "Swinging the arm wide and opening the centre line.",
        "Bending the wrist on impact."
      ],
      "mistakes_es": [
        "Bloquear con los dedos en lugar del canto de la mano.",
        "Balancear el brazo ampliamente y abrir la línea central.",
        "Doblar la muñeca en el impacto."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.o-uchi-gari",
      "japanese": "O Uchi Gari",
      "translation": "Major inner reap",
      "translation_es": "Gran siega interior",
      "literal": "o (major) + uchi (inner) + gari (reap)",
      "literal_es": "o (grande) + uchi (interior) + gari (siega)",
      "category": "nage",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Step your left foot between uke's feet, reap their right inner leg with your right leg and drive them straight back.",
      "cue_es": "Entra con el pie izquierdo entre los pies de uke, siega su pierna interior derecha con tu pierna derecha y empújalo en línea recta hacia atrás.",
      "common": 2,
      "source": {
        "title": "O Uchi Gari",
        "channel": "The Judokai Network",
        "url": "https://www.youtube.com/watch?v=x_M1GDmh78M",
        "start": 3.96
      },
      "frames": [
        {
          "src": "cards/nage.o-uchi-gari/01.jpg",
          "phase": "Grip"
        },
        {
          "src": "cards/nage.o-uchi-gari/02.jpg",
          "phase": "Reap"
        },
        {
          "src": "cards/nage.o-uchi-gari/03.jpg",
          "phase": "Throw"
        },
        {
          "src": "cards/nage.o-uchi-gari/04.jpg",
          "phase": "Landing"
        }
      ],
      "order": 45,
      "hero": 2,
      "views": 2205,
      "key_points": [
        "Grip uke's left lapel with your right hand and their right sleeve with your left.",
        "Step your left foot between uke's feet, pull the sleeve across and break uke's balance straight back.",
        "Drive your right leg between their legs and reap their right inner leg while pushing your hips forward.",
        "Follow uke down, keep the grip, and recover to a safe stance."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y su manga derecha con la izquierda.",
        "Entra con el pie izquierdo entre los pies de uke, tira de la manga y rómpale el equilibrio en línea recta hacia atrás.",
        "Pasa tu pierna derecha entre sus piernas y siega su pierna interior derecha mientras empujas las caderas adelante.",
        "Acompaña a uke en la caída, mantén el agarre y recupérate a una posición segura."
      ],
      "mistakes": [
        "Reaping with the right leg before uke's weight is on it.",
        "Pushing with the arms instead of driving the hips.",
        "Letting go of the grip as uke falls."
      ],
      "mistakes_es": [
        "Segar con la pierna derecha antes de que el peso de uke esté sobre ella.",
        "Empujar con los brazos en lugar de impulsar las caderas.",
        "Soltar el agarre mientras uke cae."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.ko-soto-gari",
      "japanese": "Ko Soto Gari",
      "translation": "Minor outer reap",
      "translation_es": "Pequeña siega exterior",
      "literal": "ko (minor) + soto (outer) + gari (reap)",
      "literal_es": "ko (pequeña) + soto (exterior) + gari (siega)",
      "category": "nage",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Break uke's balance back onto their right leg, step your right foot in close and reap their right outer leg with your left leg.",
      "cue_es": "Rómpele el equilibrio a uke hacia atrás sobre su pierna derecha, entra con el pie derecho cerca y siega su pierna exterior derecha con tu pierna izquierda.",
      "common": 2,
      "source": {
        "title": "Ko Soto Gari",
        "channel": "ConwayToe2Toe Jiu-Jitsu",
        "url": "https://www.youtube.com/watch?v=9nFKizOUCdI",
        "start": 13.5
      },
      "frames": [
        {
          "src": "cards/nage.ko-soto-gari/01.jpg",
          "phase": "Grip",
          "source_time": 13.5
        },
        {
          "src": "cards/nage.ko-soto-gari/02.jpg",
          "phase": "Sweep",
          "source_time": 14.5
        },
        {
          "src": "cards/nage.ko-soto-gari/03.jpg",
          "phase": "Throw",
          "source_time": 15
        },
        {
          "src": "cards/nage.ko-soto-gari/04.jpg",
          "phase": "Landing",
          "source_time": 15.5
        }
      ],
      "order": 46,
      "hero": 2,
      "views": 1465,
      "key_points": [
        "Grip uke's left lapel with your right hand and their right sleeve with your left.",
        "Step your right foot in close to uke and break their balance back onto their right leg.",
        "Reap uke's right outer leg from the outside with your left leg while pulling the sleeve back.",
        "Follow uke down and recover to a stable stance."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y su manga derecha con la izquierda.",
        "Entra con el pie derecho cerca de uke y rómpale el equilibrio hacia atrás sobre su pierna derecha.",
        "Siega la pierna exterior derecha de uke desde fuera con tu pierna izquierda mientras tiras de la manga hacia atrás.",
        "Acompaña a uke en la caída y recupérate a una posición estable."
      ],
      "mistakes": [
        "Reaping before uke's weight shifts onto the right leg.",
        "Stepping too close so there is no room to reap.",
        "Pulling with the arms only and leaving the hips still."
      ],
      "mistakes_es": [
        "Segar antes de que el peso de uke se desplace a la pierna derecha.",
        "Entrar demasiado cerca y quedarse sin espacio para segar.",
        "Tirar solo con los brazos y dejar las caderas quietas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.kubi-nage",
      "japanese": "Kubi Nage",
      "translation": "Neck throw",
      "translation_es": "Proyección por el cuello",
      "literal": "kubi (neck) + nage (throw)",
      "literal_es": "kubi (cuello) + nage (proyección)",
      "category": "nage",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Grip uke's neck with your right arm and their right sleeve with your left, pull the head down and wheel them over your right hip.",
      "cue_es": "Rodea el cuello de uke con el brazo derecho y sujeta su manga derecha con la izquierda, bájale la cabeza y gíralo sobre tu cadera derecha.",
      "common": 2,
      "source": {
        "title": "Kubi Nage",
        "channel": "Efficient Judo",
        "url": "https://www.youtube.com/watch?v=F-4fyNwx52w",
        "start": 3.48
      },
      "frames": [
        {
          "src": "cards/nage.kubi-nage/01.jpg",
          "phase": "Grip",
          "source_time": 3.5
        },
        {
          "src": "cards/nage.kubi-nage/02.jpg",
          "phase": "Entry",
          "source_time": 4.4
        },
        {
          "src": "cards/nage.kubi-nage/03.jpg",
          "phase": "Throw",
          "source_time": 4.7
        },
        {
          "src": "cards/nage.kubi-nage/04.jpg",
          "phase": "Finish",
          "source_time": 6
        }
      ],
      "order": 47,
      "hero": 2,
      "views": 103387,
      "key_points": [
        "Grip uke's neck or collar with your right arm and their right sleeve with your left hand.",
        "Pull uke's head down under your right armpit and step your right foot close to their right foot.",
        "Turn your hips to the left and wheel uke over your right hip in a tight arc, not over the shoulder.",
        "Follow uke down, keep control of the neck, and recover."
      ],
      "key_points_es": [
        "Rodea el cuello o la solapa de uke con el brazo derecho y sujeta su manga derecha con la mano izquierda.",
        "Baja la cabeza de uke bajo tu axila derecha y entra con el pie derecho cerca de su pie derecho.",
        "Gira las caderas a la izquierda y haz girar a uke sobre tu cadera derecha en un arco cerrado, no sobre el hombro.",
        "Acompaña a uke en la caída, mantén el control del cuello y recupérate."
      ],
      "mistakes": [
        "Throwing with the arms instead of turning the hips.",
        "Standing too far away so uke never reaches the hip.",
        "Losing the neck grip during the turn."
      ],
      "mistakes_es": [
        "Lanzar con los brazos en lugar de girar las caderas.",
        "Quedarse demasiado lejos y que uke nunca llegue a la cadera.",
        "Perder el agarre del cuello durante el giro."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.o-goshi",
      "japanese": "O Goshi",
      "translation": "Major hip throw",
      "translation_es": "Gran proyección de cadera",
      "literal": "o (major) + goshi (hip)",
      "literal_es": "o (gran) + goshi (cadera)",
      "category": "nage",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Wrap your right arm around uke's back, load them onto your right hip and roll them over it.",
      "cue_es": "Rodea la espalda de uke con el brazo derecho, cárgalo sobre tu cadera derecha y gíralo por encima de ella.",
      "common": 2,
      "source": {
        "title": "O Goshi",
        "channel": "The Judokai Network",
        "url": "https://www.youtube.com/watch?v=64DMmlZZ1pk",
        "start": 3.6
      },
      "frames": [
        {
          "src": "cards/nage.o-goshi/01.jpg",
          "phase": "Grip"
        },
        {
          "src": "cards/nage.o-goshi/02.jpg",
          "phase": "Entry"
        },
        {
          "src": "cards/nage.o-goshi/03.jpg",
          "phase": "Load"
        },
        {
          "src": "cards/nage.o-goshi/04.jpg",
          "phase": "Throw"
        },
        {
          "src": "cards/nage.o-goshi/05.jpg",
          "phase": "Landing"
        }
      ],
      "order": 48,
      "hero": 2,
      "views": 10438,
      "key_points": [
        "Grip uke's right sleeve with your left hand and wrap your right arm around their back.",
        "Step your right foot between uke's feet and pull their hips onto your right hip.",
        "Bend your knees, turn your hips to the left and roll uke over your right hip.",
        "Follow uke down and recover to a safe stance."
      ],
      "key_points_es": [
        "Agarra la manga derecha de uke con la mano izquierda y rodea su espalda con el brazo derecho.",
        "Entra con el pie derecho entre los pies de uke y atrae sus caderas sobre tu cadera derecha.",
        "Flexiona las rodillas, gira las caderas a la izquierda y haz rodar a uke sobre tu cadera derecha.",
        "Acompaña a uke en la caída y recupérate a una posición segura."
      ],
      "mistakes": [
        "Bending at the back instead of the knees.",
        "Standing too far away so uke never reaches the hip.",
        "Trying to lift uke with the arms instead of the hips."
      ],
      "mistakes_es": [
        "Doblar la espalda en lugar de las rodillas.",
        "Quedarse demasiado lejos y que uke nunca llegue a la cadera.",
        "Intentar levantar a uke con los brazos en lugar de con las caderas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.seoi-nage",
      "japanese": "Seoi Nage",
      "translation": "Shoulder throw",
      "translation_es": "Proyección por el hombro",
      "literal": "seoi (shoulder) + nage (throw)",
      "literal_es": "seoi (hombro) + nage (proyección)",
      "category": "nage",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Turn your back into uke, tuck your right arm under their right armpit and throw them forward over your right shoulder.",
      "cue_es": "Gira la espalda hacia uke, mete el brazo derecho bajo su axila derecha y lánzalo hacia delante por encima de tu hombro derecho.",
      "common": 2,
      "source": {
        "title": "Seoi Nage",
        "channel": "Efficient Judo",
        "url": "https://www.youtube.com/watch?v=eWEW9SfI5xg",
        "start": 16.32
      },
      "frames": [
        {
          "src": "cards/nage.seoi-nage/01.jpg",
          "phase": "Grip",
          "source_time": 16.32
        },
        {
          "src": "cards/nage.seoi-nage/02.jpg",
          "phase": "Entry",
          "source_time": 50.77
        },
        {
          "src": "cards/nage.seoi-nage/03.jpg",
          "phase": "Throw",
          "source_time": 85.23
        },
        {
          "src": "cards/nage.seoi-nage/04.jpg",
          "phase": "Finish",
          "source_time": 119.68
        }
      ],
      "order": 49,
      "hero": 2,
      "views": 357762,
      "key_points": [
        "Grip uke's left lapel with your right hand and their right sleeve with your left.",
        "Pivot your back into uke and tuck your right arm under their right armpit.",
        "Bend your knees, load uke onto your back over your right shoulder and drive the hips up.",
        "Pull the sleeve and turn your shoulders to throw uke forward over your right shoulder, then follow them down."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y su manga derecha con la izquierda.",
        "Gira la espalda hacia uke y mete el brazo derecho bajo su axila derecha.",
        "Flexiona las rodillas, carga a uke sobre tu espalda por encima del hombro derecho e impulsa las caderas hacia arriba.",
        "Tira de la manga y gira los hombros para proyectar a uke hacia delante por encima de tu hombro derecho, y acompáñalo en la caída."
      ],
      "mistakes": [
        "Turning too shallow so uke stays in front of you.",
        "Bending at the waist instead of the knees.",
        "Letting uke's weight hang away from your back."
      ],
      "mistakes_es": [
        "Girar demasiado poco y que uke se quede delante de ti.",
        "Doblar la cintura en lugar de las rodillas.",
        "Dejar que el peso de uke cuelgue lejos de tu espalda."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.waki-gatame",
      "japanese": "Waki Gatame",
      "translation": "Armpit lock",
      "translation_es": "Luxación de brazo en la axila",
      "literal": "waki (armpit) + gatame (lock)",
      "literal_es": "waki (axila) + gatame (luxación)",
      "category": "katame",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Clamp uke's near forearm under your armpit, keep their elbow against your hip and turn your body to lock the arm.",
      "cue_es": "Atrapa el antebrazo más próximo de uke bajo tu axila, mantén su codo contra tu cadera y gira el cuerpo para bloquear el brazo.",
      "common": 2,
      "source": {
        "title": "Waki Gatame",
        "channel": "JudoCrazy",
        "url": "https://www.youtube.com/watch?v=ZI6Xon56ntU",
        "start": 2.64
      },
      "frames": [
        {
          "src": "cards/katame.waki-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 2.64
        },
        {
          "src": "cards/katame.waki-gatame/02.jpg",
          "phase": "Control",
          "source_time": 8.21
        },
        {
          "src": "cards/katame.waki-gatame/03.jpg",
          "phase": "Lock",
          "source_time": 13.79
        },
        {
          "src": "cards/katame.waki-gatame/04.jpg",
          "phase": "Pin",
          "source_time": 19.36
        }
      ],
      "order": 51,
      "hero": 2,
      "views": 7671,
      "key_points": [
        "Trap uke's near forearm under your armpit and keep their elbow tight against your hip.",
        "Keep their arm straight and your chest over their shoulder.",
        "Turn your chest away from uke to apply the lock with your body, not your arms.",
        "Hold the lock without jerking and release safely."
      ],
      "key_points_es": [
        "Atrapa el antebrazo cercano de uke bajo tu axila y mantén su codo apretado contra tu cadera.",
        "Mantén su brazo recto y tu pecho sobre su hombro.",
        "Gira el pecho alejándolo de uke para aplicar la luxación con el cuerpo, no con los brazos.",
        "Sostén la luxación sin dar tirones y suelta con seguridad."
      ],
      "mistakes": [
        "Leaving the arm loose under the armpit.",
        "Applying force with the arms instead of the body.",
        "Letting uke's shoulder turn and the lock escape."
      ],
      "mistakes_es": [
        "Dejar el brazo flojo bajo la axila.",
        "Aplicar fuerza con los brazos en lugar de con el cuerpo.",
        "Dejar que el hombro de uke gire y que la luxación se escape."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.hon-kesa-gatame",
      "japanese": "Hon Kesa Gatame",
      "translation": "Basic scarf hold",
      "translation_es": "Inmovilización básica en bufanda",
      "literal": "hon (basic) + kesa (scarf) + gatame (hold)",
      "literal_es": "hon (básica) + kesa (bufanda) + gatame (inmovilización)",
      "category": "osae",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Sit at uke's right side, clamp their right arm under your left armpit and wrap your right arm around their head.",
      "cue_es": "Siéntate al lado derecho de uke, sujeta su brazo derecho bajo tu axila izquierda y rodea su cabeza con el brazo derecho.",
      "common": 2,
      "source": {
        "title": "Hon Kesa Gatame",
        "channel": "Efficient Judo",
        "url": "https://www.youtube.com/watch?v=3UnJa3bn0h8",
        "start": 3.84
      },
      "frames": [
        {
          "src": "cards/osae.hon-kesa-gatame/01.jpg",
          "phase": "Entry",
          "source_time": 3.84
        },
        {
          "src": "cards/osae.hon-kesa-gatame/02.jpg",
          "phase": "Control",
          "source_time": 11.95
        },
        {
          "src": "cards/osae.hon-kesa-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 20.05
        },
        {
          "src": "cards/osae.hon-kesa-gatame/04.jpg",
          "phase": "Settle",
          "source_time": 28.16
        }
      ],
      "order": 58,
      "hero": 2,
      "views": 68067,
      "key_points": [
        "Sit at uke's right side with your right hip on the mat and clamp their right arm under your left armpit.",
        "Wrap your right arm around their head and keep your chest over their chest.",
        "Bend your right knee with the foot on the mat near uke's head and extend your left leg wide for base.",
        "Keep your hips low and hold the pin without sitting high."
      ],
      "key_points_es": [
        "Siéntate al lado derecho de uke con la cadera derecha en el tatami y sujeta su brazo derecho bajo tu axila izquierda.",
        "Rodea su cabeza con el brazo derecho y mantén tu pecho sobre el suyo.",
        "Flexiona la rodilla derecha con el pie en el tatami cerca de la cabeza de uke y extiende la pierna izquierda para ampliar la base.",
        "Mantén las caderas bajas y sostén la inmovilización sin sentarte alto."
      ],
      "mistakes": [
        "Sitting too upright and losing the pin.",
        "Letting uke's arm slip out of the clamp.",
        "Leaving space for uke to turn into you."
      ],
      "mistakes_es": [
        "Sentarse demasiado erguido y perder la inmovilización.",
        "Dejar que el brazo de uke se escape del agarre.",
        "Dejar espacio para que uke gire hacia ti."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.shintai-jitsu-no-kata",
      "japanese": "Shintai Jitsu no Kata",
      "translation": "Body-movement form",
      "translation_es": "Kata de movimiento corporal",
      "literal": "shintai (body movement) + jitsu (technique) + no (of) + kata (form)",
      "literal_es": "shintai (movimiento corporal) + jitsu (técnica) + no (de) + kata (forma)",
      "category": "kata",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "From the opening bow, tori and uke step through a set pattern of advancing, retreating and turning, then return to the start. It is demonstrated as a pre-arranged set; this atlas does not enumerate its steps.",
      "cue_es": "Desde la reverencia inicial, tori y uke recorren un patrón fijo de avances, retrocesos y giros, y vuelven al punto de partida. Se demuestra como una serie preestablecida; este atlas no enumera sus pasos.",
      "common": 2,
      "source": {
        "title": "Shintai Jitsu no Kata",
        "channel": "Federación Catalana de Judo y D.A",
        "url": "https://www.youtube.com/watch?v=nlkOJxmdf8I",
        "start": 5.16
      },
      "frames": [
        {
          "src": "cards/kata.shintai-jitsu-no-kata/01.jpg",
          "phase": "Start",
          "source_time": 5.16
        },
        {
          "src": "cards/kata.shintai-jitsu-no-kata/02.jpg",
          "phase": "First",
          "source_time": 11.7
        },
        {
          "src": "cards/kata.shintai-jitsu-no-kata/03.jpg",
          "phase": "Second",
          "source_time": 18.23
        },
        {
          "src": "cards/kata.shintai-jitsu-no-kata/04.jpg",
          "phase": "Third",
          "source_time": 24.77
        },
        {
          "src": "cards/kata.shintai-jitsu-no-kata/05.jpg",
          "phase": "Fourth",
          "source_time": 31.3
        },
        {
          "src": "cards/kata.shintai-jitsu-no-kata/06.jpg",
          "phase": "Finish",
          "source_time": 37.84
        }
      ],
      "order": 59,
      "hero": 3,
      "views": 240,
      "key_points": [
        "Begin with the standing bow and the opening posture at the correct distance.",
        "Advance with ayumi-ashi and retreat with tsugi-ashi in the set order, keeping the posture tall.",
        "Change direction with tai-sabaki, turning the body and feet together.",
        "Finish each movement in a clear stance and close the form at the starting position."
      ],
      "key_points_es": [
        "Comienza con la reverencia de pie y la postura inicial a la distancia correcta.",
        "Avanza con ayumi-ashi y retrocede con tsugi-ashi en el orden establecido, manteniendo la postura erguida.",
        "Cambia de dirección con tai-sabaki, girando el cuerpo y los pies a la vez.",
        "Termina cada movimiento en una posición clara y cierra la forma en el punto de partida."
      ],
      "mistakes": [
        "Rushing the steps and losing the order.",
        "Drifting off the centre line during the turns.",
        "Skipping the transitions between movements."
      ],
      "mistakes_es": [
        "Ir con prisa y perder el orden de los pasos.",
        "Desviarse de la línea central durante los giros.",
        "Saltarse las transiciones entre movimientos."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.fusegi-kata",
      "japanese": "Fusegi Kata",
      "translation": "Basic defence movements",
      "translation_es": "Movimientos básicos de defensa",
      "literal": "fusegi (defence) + kata (form)",
      "literal_es": "fusegi (defensa) + kata (forma)",
      "category": "kihon",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "From the opening stance, uke steps in and grabs; tori turns the body, slips the grip and evades to the side, repeating on each side.",
      "cue_es": "Desde la postura inicial, uke entra y agarra; tori gira el cuerpo, escapa del agarre y se aparta a un lado, repitiendo por cada lado.",
      "common": 2,
      "source": {
        "title": "Fusegi Kata",
        "channel": "canaljudovideo",
        "url": "https://www.youtube.com/watch?v=1nzjfqMiz1w",
        "start": 1.8
      },
      "frames": [
        {
          "src": "cards/kata.fusegi-kata/01.jpg",
          "phase": "Start",
          "source_time": 1.8
        },
        {
          "src": "cards/kata.fusegi-kata/02.jpg",
          "phase": "First",
          "source_time": 4.08
        },
        {
          "src": "cards/kata.fusegi-kata/03.jpg",
          "phase": "Second",
          "source_time": 6.36
        },
        {
          "src": "cards/kata.fusegi-kata/04.jpg",
          "phase": "Third",
          "source_time": 8.64
        },
        {
          "src": "cards/kata.fusegi-kata/05.jpg",
          "phase": "Fourth",
          "source_time": 10.92
        },
        {
          "src": "cards/kata.fusegi-kata/06.jpg",
          "phase": "Finish",
          "source_time": 13.2
        }
      ],
      "order": 36,
      "hero": 3,
      "views": 4769,
      "key_points": [
        "Begin in the opening posture and take the correct distance from uke.",
        "As uke steps in and grabs, turn your body and feet together to slip the grip.",
        "Evade to the side without losing balance and keep the guard up.",
        "Repeat the evasion on the other side and close the form in the starting posture."
      ],
      "key_points_es": [
        "Comienza en la postura inicial y toma la distancia correcta con uke.",
        "Cuando uke entra y agarra, gira el cuerpo y los pies a la vez para escapar del agarre.",
        "Apártate a un lado sin perder el equilibrio y mantén la guardia arriba.",
        "Repite la evasión por el otro lado y cierra la forma en la postura inicial."
      ],
      "mistakes": [
        "Blocking too wide and opening the centre line.",
        "Leaning away from the grab instead of turning the body.",
        "Rushing the transitions and losing the timing."
      ],
      "mistakes_es": [
        "Bloquear demasiado abierto y dejar la línea central descubierta.",
        "Inclinarse hacia atrás en lugar de girar el cuerpo.",
        "Ir con prisa en las transiciones y perder el tiempo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kihon.neko-ashi-dachi",
      "japanese": "Neko Ashi Dachi",
      "translation": "Cat stance",
      "translation_es": "Postura del gato",
      "literal": "neko (cat) + ashi (foot) + dachi (stance)",
      "literal_es": "neko (gato) + ashi (pie) + dachi (postura)",
      "category": "kihon",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Step one foot forward, bend the rear knee and load about 90% of your weight on the flat rear foot, with only the ball of the front foot on the mat.",
      "cue_es": "Adelanta un pie, flexiona la rodilla trasera y carga el 90 % del peso sobre el pie trasero apoyado de plano, con solo la base de los dedos del pie delantero en el tatami.",
      "common": 2,
      "source": {
        "title": "Neko Ashi Dachi",
        "channel": "Shihan Lisa",
        "url": "https://www.youtube.com/watch?v=gTyxKfDNvho",
        "start": 8
      },
      "frames": [
        {
          "src": "cards/kihon.neko-ashi-dachi/01.jpg",
          "phase": "Stance",
          "source_time": 8
        },
        {
          "src": "cards/kihon.neko-ashi-dachi/02.jpg",
          "phase": "Move",
          "source_time": 22
        },
        {
          "src": "cards/kihon.neko-ashi-dachi/03.jpg",
          "phase": "Return",
          "source_time": 36
        }
      ],
      "order": 60,
      "hero": 2,
      "views": 510,
      "key_points": [
        "Stand with one foot forward: the rear foot flat and turned out about 45 degrees, the front foot forward with the heel up.",
        "Bend the rear knee over the rear toes and sink your hips a little, keeping your back straight and your hips square to the front.",
        "Load about 90% of the weight on the rear leg and rest only the ball of the front foot on the mat, so the front leg can move at any moment.",
        "Hold the stance without swaying, then step the front foot back to natural stance."
      ],
      "key_points_es": [
        "Colócate con un pie adelantado: el pie trasero apoyado de plano y girado unos 45 grados, y el pie delantero adelantado con el talón levantado.",
        "Flexiona la rodilla trasera sobre los dedos del pie trasero y baja un poco las caderas, manteniendo la espalda recta y las caderas de frente.",
        "Carga el 90 % del peso en la pierna trasera y apoya solo la base de los dedos del pie delantero, para poder mover la pierna delantera en cualquier momento.",
        "Mantén la posición sin balancearte y después retrasa el pie delantero para volver a la posición natural."
      ],
      "mistakes": [
        "Putting too much weight on the front foot, which kills the instant step.",
        "Sitting too low and losing mobility.",
        "Letting the front knee collapse inward instead of pointing it at the target."
      ],
      "mistakes_es": [
        "Cargar demasiado peso en el pie delantero y perder el paso inmediato.",
        "Bajar demasiado y perder movilidad.",
        "Dejar que la rodilla delantera se meta hacia dentro en lugar de apuntarla al objetivo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.tate-tsuki",
      "japanese": "Tate Tsuki",
      "translation": "Vertical punch",
      "translation_es": "Puñetazo vertical",
      "literal": "tate (vertical) + tsuki (punch)",
      "literal_es": "tate (vertical) + tsuki (puñetazo)",
      "category": "atemi",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Drive a vertical fist straight down the centre line from the rear foot.",
      "cue_es": "Clava un puño vertical en línea recta por la línea central impulsándolo desde el pie trasero.",
      "common": 2,
      "source": {
        "title": "Tate Tsuki",
        "channel": "OYAMA KARATE Tulln",
        "url": "https://www.youtube.com/watch?v=KU0Gie51kmY",
        "start": 20
      },
      "frames": [
        {
          "src": "cards/atemi.tate-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 20
        },
        {
          "src": "cards/atemi.tate-tsuki/02.jpg",
          "phase": "Chamber",
          "source_time": 42
        },
        {
          "src": "cards/atemi.tate-tsuki/03.jpg",
          "phase": "Strike",
          "source_time": 64
        },
        {
          "src": "cards/atemi.tate-tsuki/04.jpg",
          "phase": "Retract",
          "source_time": 84
        }
      ],
      "order": 61,
      "hero": 2,
      "views": 23089,
      "key_points": [
        "Start from guard with the striking fist at the ribs and the elbow in.",
        "Push off the rear foot and turn the hip into the punch.",
        "Punch with the fist vertical, knuckles forward, on the centre line.",
        "Retract the fist to the ribs and keep the other hand up."
      ],
      "key_points_es": [
        "Parte de la guardia con el puño que golpea en las costillas y el codo metido.",
        "Empuja con el pie trasero y gira la cadera hacia el golpe.",
        "Golpea con el puño vertical, nudillos al frente, sobre la línea central.",
        "Recoge el puño a las costillas y mantén la otra mano arriba."
      ],
      "mistakes": [
        "Letting the wrist break so the fist points down.",
        "Punching off the centre line to the side.",
        "Leaving the rear heel up and falling forward."
      ],
      "mistakes_es": [
        "Dejar que la muñeca se doble y el puño apunte hacia abajo.",
        "Golpear fuera de la línea central, hacia el lado.",
        "Levantar el talón trasero y caer hacia delante."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.haito-uchi",
      "japanese": "Haito Uchi",
      "translation": "Ridge-hand strike",
      "translation_es": "Golpe con el canto interno de la mano",
      "literal": "haito (ridge hand) + uchi (strike)",
      "literal_es": "haito (canto interno) + uchi (golpe)",
      "category": "atemi",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Chamber your right hand at your left shoulder and swing the ridge on the thumb side of the hand across the target in a short, snapping arc.",
      "cue_es": "Carga la mano derecha en el hombro izquierdo y lanza el canto del lado del pulgar contra el objetivo en un arco corto y seco.",
      "common": 2,
      "source": {
        "title": "Haito uchi - Basic - Online education - Shotokan Karate-Do JKA",
        "channel": "ShotokanTV",
        "url": "https://www.youtube.com/watch?v=jXifXEzkZdY",
        "start": 24.5
      },
      "frames": [
        {
          "src": "cards/atemi.haito-uchi/01.jpg",
          "phase": "Guard",
          "source_time": 25
        },
        {
          "src": "cards/atemi.haito-uchi/02.jpg",
          "phase": "Strike",
          "source_time": 42
        },
        {
          "src": "cards/atemi.haito-uchi/03.jpg",
          "phase": "Retract",
          "source_time": 43.2
        }
      ],
      "order": 62,
      "hero": 2,
      "views": 2611,
      "key_points": [
        "From guard with the palm down, chamber the right hand at the left shoulder and tuck the thumb against the index finger.",
        "Turn the hip and shoulder into the swing so the hand is driven by the body, not by the arm alone.",
        "Strike with the ridge on the thumb side of the hand, wrist straight, travelling across the target at neck or jaw height.",
        "Stop the hand on the centre line with the weight settled on the front foot, then return to guard with the other hand up."
      ],
      "key_points_es": [
        "Desde la guardia con la palma hacia abajo, carga la mano derecha en el hombro izquierdo y recoge el pulgar contra el índice.",
        "Gira la cadera y el hombro hacia el golpe para que la mano la impulse el cuerpo y no solo el brazo.",
        "Golpea con el canto del lado del pulgar, la muñeca recta, cruzando el objetivo a la altura del cuello o la mandíbula.",
        "Detén la mano en la línea central con el peso asentado en el pie delantero y vuelve a la guardia con la otra mano arriba."
      ],
      "mistakes": [
        "Swinging with a loose wrist so the hand flops instead of hitting with the ridge.",
        "Hitting with the fingertips or the flat of the hand instead of the ridge.",
        "Over-swinging past the centre line and dropping the guard."
      ],
      "mistakes_es": [
        "Balancear con la muñeca floja y golpear con la mano plana en lugar del canto.",
        "Golpear con las puntas de los dedos o con la palma en vez del canto.",
        "Pasarse de la línea central y bajar la guardia."
      ],
      "frames_ok": "review"
    },
    {
      "id": "atemi.shuto-uchi",
      "japanese": "Shuto Uchi",
      "translation": "Knife-hand strike",
      "translation_es": "Golpe con el canto de la mano",
      "literal": "shuto (knife hand) + uchi (strike)",
      "literal_es": "shuto (canto de la mano) + uchi (golpe)",
      "category": "atemi",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Strike with the knife edge of the hand across the target, driving from the hip.",
      "cue_es": "Golpea con el canto de la mano de través, impulsando desde la cadera.",
      "common": 2,
      "source": {
        "title": "Shuto uchi - Basic - Online education - Shotokan Karate-Do JKA",
        "channel": "ShotokanTV",
        "url": "https://www.youtube.com/watch?v=FPXm2qLsXIE",
        "start": 21
      },
      "frames": [
        {
          "src": "cards/atemi.shuto-uchi/01.jpg",
          "phase": "Guard",
          "source_time": 22.2
        },
        {
          "src": "cards/atemi.shuto-uchi/02.jpg",
          "phase": "Strike",
          "source_time": 23.2
        },
        {
          "src": "cards/atemi.shuto-uchi/03.jpg",
          "phase": "Retract",
          "source_time": 31
        }
      ],
      "order": 63,
      "hero": 2,
      "views": 851,
      "key_points": [
        "Chamber the open hand near the opposite ear with the fingers together.",
        "Turn the hip and shoulder into the strike so the hand travels in a short arc.",
        "Strike with the knife edge of the hand, wrist straight, at neck or collar height.",
        "Stop on the centre line and recover the guard."
      ],
      "key_points_es": [
        "Carga la mano abierta cerca de la oreja contraria con los dedos juntos.",
        "Gira la cadera y el hombro hacia el golpe para que la mano recorra un arco corto.",
        "Golpea con el canto de la mano, muñeca recta, a la altura del cuello o la solapa.",
        "Detente en la línea central y recupera la guardia."
      ],
      "mistakes": [
        "Bending the wrist so the hand hits flat.",
        "Swinging the arm wide like a slap.",
        "Leaving the other hand low and the guard open."
      ],
      "mistakes_es": [
        "Doblar la muñeca, con lo que la mano golpea plana.",
        "Balancear el brazo ampliamente como una bofetada.",
        "Dejar la otra mano baja y la guardia abierta."
      ],
      "frames_ok": "review"
    },
    {
      "id": "atemi.teisho-uchi",
      "japanese": "Teisho Uchi",
      "translation": "Palm-heel strike",
      "translation_es": "Golpe con la base de la palma",
      "literal": "teisho (palm heel) + uchi (strike)",
      "literal_es": "teisho (base de la palma) + uchi (golpe)",
      "category": "atemi",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Drive the heel of the palm straight into the target from the rear foot.",
      "cue_es": "Clava el talón de la palma en línea recta en el objetivo desde el pie trasero.",
      "common": 2,
      "source": {
        "title": "Teisho Uchi",
        "channel": "KARATE SIR",
        "url": "https://www.youtube.com/watch?v=dweVGdppnFE",
        "start": 22.5
      },
      "frames": [
        {
          "src": "cards/atemi.teisho-uchi/01.jpg",
          "phase": "Guard",
          "source_time": 23.2
        },
        {
          "src": "cards/atemi.teisho-uchi/02.jpg",
          "phase": "Strike",
          "source_time": 26.8
        },
        {
          "src": "cards/atemi.teisho-uchi/03.jpg",
          "phase": "Retract",
          "source_time": 28.4
        }
      ],
      "order": 64,
      "hero": 2,
      "views": 260,
      "key_points": [
        "Chamber the hand at the ribs with the wrist bent back and the fingers up.",
        "Push off the rear foot and turn the hip into the strike.",
        "Hit with the heel of the palm on the centre line, keeping the wrist locked.",
        "Retract the hand to the ribs and keep the guard up."
      ],
      "key_points_es": [
        "Carga la mano en las costillas con la muñeca doblada atrás y los dedos arriba.",
        "Empuja con el pie trasero y gira la cadera hacia el golpe.",
        "Golpea con el talón de la palma sobre la línea central y mantén la muñeca bloqueada.",
        "Recoge la mano a las costillas y mantén la guardia arriba."
      ],
      "mistakes": [
        "Hitting with the fingers instead of the heel of the palm.",
        "Letting the wrist collapse on impact.",
        "Punching off the centre line or overreaching."
      ],
      "mistakes_es": [
        "Golpear con los dedos en lugar del talón de la palma.",
        "Dejar que la muñeca se hunda en el impacto.",
        "Golpear fuera de la línea central o estirarse demasiado."
      ],
      "frames_ok": "review"
    },
    {
      "id": "atemi.ushiro-geri",
      "japanese": "Ushiro Geri",
      "translation": "Back kick",
      "translation_es": "Patada hacia atrás",
      "literal": "ushiro (back) + geri (kick)",
      "literal_es": "ushiro (atrás) + geri (patada)",
      "category": "atemi",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Turn your head to look over the shoulder on the kicking side, pivot the support foot and drive the heel straight back into the target.",
      "cue_es": "Gira la cabeza para mirar por encima del hombro del lado de la patada, pivota el pie de apoyo y clava el talón recto hacia atrás en el objetivo.",
      "common": 2,
      "source": {
        "title": "Ushiro Geri",
        "channel": "CSDToronto",
        "url": "https://www.youtube.com/watch?v=BPt1k0mVMBc",
        "start": 5
      },
      "frames": [
        {
          "src": "cards/atemi.ushiro-geri/01.jpg",
          "phase": "Guard",
          "source_time": 5
        },
        {
          "src": "cards/atemi.ushiro-geri/02.jpg",
          "phase": "Chamber",
          "source_time": 11
        },
        {
          "src": "cards/atemi.ushiro-geri/03.jpg",
          "phase": "Strike",
          "source_time": 17
        },
        {
          "src": "cards/atemi.ushiro-geri/04.jpg",
          "phase": "Retract",
          "source_time": 23
        }
      ],
      "order": 65,
      "hero": 2,
      "views": 25,
      "key_points": [
        "Look over the shoulder on the kicking side so your eyes, hips and heel all line up on the target.",
        "Pivot on the ball of the support foot so the heel of the kicking leg points straight at the target, and keep the support knee bent.",
        "Chamber the knee toward the chest, then drive the heel straight back without swinging the leg out to the side.",
        "Rechamber the knee, set the foot down and turn back to guard."
      ],
      "key_points_es": [
        "Mira por encima del hombro del lado de la patada para que la vista, las caderas y el talón queden alineados con el objetivo.",
        "Pivota sobre la base de los dedos del pie de apoyo para que el talón de la pierna que golpea apunte recto al objetivo, y mantén la rodilla de apoyo flexionada.",
        "Recoge la rodilla hacia el pecho y después clava el talón hacia atrás sin abrir la pierna hacia el lado.",
        "Vuelve a recoger la rodilla, apoya el pie y gira de nuevo a la guardia."
      ],
      "mistakes": [
        "Kicking without looking, so the heel goes off line.",
        "Swinging the leg up in a wide arc instead of driving it straight back.",
        "Leaning forward and losing balance on the support leg."
      ],
      "mistakes_es": [
        "Patear sin mirar y salirse de la línea.",
        "Subir la pierna en un arco amplio en lugar de clavarla recta hacia atrás.",
        "Inclinarte hacia delante y perder el equilibrio sobre la pierna de apoyo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.kakato-geri",
      "japanese": "Kakato Geri",
      "translation": "Front heel kick",
      "translation_es": "Patada frontal con el talón",
      "literal": "kakato (heel) + geri (kick)",
      "literal_es": "kakato (talón) + geri (patada)",
      "category": "atemi",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Chamber the rear knee high with the toes pulled back, then drive the heel straight forward into the target and snap the knee back.",
      "cue_es": "Recoge la rodilla trasera bien alta con los dedos del pie hacia arriba y clava el talón recto hacia delante en el objetivo.",
      "common": 2,
      "source": {
        "title": "Mae Kakato Geri",
        "channel": "Cumbria Coast Karate",
        "url": "https://www.youtube.com/watch?v=yh5sK5T9FmU",
        "start": 54.75
      },
      "frames": [
        {
          "src": "cards/atemi.kakato-geri/01.jpg",
          "phase": "Guard",
          "source_time": 54.75
        },
        {
          "src": "cards/atemi.kakato-geri/02.jpg",
          "phase": "Chamber",
          "source_time": 55.75
        },
        {
          "src": "cards/atemi.kakato-geri/03.jpg",
          "phase": "Strike",
          "source_time": 56
        },
        {
          "src": "cards/atemi.kakato-geri/04.jpg",
          "phase": "Retract",
          "source_time": 56.5
        }
      ],
      "order": 66,
      "hero": 2,
      "views": 10255,
      "key_points": [
        "Lift the rear knee high, pull the toes back and keep the support leg strong with the heel down.",
        "Point the heel at the target and keep the guard up with both hands.",
        "Drive the heel straight forward by extending the knee and pushing the hip forward, keeping the ankle locked.",
        "Snap the knee back to chamber, then set the foot down under control."
      ],
      "key_points_es": [
        "Sube la rodilla trasera bien alta, lleva los dedos del pie hacia arriba y mantén la pierna de apoyo firme con el talón apoyado.",
        "Apunta el talón al objetivo y mantén la guardia arriba con las dos manos.",
        "Clava el talón recto hacia delante extendiendo la rodilla y empujando la cadera, con el tobillo bloqueado.",
        "Recoge la rodilla de nuevo y apoya el pie con control."
      ],
      "mistakes": [
        "Hitting with the ball of the foot instead of the heel.",
        "Swinging the leg without chambering the knee.",
        "Leaning back and losing the base at full extension."
      ],
      "mistakes_es": [
        "Golpear con la base de los dedos en lugar del talón.",
        "Balancear la pierna sin recoger la rodilla.",
        "Inclinarte hacia atrás y perder la base en la extensión."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.ude-uke",
      "japanese": "Ude Uke",
      "translation": "Forearm block",
      "translation_es": "Bloqueo con el antebrazo",
      "literal": "ude (forearm) + uke (block)",
      "literal_es": "ude (antebrazo) + uke (bloqueo)",
      "category": "uke",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Step in with the front foot, meet the punch with the outside of your forearm and sweep it outward, away from your centre line.",
      "cue_es": "Entra con el pie delantero, recibe el puñetazo con el exterior del antebrazo y desvíalo hacia fuera, lejos de tu línea central.",
      "common": 2,
      "source": {
        "title": "Ude Uke",
        "channel": "budoshotokanru",
        "url": "https://www.youtube.com/watch?v=gYf1HN8VSCw",
        "start": 8
      },
      "frames": [
        {
          "src": "cards/uke.ude-uke/01.jpg",
          "phase": "Guard",
          "source_time": 8
        },
        {
          "src": "cards/uke.ude-uke/02.jpg",
          "phase": "Block",
          "source_time": 18
        },
        {
          "src": "cards/uke.ude-uke/03.jpg",
          "phase": "Return",
          "source_time": 30
        }
      ],
      "order": 67,
      "hero": 2,
      "views": 301,
      "key_points": [
        "From guard, keep the blocking forearm in front of your chest with the elbow close to the body and the other hand up.",
        "Step in with the front foot as the punch comes so you meet it early instead of leaning away.",
        "Meet the punch with the outside of the forearm, bone against bone, and turn the forearm outward to sweep it away from your centre line.",
        "Hold the deflection for a beat, then return to guard with the other hand up."
      ],
      "key_points_es": [
        "Desde la guardia, mantén el antebrazo que bloquea delante del pecho, el codo pegado al cuerpo y la otra mano arriba.",
        "Entra con el pie delantero cuando llega el puñetazo, para recibirlo pronto en lugar de echarte atrás.",
        "Bloquea con el exterior del antebrazo, hueso contra hueso, y gira el antebrazo hacia fuera para desviar el golpe lejos de tu línea central.",
        "Sostén el bloqueo un instante y vuelve a la guardia con la otra mano arriba."
      ],
      "mistakes": [
        "Blocking too wide and leaving the centre line open.",
        "Leaning away from the attack instead of stepping in to meet it.",
        "Using the hand instead of the forearm, so the block collapses."
      ],
      "mistakes_es": [
        "Bloquear demasiado abierto y dejar la línea central descubierta.",
        "Echarte atrás en lugar de entrar a recibir el ataque.",
        "Bloquear con la mano en vez del antebrazo, y que el bloqueo se hunda."
      ],
      "frames_ok": "review"
    },
    {
      "id": "nage.ko-soto-gake",
      "japanese": "Ko Soto Gake",
      "translation": "Minor outer hook",
      "translation_es": "Pequeño gancho exterior",
      "literal": "ko (minor) + soto (outer) + gake (hook)",
      "literal_es": "ko (pequeño) + soto (exterior) + gake (gancho)",
      "category": "nage",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Break uke's balance back onto their right leg, hook their right outer leg with your left foot and drive them down and back.",
      "cue_es": "Rómpele el equilibrio a uke hacia atrás sobre su pierna derecha, engancha su pierna exterior derecha con tu pie izquierdo y empújalo hacia abajo y atrás.",
      "common": 2,
      "source": {
        "title": "Ko Soto Gake",
        "channel": "Judo Life",
        "url": "https://www.youtube.com/watch?v=3xf3Z5BXPos",
        "start": 3
      },
      "frames": [
        {
          "src": "cards/nage.ko-soto-gake/01.jpg",
          "phase": "Grip",
          "source_time": 3
        },
        {
          "src": "cards/nage.ko-soto-gake/02.jpg",
          "phase": "Entry",
          "source_time": 7
        },
        {
          "src": "cards/nage.ko-soto-gake/03.jpg",
          "phase": "Throw",
          "source_time": 11
        },
        {
          "src": "cards/nage.ko-soto-gake/04.jpg",
          "phase": "Finish",
          "source_time": 14
        }
      ],
      "order": 68,
      "hero": 2,
      "views": 1898,
      "key_points": [
        "Grip uke's left lapel with your right hand and their right sleeve with your left.",
        "Step your right foot in close and break uke's balance back onto their right leg.",
        "Hook uke's right outer leg with your left foot and drive the hips down and back.",
        "Follow uke down and recover to a safe stance."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y su manga derecha con la izquierda.",
        "Entra con el pie derecho cerca y rómpale el equilibrio hacia atrás sobre su pierna derecha.",
        "Engancha la pierna exterior derecha de uke con tu pie izquierdo y empuja las caderas hacia abajo y atrás.",
        "Acompaña a uke en la caída y recupérate a una posición segura."
      ],
      "mistakes": [
        "Hooking the leg without breaking uke's balance first.",
        "Trying to lift uke instead of driving them down.",
        "Losing the grip as uke falls."
      ],
      "mistakes_es": [
        "Enganchar la pierna sin romper antes el equilibrio de uke.",
        "Intentar levantar a uke en lugar de empujarlo hacia abajo.",
        "Perder el agarre mientras uke cae."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.hiza-guruma",
      "japanese": "Hiza Guruma",
      "translation": "Knee wheel",
      "translation_es": "Rueda con la rodilla",
      "literal": "hiza (knee) + guruma (wheel)",
      "literal_es": "hiza (rodilla) + guruma (rueda)",
      "category": "nage",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Place the sole of your right foot on uke's left knee, break their balance forward and wheel them over it.",
      "cue_es": "Apoya la planta del pie derecho sobre la rodilla izquierda de uke, rómpele el equilibrio hacia delante y gíralo por encima de ella.",
      "common": 2,
      "source": {
        "title": "Hiza Guruma",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=JPJx9-oAVns",
        "start": 20
      },
      "frames": [
        {
          "src": "cards/nage.hiza-guruma/01.jpg",
          "phase": "Grip",
          "source_time": 18.5
        },
        {
          "src": "cards/nage.hiza-guruma/02.jpg",
          "phase": "Entry",
          "source_time": 19.5
        },
        {
          "src": "cards/nage.hiza-guruma/03.jpg",
          "phase": "Throw",
          "source_time": 20
        },
        {
          "src": "cards/nage.hiza-guruma/04.jpg",
          "phase": "Finish",
          "source_time": 22
        }
      ],
      "order": 69,
      "hero": 2,
      "views": 587620,
      "key_points": [
        "Grip uke's left lapel with your right hand and their right sleeve with your left.",
        "Step your left foot in close and break uke's balance forward.",
        "Place the sole of your right foot on uke's left knee and turn your hips to wheel them over it.",
        "Follow uke down and recover to a stable stance."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y su manga derecha con la izquierda.",
        "Entra con el pie izquierdo cerca y rómpele el equilibrio hacia delante.",
        "Apoya la planta del pie derecho sobre la rodilla izquierda de uke y gira las caderas para hacerlo girar por encima de ella.",
        "Acompaña a uke en la caída y recupérate a una posición estable."
      ],
      "mistakes": [
        "Stepping on the knee without breaking the balance.",
        "Turning too wide so uke escapes the wheel.",
        "Trying to lift uke with the arms instead of the hips."
      ],
      "mistakes_es": [
        "Pisar la rodilla sin romper el equilibrio.",
        "Girar demasiado abierto y que uke se escape del giro.",
        "Intentar levantar a uke con los brazos en lugar de con las caderas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.tai-otoshi",
      "japanese": "Tai Otoshi",
      "translation": "Body drop",
      "translation_es": "Caída del cuerpo",
      "literal": "tai (body) + otoshi (drop)",
      "literal_es": "tai (cuerpo) + otoshi (caída)",
      "category": "nage",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Turn your back to uke, drop your hips low and extend your right leg across their path to pull them over it.",
      "cue_es": "Gira la espalda hacia uke, baja las caderas y extiende la pierna derecha por delante de su camino para hacerlo caer por encima de ella.",
      "common": 2,
      "source": {
        "title": "Tai Otoshi",
        "channel": "Martial Arts around the World by Ben Hinson",
        "url": "https://www.youtube.com/watch?v=2hUAPsBrBLY",
        "start": 51.5
      },
      "frames": [
        {
          "src": "cards/nage.tai-otoshi/01.jpg",
          "phase": "Grip",
          "source_time": 52
        },
        {
          "src": "cards/nage.tai-otoshi/02.jpg",
          "phase": "Entry",
          "source_time": 52.6
        },
        {
          "src": "cards/nage.tai-otoshi/03.jpg",
          "phase": "Throw",
          "source_time": 53.55
        },
        {
          "src": "cards/nage.tai-otoshi/04.jpg",
          "phase": "Landing",
          "source_time": 54.2
        }
      ],
      "order": 70,
      "hero": 3,
      "views": 38981,
      "key_points": [
        "Grip uke's left lapel with your right hand and their right sleeve with your left.",
        "Break uke's balance forward and turn your back to them, stepping your left foot across.",
        "Drop your hips low and extend your right leg across uke's path as a block.",
        "Pull uke over the extended leg, not over the hip, and follow them down."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y su manga derecha con la izquierda.",
        "Rómpele el equilibrio hacia delante y gira la espalda hacia él, cruzando el pie izquierdo.",
        "Baja las caderas y extiende la pierna derecha por delante del camino de uke como bloqueo.",
        "Tira de uke por encima de la pierna extendida, no de la cadera, y acompáñalo en la caída."
      ],
      "mistakes": [
        "Trying to lift uke instead of dropping the hips.",
        "Extending the leg too late so uke steps over it.",
        "Pulling with the arms only and leaving the hips high."
      ],
      "mistakes_es": [
        "Intentar levantar a uke en lugar de bajar las caderas.",
        "Extender la pierna demasiado tarde y que uke la pase por encima.",
        "Tirar solo con los brazos y dejar las caderas altas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.sankyo",
      "japanese": "Sankyo",
      "translation": "Third teaching",
      "translation_es": "Tercera enseñanza",
      "literal": "san (three) + kyo (teaching)",
      "literal_es": "san (tres) + kyo (enseñanza)",
      "category": "katame",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Grip uke's right hand with your left hand, turn the wrist outward toward the little finger and press it down to lock the shoulder.",
      "cue_es": "Sujeta la mano derecha de uke con tu mano izquierda, gira la muñeca hacia fuera, hacia el dedo meñique, y presiónala hacia abajo para luxar el hombro.",
      "common": 2,
      "source": {
        "title": "Sankyo",
        "channel": "Shop4 Martial Arts",
        "url": "https://www.youtube.com/watch?v=MbY7K6X-Bzc",
        "start": 3
      },
      "frames": [
        {
          "src": "cards/katame.sankyo/01.jpg",
          "phase": "Grip",
          "source_time": 3
        },
        {
          "src": "cards/katame.sankyo/02.jpg",
          "phase": "Control",
          "source_time": 7
        },
        {
          "src": "cards/katame.sankyo/03.jpg",
          "phase": "Lock",
          "source_time": 11
        },
        {
          "src": "cards/katame.sankyo/04.jpg",
          "phase": "Pin",
          "source_time": 15
        }
      ],
      "order": 52,
      "hero": 2,
      "views": 276,
      "key_points": [
        "Control uke's right hand with your left hand, thumb on the back of the hand.",
        "Turn the wrist outward toward the little finger and press it down and across.",
        "Drive uke's elbow toward their head and keep your own base and posture.",
        "Hold the lock without jerking and release safely."
      ],
      "key_points_es": [
        "Controla la mano derecha de uke con tu mano izquierda, con el pulgar sobre el dorso de su mano.",
        "Gira la muñeca hacia fuera, hacia el dedo meñique, y presiónala hacia abajo y en diagonal.",
        "Lleva el codo de uke hacia su cabeza y mantén tu base y postura.",
        "Sostén la luxación sin dar tirones y suelta con seguridad."
      ],
      "mistakes": [
        "Twisting only with the arms.",
        "Letting uke's elbow bend and the lock escape.",
        "Applying force too early before the wrist is controlled."
      ],
      "mistakes_es": [
        "Girar solo con los brazos.",
        "Dejar que el codo de uke se doble y que la luxación se escape.",
        "Aplicar fuerza demasiado pronto, antes de controlar la muñeca."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.nikyo",
      "japanese": "Nikyo",
      "translation": "Second teaching",
      "translation_es": "Segunda enseñanza",
      "literal": "ni (two) + kyo (teaching)",
      "literal_es": "ni (dos) + kyo (enseñanza)",
      "category": "katame",
      "grade": "4th kyu",
      "grade_id": "4th",
      "belt": "Orange",
      "cue": "Grip uke's right hand with your left hand, bend the wrist inward toward the forearm and press down to lock the arm and shoulder.",
      "cue_es": "Sujeta la mano derecha de uke con tu mano izquierda, dobla la muñeca hacia dentro, hacia el antebrazo, y presiona hacia abajo para bloquear el brazo y el hombro.",
      "common": 2,
      "source": {
        "title": "Nikyo",
        "channel": "Wayne Sniffen",
        "url": "https://www.youtube.com/watch?v=xq5w74vBtiE",
        "start": 12
      },
      "frames": [
        {
          "src": "cards/katame.nikyo/01.jpg",
          "phase": "Grip"
        },
        {
          "src": "cards/katame.nikyo/03.jpg",
          "phase": "Lock"
        },
        {
          "src": "cards/katame.nikyo/04.jpg",
          "phase": "Pin"
        }
      ],
      "order": 53,
      "hero": 2,
      "views": 172,
      "key_points": [
        "Control uke's right hand with your left hand and keep their arm straight.",
        "Bend the wrist inward toward the forearm and press down and across.",
        "Guide the elbow toward their head and keep your base and posture.",
        "Hold the lock without jerking and release safely."
      ],
      "key_points_es": [
        "Controla la mano derecha de uke con tu mano izquierda y mantén su brazo recto.",
        "Dobla la muñeca hacia dentro, hacia el antebrazo, y presiona hacia abajo y en diagonal.",
        "Guía el codo hacia su cabeza y mantén tu base y postura.",
        "Sostén la luxación sin dar tirones y suelta con seguridad."
      ],
      "mistakes": [
        "Applying force with the arms only.",
        "Bending the wrist the wrong way so the lock escapes.",
        "Standing too high and losing the base."
      ],
      "mistakes_es": [
        "Aplicar fuerza solo con los brazos.",
        "Doblar la muñeca en la dirección equivocada y que la luxación se escape.",
        "Mantenerse demasiado alto y perder la base."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.kuzure-kesa-gatame",
      "japanese": "Kuzure Kesa Gatame",
      "translation": "Modified scarf hold",
      "translation_es": "Inmovilización en bufanda modificada",
      "literal": "kuzure (modified) + kesa (scarf) + gatame (hold)",
      "literal_es": "kuzure (modificada) + kesa (bufanda) + gatame (inmovilización)",
      "category": "osae",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Sit at uke's right side, clamp their right arm under your left armpit and control their far arm with your right arm.",
      "cue_es": "Siéntate al lado derecho de uke, sujeta su brazo derecho bajo tu axila izquierda y controla su brazo más lejano con el brazo derecho.",
      "common": 2,
      "source": {
        "title": "Kuzure Kesa Gatame",
        "channel": "Sampson Judo",
        "url": "https://www.youtube.com/watch?v=oXzrusNRq70",
        "start": 3
      },
      "frames": [
        {
          "src": "cards/osae.kuzure-kesa-gatame/01.jpg",
          "phase": "Entry",
          "source_time": 3
        },
        {
          "src": "cards/osae.kuzure-kesa-gatame/02.jpg",
          "phase": "Control",
          "source_time": 7
        },
        {
          "src": "cards/osae.kuzure-kesa-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 11
        },
        {
          "src": "cards/osae.kuzure-kesa-gatame/04.jpg",
          "phase": "Settle",
          "source_time": 15
        }
      ],
      "order": 75,
      "hero": 2,
      "views": 2092,
      "key_points": [
        "Sit at uke's right side and clamp their right arm under your left armpit.",
        "Reach your right arm under their left arm and control the far shoulder or arm.",
        "Keep your hips low and your legs wide for base, chest over uke.",
        "Hold the pin without sitting high and release safely."
      ],
      "key_points_es": [
        "Siéntate al lado derecho de uke y sujeta su brazo derecho bajo tu axila izquierda.",
        "Pasa el brazo derecho por debajo de su brazo izquierdo y controla el hombro o el brazo lejano.",
        "Mantén las caderas bajas y las piernas anchas para tener base, con el pecho sobre uke.",
        "Sostén la inmovilización sin sentarte alto y suelta con seguridad."
      ],
      "mistakes": [
        "Sitting too high and losing the pin.",
        "Leaving the far arm free to frame.",
        "Letting uke turn into you."
      ],
      "mistakes_es": [
        "Sentarse demasiado alto y perder la inmovilización.",
        "Dejar el brazo lejano libre para que uke haga fuerza.",
        "Dejar que uke gire hacia ti."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.kuzure-kami-shiho-gatame",
      "japanese": "Kuzure Kami Shiho Gatame",
      "translation": "Modified upper four-corner hold",
      "translation_es": "Inmovilización superior modificada de cuatro direcciones",
      "literal": "kuzure (modified) + kami (upper) + shiho (four corners) + gatame (hold)",
      "literal_es": "kuzure (modificada) + kami (superior) + shiho (cuatro esquinas) + gatame (inmovilización)",
      "category": "osae",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Kneel at uke's head, thread your arms under their shoulders to trap both arms and spread your legs wide over their chest.",
      "cue_es": "Arrodíllate junto a la cabeza de uke, pasa los brazos por debajo de sus hombros para atrapar ambos brazos y abre bien las piernas sobre su pecho.",
      "common": 2,
      "source": {
        "title": "Kuzure Kami Shiho Gatame",
        "channel": "Sampson Judo",
        "url": "https://www.youtube.com/watch?v=8ksl0RypJhM",
        "start": 8
      },
      "frames": [
        {
          "src": "cards/osae.kuzure-kami-shiho-gatame/01.jpg",
          "phase": "Entry",
          "source_time": 8
        },
        {
          "src": "cards/osae.kuzure-kami-shiho-gatame/02.jpg",
          "phase": "Control",
          "source_time": 16
        },
        {
          "src": "cards/osae.kuzure-kami-shiho-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 24
        },
        {
          "src": "cards/osae.kuzure-kami-shiho-gatame/04.jpg",
          "phase": "Settle",
          "source_time": 32
        }
      ],
      "order": 76,
      "hero": 2,
      "views": 1592,
      "key_points": [
        "Kneel at uke's head and thread your arms under their shoulders to trap both arms.",
        "Grip their belt or clasp your hands under their chest and keep your head up.",
        "Spread your legs wide with your hips low and your chest over their chest.",
        "Hold the pin without sitting high and release safely."
      ],
      "key_points_es": [
        "Arrodíllate a la cabecera de uke y pasa los brazos por debajo de sus hombros para atrapar ambos brazos.",
        "Agarra su cinturón o junta las manos bajo su pecho y mantén la cabeza alta.",
        "Abre bien las piernas con las caderas bajas y el pecho sobre el suyo.",
        "Sostén la inmovilización sin sentarte alto y suelta con seguridad."
      ],
      "mistakes": [
        "Sitting too high and losing the pin.",
        "Leaving uke's arms free to frame.",
        "Leaving space for uke to turn or bridge."
      ],
      "mistakes_es": [
        "Sentarse demasiado alto y perder la inmovilización.",
        "Dejar los brazos de uke libres para que haga fuerza.",
        "Dejar espacio para que uke gire o haga puente."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "shime.hadaka-jime",
      "japanese": "Hadaka Jime",
      "translation": "Naked choke",
      "translation_es": "Estrangulación a mano desnuda",
      "literal": "hadaka (naked) + jime (choke)",
      "literal_es": "hadaka (desnuda) + jime (estrangulación)",
      "category": "shime",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "From behind, slide your forearm around uke's neck with the palm up, put the other hand behind their head and close the choke with your chest and elbow.",
      "cue_es": "Desde detrás, pasa el antebrazo alrededor del cuello de uke con la palma hacia arriba, coloca la otra mano detrás de su cabeza y cierra la estrangulación con el pecho y el codo.",
      "common": 2,
      "source": {
        "title": "Hadaka Jime",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=9f0n8jez7iA",
        "start": 14
      },
      "frames": [
        {
          "src": "cards/shime.hadaka-jime/01.jpg",
          "phase": "Grip",
          "source_time": 14
        },
        {
          "src": "cards/shime.hadaka-jime/02.jpg",
          "phase": "Set",
          "source_time": 30
        },
        {
          "src": "cards/shime.hadaka-jime/03.jpg",
          "phase": "Squeeze",
          "source_time": 46
        },
        {
          "src": "cards/shime.hadaka-jime/04.jpg",
          "phase": "Finish",
          "source_time": 62
        }
      ],
      "order": 74,
      "hero": 2,
      "views": 242051,
      "key_points": [
        "Take uke's back, insert your hooks or close your legs behind them, and keep your hips tight against their hips.",
        "Slide the choking forearm around the neck with the palm facing up and the crook of the elbow under the chin.",
        "Place the other hand flat behind uke's head and push the head forward into the crook of the elbow.",
        "Close the choke by pulling the elbow back and expanding your chest, then release the moment uke taps."
      ],
      "key_points_es": [
        "Toma la espalda de uke, mete los ganchos o cierra las piernas por detrás y mantén tus caderas pegadas a las suyas.",
        "Desliza el antebrazo que estrangula alrededor del cuello con la palma hacia arriba y el hueco del codo bajo la barbilla.",
        "Apoya la otra mano plana detrás de la cabeza de uke y empuja la cabeza hacia el hueco del codo.",
        "Cierra la estrangulación llevando el codo hacia atrás y abriendo el pecho, y suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Squeezing with the arms only instead of the forearm and biceps.",
        "Leaving the neck loose, so there is no choke.",
        "Losing the back control and the head, so uke turns into you."
      ],
      "mistakes_es": [
        "Apretar solo con los brazos en lugar de con el antebrazo y el bíceps.",
        "Dejar el cuello suelto y quedarse sin estrangulación.",
        "Perder el control de la espalda y de la cabeza, y que uke se gire hacia ti."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.geri-jitsu-no-kata",
      "japanese": "Geri Jitsu no Kata",
      "translation": "Kick form",
      "translation_es": "Kata de patadas",
      "literal": "geri (kick) + jitsu (technique) + no (of) + kata (form)",
      "literal_es": "geri (patada) + jitsu (técnica) + no (de) + kata (forma)",
      "category": "kata",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Uke steps in with a front kick to your midsection; you turn your hips so the kick passes your side, then answer with your own front kick to the same target and repeat on the other side. It is demonstrated as a pre-arranged set; this atlas does not enumerate its steps.",
      "cue_es": "Uke entra con una patada frontal a tu zona media; giras las caderas para que la patada pase por tu costado y después respondes con tu propia patada frontal al mismo objetivo, repitiendo por el otro lado. Se demuestra como una serie preestablecida; este atlas no enumera sus pasos.",
      "common": 2,
      "source": {
        "title": "Geri Jitsu no Kata - 3º Kyu Cinturón Verde",
        "channel": "Feajjyda Defedera",
        "url": "https://www.youtube.com/watch?v=yH-80hjIB_I",
        "start": 26.5
      },
      "frames": [
        {
          "src": "cards/kata.geri-jitsu-no-kata/01.jpg",
          "phase": "Uke steps in",
          "source_time": 26.5
        },
        {
          "src": "cards/kata.geri-jitsu-no-kata/02.jpg",
          "phase": "Guards set",
          "source_time": 30
        },
        {
          "src": "cards/kata.geri-jitsu-no-kata/03.jpg",
          "phase": "Front kick",
          "source_time": 67.5
        },
        {
          "src": "cards/kata.geri-jitsu-no-kata/04.jpg",
          "phase": "Kick retracts",
          "source_time": 67.7
        },
        {
          "src": "cards/kata.geri-jitsu-no-kata/05.jpg",
          "phase": "Guard reset",
          "source_time": 68.2
        },
        {
          "src": "cards/kata.geri-jitsu-no-kata/06.jpg",
          "phase": "Second pass",
          "source_time": 76.5
        }
      ],
      "order": 78,
      "hero": 3,
      "views": 15324,
      "key_points": [
        "Take the opening posture at kicking distance with your hands up, and let uke start the first attack.",
        "As uke steps in and drives a front kick at your midsection, pivot on the front foot and turn your hips so the kick travels past your side.",
        "Keep your hands up and your balance, then counter with a rear-leg front kick into uke's midsection, chambering the knee and driving the ball of the foot through the target.",
        "Rechamber the knee, set the foot down, step back to the opening posture and repeat the whole form on the other side."
      ],
      "key_points_es": [
        "Toma la posición inicial a distancia de patada con las manos arriba, y deja que uke empiece el primer ataque.",
        "Cuando uke entra y lanza una patada frontal a tu zona media, pivota sobre el pie delantero y gira las caderas para que la patada pase por tu costado.",
        "Mantén las manos arriba y el equilibrio, y contraataca con una patada frontal de la pierna trasera a la zona media de uke, recogiendo la rodilla y clavando la base de los dedos.",
        "Vuelve a recoger la rodilla, apoya el pie, retrocede a la posición inicial y repite toda la forma por el otro lado."
      ],
      "mistakes": [
        "Kicking without chambering the knee, so the leg swings instead of driving.",
        "Dropping the guard as the leg travels, leaving the head open.",
        "Losing balance on the support leg and drifting off the line."
      ],
      "mistakes_es": [
        "Patear sin recoger la rodilla, y que la pierna se balancee en lugar de empujar.",
        "Bajar la guardia mientras la pierna viaja y dejar la cabeza descubierta.",
        "Perder el equilibrio sobre la pierna de apoyo y salirse de la línea."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.katame-jitsu-no-kata",
      "japanese": "Katame Jitsu no Kata",
      "translation": "Control form",
      "translation_es": "Kata de control",
      "literal": "katame (control) + jitsu (technique) + no (of) + kata (form)",
      "literal_es": "katame (control) + jitsu (técnica) + no (de) + kata (forma)",
      "category": "kata",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "Uke attacks first with a hold, you keep your hips low to escape and answer with a lock or pin of your own, then repeat the set on the other side. It is demonstrated as a pre-arranged set; this atlas does not enumerate its steps.",
      "cue_es": "Uke ataca primero con una inmovilización; tú mantienes las caderas bajas para escapar y respondes con una luxación o un control propio, y después repites la serie por el otro lado. Se demuestra como una serie preestablecida; este atlas no enumera sus pasos.",
      "common": 2,
      "source": {
        "title": "Katame Jitsu no Kata - 2º Kyu Cinturón Azul",
        "channel": "Feajjyda Defedera",
        "url": "https://www.youtube.com/watch?v=QDw5PZGxbVg",
        "start": 21.5
      },
      "frames": [
        {
          "src": "cards/kata.katame-jitsu-no-kata/01.jpg",
          "phase": "Entry throw",
          "source_time": 21.5
        },
        {
          "src": "cards/kata.katame-jitsu-no-kata/02.jpg",
          "phase": "First pin",
          "source_time": 25
        },
        {
          "src": "cards/kata.katame-jitsu-no-kata/03.jpg",
          "phase": "Standing lock",
          "source_time": 35.5
        },
        {
          "src": "cards/kata.katame-jitsu-no-kata/04.jpg",
          "phase": "Ground control",
          "source_time": 50.5
        },
        {
          "src": "cards/kata.katame-jitsu-no-kata/05.jpg",
          "phase": "Kneeling lock",
          "source_time": 60.5
        },
        {
          "src": "cards/kata.katame-jitsu-no-kata/06.jpg",
          "phase": "Final pin",
          "source_time": 76
        }
      ],
      "order": 79,
      "hero": 2,
      "views": 16090,
      "key_points": [
        "Take the opening posture face to face, close in and take the gripping position the form requires.",
        "Uke applies the first hold or lock: keep your hips low and your base wide, and escape by turning into uke rather than pushing away.",
        "Once you are free, apply your own lock or pin, controlling the elbow, the head or the hips before you add any pressure.",
        "Release cleanly, return to the opening posture and repeat the same set on the other side."
      ],
      "key_points_es": [
        "Toma la posición inicial cara a cara, acércate y toma el agarre que pide la forma.",
        "Uke aplica la primera inmovilización o luxación: mantén las caderas bajas y la base ancha, y escapa girándote hacia uke en lugar de empujar hacia atrás.",
        "Cuando estés libre, aplica tu propia luxación o inmovilización, controlando el codo, la cabeza o las caderas antes de añadir presión.",
        "Suelta con limpieza, vuelve a la posición inicial y repite la misma serie por el otro lado."
      ],
      "mistakes": [
        "Applying pressure before controlling the position.",
        "Sitting too high and losing the base.",
        "Rushing the escapes and skipping the transitions."
      ],
      "mistakes_es": [
        "Aplicar presión antes de controlar la posición.",
        "Quedarte demasiado alto y perder la base.",
        "Ir con prisa en las escapadas y saltarte las transiciones."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.seme-kata",
      "japanese": "Seme Kata",
      "translation": "Attack form",
      "translation_es": "Kata de ataque",
      "literal": "seme (attack) + kata (form)",
      "literal_es": "seme (ataque) + kata (forma)",
      "category": "kata",
      "grade": "3rd kyu",
      "grade_id": "3rd",
      "belt": "Green",
      "cue": "From the opening position, tori sits on the mat with uke lying between his legs, removes one knee to come up to kesa-gatame and repeats on the other side. It is demonstrated as a pre-arranged set; this atlas does not enumerate its steps.",
      "cue_es": "Desde la posición inicial, tori se sienta en el tatami con uke tumbado entre sus piernas, retira una rodilla para subir a kesa-gatame y repite por el otro lado. Se demuestra como una serie preestablecida; este atlas no enumera sus pasos.",
      "common": 2,
      "source": {
        "title": "Seme Kata",
        "channel": "Juan Mayoral Jiu-Jitsu",
        "url": "https://www.youtube.com/watch?v=xJ7e1ZSneao",
        "start": 4
      },
      "frames": [
        {
          "src": "cards/kata.seme-kata/01.jpg",
          "phase": "Start",
          "source_time": 4
        },
        {
          "src": "cards/kata.seme-kata/02.jpg",
          "phase": "First",
          "source_time": 10
        },
        {
          "src": "cards/kata.seme-kata/03.jpg",
          "phase": "Second",
          "source_time": 16
        },
        {
          "src": "cards/kata.seme-kata/04.jpg",
          "phase": "Third",
          "source_time": 22
        },
        {
          "src": "cards/kata.seme-kata/05.jpg",
          "phase": "Fourth",
          "source_time": 28
        },
        {
          "src": "cards/kata.seme-kata/06.jpg",
          "phase": "Finish",
          "source_time": 34
        }
      ],
      "order": 80,
      "hero": 3,
      "views": 4684,
      "key_points": [
        "Begin seated on the mat with uke lying between your legs and your hands controlling their upper body.",
        "Remove one knee, turn your hips and come up to kesa-gatame with your arm clamping uke's near arm.",
        "Settle the pin with your hips low and your base wide.",
        "Return to the seated position, repeat on the other side and close the form."
      ],
      "key_points_es": [
        "Comienza sentado en el tatami con uke tumbado entre tus piernas y las manos controlando su tren superior.",
        "Retira una rodilla, gira las caderas y sube a kesa-gatame con el brazo sujetando el brazo cercano de uke.",
        "Asienta la inmovilización con las caderas bajas y la base ancha.",
        "Vuelve a la posición sentada, repite por el otro lado y cierra la forma."
      ],
      "mistakes": [
        "Coming up without controlling uke's upper body.",
        "Sitting too high in kesa-gatame and losing the pin.",
        "Rushing the transition and losing the order."
      ],
      "mistakes_es": [
        "Subir sin controlar el tren superior de uke.",
        "Sentarse demasiado alto en kesa-gatame y perder la inmovilización.",
        "Ir con prisa en la transición y perder el orden."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.kagi-tsuki",
      "japanese": "Kagi Tsuki",
      "translation": "Hook punch",
      "translation_es": "Puñetazo en gancho",
      "literal": "kagi (hook) + tsuki (punch)",
      "literal_es": "kagi (gancho) + tsuki (puñetazo)",
      "category": "atemi",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Whip the fist in a tight horizontal hook, elbow high and leading.",
      "cue_es": "Lanza el puño en un gancho horizontal corto, con el codo alto y el puño guiando el arco.",
      "common": 2,
      "source": {
        "title": "Kagi Tsuki",
        "channel": "NATIONAL KARATE KOBUDO FEDERATION",
        "url": "https://www.youtube.com/watch?v=s3UbYvAe1ME",
        "start": 2
      },
      "frames": [
        {
          "src": "cards/atemi.kagi-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 0
        },
        {
          "src": "cards/atemi.kagi-tsuki/02.jpg",
          "phase": "Chamber",
          "source_time": 2
        },
        {
          "src": "cards/atemi.kagi-tsuki/03.jpg",
          "phase": "Strike",
          "source_time": 4
        },
        {
          "src": "cards/atemi.kagi-tsuki/04.jpg",
          "phase": "Retract",
          "source_time": 7
        }
      ],
      "order": 81,
      "hero": 2,
      "views": 4475,
      "key_points": [
        "From guard, lift the striking elbow to shoulder height and keep the fist close to the chest.",
        "Rotate the hips and torso into the strike so the fist travels a short horizontal arc from the outside toward the centre.",
        "Strike with the first two knuckles, keep the elbow bent about ninety degrees, and snap the fist back to guard."
      ],
      "key_points_es": [
        "Desde la guardia, sube el codo que golpea a la altura del hombro y mantén el puño cerca del pecho.",
        "Gira las caderas y el torso hacia el golpe para que el puño recorra un arco horizontal corto desde fuera hacia el centro.",
        "Golpea con los dos primeros nudillos, mantén el codo flexionado unos noventa grados y devuelve el puño a la guardia."
      ],
      "mistakes": [
        "Swinging the arm wide from the shoulder and telegraphing the hook.",
        "Dropping the elbow so the punch becomes a low, weak swing.",
        "Straightening the arm too far and leaving the guard open."
      ],
      "mistakes_es": [
        "Balancear el brazo desde el hombro y anunciar el gancho.",
        "Bajar el codo y convertir el golpe en un balanceo bajo y débil.",
        "Estirar demasiado el brazo y dejar la guardia abierta."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.tetsui-uchi",
      "japanese": "Tetsui Uchi",
      "translation": "Hammer-fist strike",
      "translation_es": "Golpe con el puño de martillo",
      "literal": "tetsui (hammer fist) + uchi (strike)",
      "literal_es": "tetsui (puño de martillo) + uchi (golpe)",
      "category": "atemi",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Drop the bottom edge of the clenched fist like a hammer, driving with the body.",
      "cue_es": "Deja caer el borde inferior del puño cerrado como un martillo, impulsando con el cuerpo.",
      "common": 2,
      "source": {
        "title": "Tetsui Uchi",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=2p0G0wavUBo",
        "start": 15
      },
      "frames": [
        {
          "src": "cards/atemi.tetsui-uchi/01.jpg",
          "phase": "Guard",
          "source_time": 13
        },
        {
          "src": "cards/atemi.tetsui-uchi/02.jpg",
          "phase": "Chamber",
          "source_time": 14
        },
        {
          "src": "cards/atemi.tetsui-uchi/03.jpg",
          "phase": "Strike",
          "source_time": 17
        },
        {
          "src": "cards/atemi.tetsui-uchi/04.jpg",
          "phase": "Retract",
          "source_time": 21
        }
      ],
      "order": 82,
      "hero": 2,
      "views": 513,
      "key_points": [
        "Raise the fist to head height with the elbow bent and the wrist locked.",
        "Drop the body weight and rotate the hips as the fist falls in a straight, slightly diagonal line.",
        "Strike with the bottom edge of the fist, let the body weight follow through, and recover to guard."
      ],
      "key_points_es": [
        "Sube el puño a la altura de la cabeza con el codo flexionado y la muñeca firme.",
        "Baja el peso del cuerpo y gira las caderas mientras el puño cae en una línea recta y ligeramente diagonal.",
        "Golpea con el borde inferior del puño, deja que el peso del cuerpo acompañe el golpe y vuelve a la guardia."
      ],
      "mistakes": [
        "Swinging the arm wide instead of dropping the fist straight down.",
        "Bending the wrist at impact and losing the striking surface.",
        "Using only the arm and forgetting the body drop."
      ],
      "mistakes_es": [
        "Balancear el brazo en lugar de dejar caer el puño en vertical.",
        "Doblar la muñeca en el impacto y perder la superficie de golpeo.",
        "Usar solo el brazo y olvidar la bajada del cuerpo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.mikazuki-geri",
      "japanese": "Mikazuki Geri",
      "translation": "Crescent kick",
      "translation_es": "Patada en media luna",
      "literal": "mikazuki (crescent) + geri (kick)",
      "literal_es": "mikazuki (media luna) + geri (patada)",
      "category": "atemi",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Swing the leg in a crescent arc across the centreline, pivoting on the support foot.",
      "cue_es": "Traza un arco de media luna con la pierna, girando sobre el pie de apoyo.",
      "common": 2,
      "source": {
        "title": "Mikazuki Geri",
        "channel": "NATIONAL KARATE KOBUDO FEDERATION",
        "url": "https://www.youtube.com/watch?v=mODTw8-EI-4",
        "start": 2
      },
      "frames": [
        {
          "src": "cards/atemi.mikazuki-geri/01.jpg",
          "phase": "Guard",
          "source_time": 8
        },
        {
          "src": "cards/atemi.mikazuki-geri/02.jpg",
          "phase": "Chamber",
          "source_time": 9
        },
        {
          "src": "cards/atemi.mikazuki-geri/03.jpg",
          "phase": "Swing",
          "source_time": 10
        },
        {
          "src": "cards/atemi.mikazuki-geri/04.jpg",
          "phase": "Retract",
          "source_time": 11
        }
      ],
      "order": 83,
      "hero": 2,
      "views": 7256,
      "key_points": [
        "Pivot on the support foot and chamber the knee before the leg travels.",
        "Swing the lower leg in a crescent arc across the centreline and strike with the sole or the ball of the foot.",
        "Rechamber the knee and recover to a stable stance with the guard up."
      ],
      "key_points_es": [
        "Gira sobre el pie de apoyo y carga la rodilla antes de que la pierna se desplace.",
        "Balancea la parte inferior de la pierna en un arco de media luna a través de la línea central y golpea con la planta o la base de los dedos del pie.",
        "Vuelve a cargar la rodilla y recupérate a una posición estable con la guardia arriba."
      ],
      "mistakes": [
        "Leaning back and losing balance on the support leg.",
        "Swinging the leg straight instead of chambering the knee.",
        "Letting the leg drop without control after the strike."
      ],
      "mistakes_es": [
        "Inclinarse hacia atrás y perder el equilibrio sobre la pierna de apoyo.",
        "Balancear la pierna estirada en lugar de cargar la rodilla.",
        "Dejar caer la pierna sin control después del golpe."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.morote-uke",
      "japanese": "Morote Uke",
      "translation": "Two-handed block",
      "translation_es": "Bloqueo con ambas manos",
      "literal": "morote (both hands) + uke (block)",
      "literal_es": "morote (ambas manos) + uke (bloqueo)",
      "category": "uke",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Reinforce the blocking forearm with the other hand and stop the attack at the centreline.",
      "cue_es": "Refuerza el antebrazo que bloquea con la otra mano y frena el ataque en la línea central.",
      "common": 2,
      "source": {
        "title": "Morote Uke",
        "channel": "KumiteJyutsu",
        "url": "https://www.youtube.com/watch?v=mDaQGciw8OU",
        "start": 3
      },
      "frames": [
        {
          "src": "cards/uke.morote-uke/01.jpg",
          "phase": "Guard",
          "source_time": 2
        },
        {
          "src": "cards/uke.morote-uke/02.jpg",
          "phase": "Block",
          "source_time": 3
        },
        {
          "src": "cards/uke.morote-uke/03.jpg",
          "phase": "Return",
          "source_time": 5
        }
      ],
      "order": 84,
      "hero": 2,
      "views": 1290,
      "key_points": [
        "Bring the blocking forearm across the centreline with the fist at shoulder height and the elbow close to the body.",
        "Support the blocking forearm with the other hand near the elbow, keeping the wrist firm.",
        "Turn the hips slightly into the block and meet the attack with the forearm rather than reaching for it."
      ],
      "key_points_es": [
        "Lleva el antebrazo que bloquea a través de la línea central con el puño a la altura del hombro y el codo cerca del cuerpo.",
        "Refuerza el antebrazo que bloquea con la otra mano cerca del codo, manteniendo la muñeca firme.",
        "Gira ligeramente las caderas hacia el bloqueo y recibe el ataque con el antebrazo en lugar de ir a buscarlo."
      ],
      "mistakes": [
        "Blocking too wide and leaving the centreline open.",
        "Leaning away from the attack instead of meeting it.",
        "Supporting the arm too far from the elbow or letting the wrist collapse."
      ],
      "mistakes_es": [
        "Bloquear demasiado abierto y dejar la línea central descubierta.",
        "Inclinarse lejos del ataque en lugar de recibirlo.",
        "Apoyar el brazo demasiado lejos del codo o dejar que la muñeca se hunda."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.o-soto-gari",
      "japanese": "O Soto Gari",
      "translation": "Major outer reap",
      "translation_es": "Gran siega exterior",
      "literal": "o (major) + soto (outer) + gari (reap)",
      "literal_es": "o (grande) + soto (exterior) + gari (siega)",
      "category": "nage",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Drive uke backward and reap the outer leg with a long, strong leg.",
      "cue_es": "Empuja a uke hacia atrás y siega la pierna exterior con una pierna larga y firme.",
      "common": 2,
      "source": {
        "title": "O Soto Gari",
        "channel": "The Judokai Network",
        "url": "https://www.youtube.com/watch?v=YEty3B3GXWA",
        "start": 5
      },
      "frames": [
        {
          "src": "cards/nage.o-soto-gari/01.jpg",
          "phase": "Grip",
          "source_time": 7
        },
        {
          "src": "cards/nage.o-soto-gari/02.jpg",
          "phase": "Reap",
          "source_time": 8.5
        },
        {
          "src": "cards/nage.o-soto-gari/03.jpg",
          "phase": "Lift",
          "source_time": 9.5
        },
        {
          "src": "cards/nage.o-soto-gari/04.jpg",
          "phase": "Throw",
          "source_time": 11
        }
      ],
      "order": 86,
      "hero": 2,
      "views": 1667,
      "key_points": [
        "Kuzushi: grip the collar and sleeve and push uke backward so the weight loads the right leg.",
        "Tsukuri: step the left foot outside uke's right foot and keep the body close.",
        "Kake: swing the right leg outside uke's right leg and reap it backward and upward while the hips drive forward.",
        "Follow uke down and recover your balance."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): agarra la solapa y la manga, y empuja a uke hacia atrás para cargar su peso en la pierna derecha.",
        "Tsukuri (entrada): da un paso con el pie izquierdo por fuera del pie derecho de uke y mantén el cuerpo cerca.",
        "Kake (remate): balancea la pierna derecha por fuera de la pierna derecha de uke y siégala hacia atrás y hacia arriba mientras las caderas empujan hacia delante.",
        "Acompaña a uke en la caída y recupera el equilibrio."
      ],
      "mistakes": [
        "Reaping with a bent leg or without lifting uke's leg.",
        "Pushing with the arms only and not driving the hips.",
        "Stepping too far away and leaving uke's right leg unloaded."
      ],
      "mistakes_es": [
        "Segar con la pierna flexionada o sin levantar la pierna de uke.",
        "Empujar solo con los brazos y no impulsar las caderas.",
        "Dar el paso demasiado lejos y dejar la pierna derecha de uke sin cargar."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.tsuri-goshi",
      "japanese": "Tsuri Goshi",
      "translation": "Lifting hip throw",
      "translation_es": "Proyección de cadera con elevación",
      "literal": "tsuri (lifting) + goshi (hip)",
      "literal_es": "tsuri (elevación) + goshi (cadera)",
      "category": "nage",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Take a high collar and sleeve grip, lift uke onto your hip and turn them over it, keeping their feet off the mat.",
      "cue_es": "Agarra la solapa alta y la manga, eleva a uke sobre tu cadera y gíralo por encima, manteniendo sus pies fuera del tatami.",
      "common": 2,
      "source": {
        "title": "Tsuri Goshi",
        "channel": "Judo Life",
        "url": "https://www.youtube.com/watch?v=W63pyHfM6mU",
        "start": 5
      },
      "frames": [
        {
          "src": "cards/nage.tsuri-goshi/01.jpg",
          "phase": "Turn",
          "source_time": 13
        },
        {
          "src": "cards/nage.tsuri-goshi/02.jpg",
          "phase": "Hips In",
          "source_time": 14
        },
        {
          "src": "cards/nage.tsuri-goshi/03.jpg",
          "phase": "Lift",
          "source_time": 15
        },
        {
          "src": "cards/nage.tsuri-goshi/04.jpg",
          "phase": "Throw",
          "source_time": 16
        }
      ],
      "order": 87,
      "hero": 2,
      "views": 2811,
      "key_points": [
        "Kuzushi: grip the back of uke's collar with the right hand and the sleeve with the left, then pull uke forward and up onto the toes.",
        "Tsukuri: turn your back in and place the hips under uke's hips while the collar hand keeps uke close.",
        "Kake: lift with the legs and the collar hand and wheel uke over the hip.",
        "Follow uke down and keep control of the sleeve."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): agarra la parte trasera de la solapa de uke con la mano derecha y la manga con la izquierda; después atrae a uke hacia delante y hacia arriba hasta las puntas de los pies.",
        "Tsukuri (entrada): gira la espalda y coloca las caderas debajo de las de uke mientras la mano de la solapa lo mantiene pegado.",
        "Kake (remate): eleva con las piernas y la mano de la solapa, y gira a uke por encima de la cadera.",
        "Acompaña a uke en la caída y mantén el control de la manga."
      ],
      "mistakes": [
        "Taking a shallow collar grip and letting uke stay upright.",
        "Bending at the waist instead of lowering the hips under uke.",
        "Trying to lift with the arms instead of the legs."
      ],
      "mistakes_es": [
        "Agarrar la solapa demasiado arriba y dejar que uke se mantenga erguido.",
        "Doblar la cintura en lugar de bajar las caderas debajo de uke.",
        "Intentar levantar con los brazos en lugar de con las piernas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.tsuri-komi-goshi",
      "japanese": "Tsuri Komi Goshi",
      "translation": "Lifting pulling hip throw",
      "translation_es": "Proyección de cadera con elevación y tirón",
      "literal": "tsuri (lifting) + komi (pulling) + goshi (hip)",
      "literal_es": "tsuri (elevación) + komi (tirón) + goshi (cadera)",
      "category": "nage",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Take the high lapel and the sleeve, pull uke up onto the toes and tight to your back, then lift with the legs and wheel them over the hip.",
      "cue_es": "Agarra la solapa alta y la manga, sube a uke a las puntas de los pies y pégalo a tu espalda; después eleva con las piernas y gíralo por encima de la cadera.",
      "common": 2,
      "source": {
        "title": "Tsuri Komi Goshi",
        "channel": "The Judokai Network",
        "url": "https://www.youtube.com/watch?v=Fj3OSpSKuWk",
        "start": 5
      },
      "frames": [
        {
          "src": "cards/nage.tsuri-komi-goshi/01.jpg",
          "phase": "Grip",
          "source_time": 4
        },
        {
          "src": "cards/nage.tsuri-komi-goshi/02.jpg",
          "phase": "Hips In",
          "source_time": 5
        },
        {
          "src": "cards/nage.tsuri-komi-goshi/03.jpg",
          "phase": "Lift",
          "source_time": 7
        },
        {
          "src": "cards/nage.tsuri-komi-goshi/04.jpg",
          "phase": "Throw",
          "source_time": 9
        }
      ],
      "order": 88,
      "hero": 2,
      "views": 689,
      "key_points": [
        "Kuzushi: grip the left lapel with the right hand and the right sleeve with the left, then pull uke forward and up so the weight leaves the heels.",
        "Tsukuri: turn the hips under uke's centre and keep uke tight against your back.",
        "Kake: lift with the legs and wheel uke over the hip while the lapel hand pulls up and across.",
        "Follow uke down without letting the sleeve go."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): agarra la solapa izquierda con la mano derecha y la manga derecha con la izquierda; después atrae a uke hacia delante y hacia arriba para que el peso salga de los talones.",
        "Tsukuri (entrada): gira las caderas debajo del centro de uke y mantenlo pegado a tu espalda.",
        "Kake (remate): eleva con las piernas y gira a uke por encima de la cadera mientras la mano de la solapa tira hacia arriba y hacia el otro lado.",
        "Acompaña a uke en la caída sin soltar la manga."
      ],
      "mistakes": [
        "Letting uke's arm go loose and giving them room to block.",
        "Turning too shallow and leaving a gap between the hips and uke.",
        "Bending at the waist and pulling with the arms only."
      ],
      "mistakes_es": [
        "Dejar el brazo de uke suelto y darle espacio para bloquear.",
        "Girar demasiado poco y dejar un hueco entre las caderas y uke.",
        "Doblar la cintura y tirar solo con los brazos."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.harai-goshi",
      "japanese": "Harai Goshi",
      "translation": "Sweeping hip throw",
      "translation_es": "Proyección de cadera con barrido",
      "literal": "harai (sweep) + goshi (hip)",
      "literal_es": "harai (barrido) + goshi (cadera)",
      "category": "nage",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Turn your back into uke, load them onto your hip and sweep their near leg away with the back of your thigh as you turn.",
      "cue_es": "Gira la espalda hacia uke, cárgalo sobre la cadera y barre su pierna cercana con la parte posterior del muslo al girar.",
      "common": 2,
      "source": {
        "title": "Harai Goshi",
        "channel": "The Judokai Network",
        "url": "https://www.youtube.com/watch?v=HBewMCdiylc",
        "start": 5
      },
      "frames": [
        {
          "src": "cards/nage.harai-goshi/01.jpg",
          "phase": "Grip",
          "source_time": 7
        },
        {
          "src": "cards/nage.harai-goshi/02.jpg",
          "phase": "Hips In",
          "source_time": 8
        },
        {
          "src": "cards/nage.harai-goshi/03.jpg",
          "phase": "Reap",
          "source_time": 9
        },
        {
          "src": "cards/nage.harai-goshi/04.jpg",
          "phase": "Throw",
          "source_time": 10
        }
      ],
      "order": 89,
      "hero": 2,
      "views": 850,
      "key_points": [
        "Kuzushi: grip the collar and sleeve and pull uke forward and to the right so the weight moves onto the toes.",
        "Tsukuri: turn your back in and place the hip under uke's centre.",
        "Kake: sweep the right leg across uke's legs from behind and finish with the hip rotation.",
        "Follow uke down and keep the sleeve controlled as you land."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): agarra la solapa y la manga, y atrae a uke hacia delante y a la derecha para que el peso pase a las puntas de los pies.",
        "Tsukuri (entrada): gira la espalda y coloca la cadera debajo del centro de uke.",
        "Kake (remate): barre la pierna derecha a través de las piernas de uke desde atrás y termina con el giro de la cadera.",
        "Acompaña a uke en la caída y conserva el control del brazo."
      ],
      "mistakes": [
        "Sweeping the leg too low or with a bent knee.",
        "Placing the hip too far away and letting uke step around.",
        "Stopping the sweep halfway through the throw."
      ],
      "mistakes_es": [
        "Segar la pierna demasiado baja o con la rodilla flexionada.",
        "Colocar la cadera demasiado lejos y dejar que uke rodee el paso.",
        "Detener el barrido a mitad de la proyección."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.sukui-nage",
      "japanese": "Sukui Nage",
      "translation": "Scooping throw",
      "translation_es": "Proyección de recogida de piernas",
      "literal": "sukui (scoop) + nage (throw)",
      "literal_es": "sukui (cuchara) + nage (proyección)",
      "category": "nage",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Step in, drive the shoulder into uke's midsection, slide both arms behind the knees and scoop the legs up as you sit back.",
      "cue_es": "Entra, empuja con el hombro contra el torso de uke, desliza los dos brazos por detrás de las rodillas y recoge las piernas mientras te sientas hacia atrás.",
      "common": 2,
      "source": {
        "title": "Sukui Nage",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=vU6aJ2kFxoI",
        "start": 40
      },
      "frames": [
        {
          "src": "cards/nage.sukui-nage/01.jpg",
          "phase": "Grip",
          "source_time": 40
        },
        {
          "src": "cards/nage.sukui-nage/02.jpg",
          "phase": "Scoop",
          "source_time": 43
        },
        {
          "src": "cards/nage.sukui-nage/03.jpg",
          "phase": "Throw",
          "source_time": 46
        },
        {
          "src": "cards/nage.sukui-nage/04.jpg",
          "phase": "Completion",
          "source_time": 49
        }
      ],
      "order": 90,
      "hero": 2,
      "views": 402486,
      "key_points": [
        "Kuzushi: close the distance, control the belt or trunk, and tip uke's weight back.",
        "Tsukuri: squat with the hips low and slide both arms behind uke's knees, releasing the belt.",
        "Kake: scoop the legs up and lift with the legs while tipping uke backward.",
        "Follow uke down and keep the grip until the landing is controlled."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): acorta la distancia, controla el cinturón o el tronco y vuelca el peso de uke hacia atrás.",
        "Tsukuri (entrada): baja en cuclillas con las caderas bajas y desliza los dos brazos por detrás de las rodillas de uke, soltando el cinturón.",
        "Kake (remate): recoge las piernas y eleva con las piernas mientras vuelcas a uke hacia atrás.",
        "Acompaña a uke en la caída y mantén el agarre hasta controlar el aterrizaje."
      ],
      "mistakes": [
        "Bending at the waist instead of squatting with the hips.",
        "Trying to lift uke with the arms only.",
        "Losing the grip or letting uke's legs slip away."
      ],
      "mistakes_es": [
        "Doblar la cintura en lugar de bajar en cuclillas con las caderas.",
        "Intentar levantar a uke solo con los brazos.",
        "Perder el agarre o dejar que las piernas de uke se escapen."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.ude-garami",
      "japanese": "Ude Garami",
      "translation": "Entangled arm lock",
      "translation_es": "Luxación de brazo entrelazada",
      "literal": "ude (arm) + garami (entangled)",
      "literal_es": "ude (brazo) + garami (entrelazada)",
      "category": "katame",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Bend the arm and twist it into the body to lock the shoulder.",
      "cue_es": "Flexiona el brazo y gíralo contra el cuerpo para luxar el hombro.",
      "common": 2,
      "source": {
        "title": "Ude Garami",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=AIlTvZb4RlE",
        "start": 40
      },
      "frames": [
        {
          "src": "cards/katame.ude-garami/01.jpg",
          "phase": "Grip",
          "source_time": 40
        },
        {
          "src": "cards/katame.ude-garami/02.jpg",
          "phase": "Entangle",
          "source_time": 43
        },
        {
          "src": "cards/katame.ude-garami/03.jpg",
          "phase": "Lock applied",
          "source_time": 48
        },
        {
          "src": "cards/katame.ude-garami/04.jpg",
          "phase": "Control",
          "source_time": 72
        }
      ],
      "order": 92,
      "hero": 2,
      "views": 250997,
      "key_points": [
        "This is a shoulder lock: trap uke's wrist with the near hand and grip the elbow or upper arm with the other.",
        "Bend the elbow to about ninety degrees and pin the elbow to the mat or against your body.",
        "Rotate the forearm in a tight arc toward uke's head while keeping the elbow pinned, and release as soon as uke taps."
      ],
      "key_points_es": [
        "Es una luxación de hombro: atrapa la muñeca de uke con la mano más cercana y agarra el codo o la parte superior del brazo con la otra.",
        "Flexiona el codo unos noventa grados y fija el codo en el tatami o contra tu cuerpo.",
        "Gira el antebrazo en un arco corto hacia la cabeza de uke mientras mantienes el codo fijo; suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Applying pressure before controlling the elbow.",
        "Letting the elbow lift off the mat.",
        "Rotating the wrist instead of the shoulder or jerking the arm."
      ],
      "mistakes_es": [
        "Aplicar presión antes de controlar el codo.",
        "Dejar que el codo se levante del tatami.",
        "Girar la muñeca en lugar del hombro o dar tirones bruscos al brazo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "shime.kata-juji-jime",
      "japanese": "Kata Juji Jime",
      "translation": "One-hand cross choke",
      "translation_es": "Estrangulación en cruz a una mano",
      "literal": "kata (one side) + juji (cross) + jime (choke)",
      "literal_es": "kata (un lado) + juji (cruz) + jime (estrangulación)",
      "category": "shime",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Cross the hands on the collar with one palm up and one palm down.",
      "cue_es": "Cruza las manos en la solapa con una palma hacia arriba y otra hacia abajo.",
      "common": 2,
      "source": {
        "title": "Kata Juji Jime",
        "channel": "Judoclub Meeuwen-Gruitrode",
        "url": "https://www.youtube.com/watch?v=64jKwvz1Lz8",
        "start": 17
      },
      "frames": [
        {
          "src": "cards/shime.kata-juji-jime/01.jpg",
          "phase": "Grip",
          "source_time": 19
        },
        {
          "src": "cards/shime.kata-juji-jime/02.jpg",
          "phase": "Set",
          "source_time": 23
        },
        {
          "src": "cards/shime.kata-juji-jime/03.jpg",
          "phase": "Squeeze",
          "source_time": 25
        },
        {
          "src": "cards/shime.kata-juji-jime/04.jpg",
          "phase": "Finish",
          "source_time": 27
        }
      ],
      "order": 95,
      "hero": 2,
      "views": 1736,
      "key_points": [
        "Grip uke's left lapel with the right hand, palm down and thumb inside, and the right lapel with the left hand, palm up and thumb outside.",
        "Cross the forearms so the collar edges sit on both sides of the neck.",
        "Pull the elbows down and rotate the wrists so the collar edges drive into the carotid arteries; release as soon as uke taps."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha, con la palma hacia abajo y el pulgar por dentro, y la solapa derecha con la mano izquierda, con la palma hacia arriba y el pulgar por fuera.",
        "Cruza los antebrazos para que los bordes de la solapa se apoyen en ambos lados del cuello.",
        "Baja los codos y gira las muñecas para que los bordes de la solapa presionen las carótidas; suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Gripping too low or too shallow so the collar does not reach the neck.",
        "Squeezing with the hands instead of pulling the elbows down.",
        "Letting uke turn the head or bring the hands inside to defend."
      ],
      "mistakes_es": [
        "Agarrar demasiado abajo o sin suficiente profundidad y no llevar la solapa al cuello.",
        "Apretar con las manos en lugar de bajar los codos.",
        "Dejar que uke gire la cabeza o meta las manos para defenderse."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "shime.gyaku-juji-jime",
      "japanese": "Gyaku Juji Jime",
      "translation": "Reverse cross choke",
      "translation_es": "Estrangulación cruzada inversa",
      "literal": "gyaku (reverse) + juji (cross) + jime (choke)",
      "literal_es": "gyaku (inversa) + juji (cruzada) + jime (estrangulación)",
      "category": "shime",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Grip both lapels palms-up with the thumbs outside, cross the forearms and pull the elbows down to press the collar edges into both sides of the neck.",
      "cue_es": "Agarra las dos solapas con las palmas hacia arriba y los pulgares por fuera, cruza los antebrazos y baja los codos para presionar los bordes contra los dos lados del cuello.",
      "common": 2,
      "source": {
        "title": "Gyaku juji jime - Reverse cross choke",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=t3tQriIPdlI",
        "start": 5.5
      },
      "frames": [
        {
          "src": "cards/shime.gyaku-juji-jime/01.jpg",
          "phase": "Grip",
          "source_time": 6
        },
        {
          "src": "cards/shime.gyaku-juji-jime/02.jpg",
          "phase": "Set",
          "source_time": 7.6
        },
        {
          "src": "cards/shime.gyaku-juji-jime/03.jpg",
          "phase": "Squeeze",
          "source_time": 10.6
        },
        {
          "src": "cards/shime.gyaku-juji-jime/04.jpg",
          "phase": "Finish",
          "source_time": 12
        }
      ],
      "order": 96,
      "hero": 3,
      "views": 22589,
      "key_points": [
        "Grip uke's left lapel with the right hand and the right lapel with the left, both palms facing up and both thumbs outside the collar.",
        "Cross the forearms and lay the collar edges against both sides of the neck.",
        "Pull the elbows down and back and rotate the wrists so the collar edges bite into the carotid arteries; release as soon as uke taps."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y la solapa derecha con la izquierda, con las palmas hacia arriba y los pulgares por fuera de la solapa.",
        "Cruza los antebrazos y coloca los bordes de la solapa contra ambos lados del cuello.",
        "Baja los codos hacia atrás y gira las muñecas para que los bordes de la solapa muerdan las carótidas; suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Using thumbs inside the collar, which is the nami grip, not gyaku.",
        "Letting the forearms press the jaw instead of the sides of the neck.",
        "Pushing with the arms instead of pulling the elbows down."
      ],
      "mistakes_es": [
        "Meter los pulgares por dentro de la solapa, que es el agarre nami y no el gyaku.",
        "Dejar que los antebrazos presionen la mandíbula en lugar de los lados del cuello.",
        "Empujar con los brazos en lugar de bajar los codos y usar el cuerpo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "shime.nami-juji-jime",
      "japanese": "Nami Juji Jime",
      "translation": "Normal cross choke",
      "translation_es": "Estrangulación cruzada normal",
      "literal": "nami (normal) + juji (cross) + jime (choke)",
      "literal_es": "nami (normal) + juji (cruzada) + jime (estrangulación)",
      "category": "shime",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "Grip both lapels palms-down with the thumbs inside, cross the forearms and press the collar edges into both sides of the neck before pulling the elbows to your chest.",
      "cue_es": "Agarra las dos solapas con las palmas hacia abajo y los pulgares por dentro, cruza los antebrazos y presiona los bordes contra los dos lados del cuello antes de bajar los codos al pecho.",
      "common": 2,
      "source": {
        "title": "Nami Juji Jime",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=k2cHry9HByQ",
        "start": 27
      },
      "frames": [
        {
          "src": "cards/shime.nami-juji-jime/01.jpg",
          "phase": "Grip",
          "source_time": 27
        },
        {
          "src": "cards/shime.nami-juji-jime/02.jpg",
          "phase": "Set",
          "source_time": 35
        },
        {
          "src": "cards/shime.nami-juji-jime/03.jpg",
          "phase": "Squeeze",
          "source_time": 41
        },
        {
          "src": "cards/shime.nami-juji-jime/04.jpg",
          "phase": "Finish",
          "source_time": 53
        }
      ],
      "order": 97,
      "hero": 2,
      "views": 203064,
      "key_points": [
        "Grip uke's left lapel with the right hand and the right lapel with the left, both palms facing down and both thumbs inside the collar.",
        "Cross the forearms and press the collar edges into both sides of the neck.",
        "Pull the elbows down toward your chest and rotate the wrists outward so the collar edges bite into the carotid arteries; release as soon as uke taps."
      ],
      "key_points_es": [
        "Agarra la solapa izquierda de uke con la mano derecha y la solapa derecha con la izquierda, con las palmas hacia abajo y los pulgares por dentro de la solapa.",
        "Cruza los antebrazos y presiona los bordes de la solapa contra ambos lados del cuello.",
        "Baja los codos hacia tu pecho y gira las muñecas hacia fuera para que los bordes de la solapa muerdan las carótidas; suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Using palms up, which is the gyaku grip, not nami.",
        "Gripping too low so the collar does not reach the neck.",
        "Squeezing with the arms only and not using the elbows and body weight."
      ],
      "mistakes_es": [
        "Usar las palmas hacia arriba, que es el agarre gyaku y no el nami.",
        "Agarrar demasiado abajo y no llevar la solapa al cuello.",
        "Apretar solo con los brazos y no usar los codos y el peso del cuerpo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.nage-jitsu-no-kata",
      "japanese": "Nage Jitsu no Kata",
      "translation": "Throwing form",
      "translation_es": "Kata de proyecciones",
      "literal": "nage (throw) + jitsu (technique) + no (of) + kata (form)",
      "literal_es": "nage (proyección) + jitsu (técnica) + no (de) + kata (forma)",
      "category": "kata",
      "grade": "2nd kyu",
      "grade_id": "2nd",
      "belt": "Blue",
      "cue": "A fixed sequence of defences against grabs and chokes, each answered with a throw. It is demonstrated as a pre-arranged set; this atlas does not enumerate its steps.",
      "cue_es": "Secuencia fija de defensas contra agarres y estrangulaciones, cada una respondida con una proyección. Se demuestra como una serie preestablecida; este atlas no enumera sus pasos.",
      "common": 2,
      "source": {
        "title": "Nage Jitsu no Kata",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=pYU2wEm6384",
        "start": 31
      },
      "frames": [
        {
          "src": "cards/kata.nage-jitsu-no-kata/01.jpg",
          "phase": "Throw 1",
          "source_time": 31
        },
        {
          "src": "cards/kata.nage-jitsu-no-kata/02.jpg",
          "phase": "Throw 2",
          "source_time": 45
        },
        {
          "src": "cards/kata.nage-jitsu-no-kata/03.jpg",
          "phase": "Throw 3",
          "source_time": 61
        },
        {
          "src": "cards/kata.nage-jitsu-no-kata/04.jpg",
          "phase": "Throw 4",
          "source_time": 95
        },
        {
          "src": "cards/kata.nage-jitsu-no-kata/05.jpg",
          "phase": "Throw 5",
          "source_time": 126
        },
        {
          "src": "cards/kata.nage-jitsu-no-kata/06.jpg",
          "phase": "Final throw",
          "source_time": 141
        }
      ],
      "order": 98,
      "hero": 3,
      "views": 14259,
      "key_points": [
        "Bow and set the distance: the form runs front chokes, lapel grabs, body clinches and rear chokes, starting with a two-handed front choke answered by Migi Sode Tsuri Komi Goshi.",
        "Next pairs: right-hand front choke and push, then Migi Tai Otoshi; left-hand lapel pull, then Hidari O Soto Otoshi; two-handed lapel pull, then Hidari Ko Soto Gake.",
        "Middle pair: right-side body clinch, then Migi O Goshi; Migi Hadaka Jime, then Migi O Soto Otoshi.",
        "Final pairs: high rear body clinch, then Migi Ippon Seoi Nage; right-side neck clinch, then Migi Sukui Nage; close with the bow."
      ],
      "key_points_es": [
        "Saluda y fija la distancia: la forma recorre estrangulaciones frontales, presas de solapa, agarres de tronco y estrangulaciones traseras, empezando por una estrangulación frontal a dos manos que tori responde con Migi Sode Tsuri Komi Goshi.",
        "Siguientes parejas: estrangulación frontal derecha con empuje, luego Migi Tai Otoshi; presa frontal de solapa con la mano izquierda, luego Hidari O Soto Otoshi; presa frontal de solapa a dos manos, luego Hidari Ko Soto Gake.",
        "Pareja intermedia: presa lateral derecha del tronco, luego Migi O Goshi; Migi Hadaka Jime, luego Migi O Soto Otoshi.",
        "Parejas finales: presa alta del tronco por la espalda, luego Migi Ippon Seoi Nage; presa lateral derecha del cuello, luego Migi Sukui Nage; cierra con la reverencia."
      ],
      "mistakes": [
        "Rushing the sequence and losing the order.",
        "Skipping the kuzushi and throwing with the arms only.",
        "Drifting off the centre line or losing the distance between pairs."
      ],
      "mistakes_es": [
        "Ir con prisa en la secuencia y perder el orden.",
        "Saltarse el kuzushi y proyectar solo con los brazos.",
        "Desviarse de la línea central o perder la distancia entre las parejas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.ura-tsuki",
      "japanese": "Ura Tsuki",
      "translation": "Back punch",
      "translation_es": "Puñetazo con la palma hacia arriba",
      "literal": "ura (back) + tsuki (punch)",
      "literal_es": "ura (revés) + tsuki (puñetazo)",
      "category": "atemi",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Chamber the rear fist palm-up at the ribs, drive off the back leg and turn hip and shoulder into a straight punch, palm up at impact.",
      "cue_es": "Carga el puño trasero con la palma hacia arriba junto a las costillas, impulsa desde la pierna trasera y gira cadera y hombro en un puñetazo recto, con la palma arriba al impactar.",
      "common": 2,
      "source": {
        "title": "Ura Tsuki",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=4M45IosBcmY",
        "start": 13.2
      },
      "frames": [
        {
          "src": "cards/atemi.ura-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 13.4
        },
        {
          "src": "cards/atemi.ura-tsuki/02.jpg",
          "phase": "Chamber",
          "source_time": 16
        },
        {
          "src": "cards/atemi.ura-tsuki/03.jpg",
          "phase": "Strike",
          "source_time": 16.6
        },
        {
          "src": "cards/atemi.ura-tsuki/04.jpg",
          "phase": "Retract",
          "source_time": 17.4
        }
      ],
      "order": 99,
      "hero": 3,
      "views": 0,
      "key_points": [
        "Chamber the rear fist beside the ribs with the palm facing up.",
        "Drive from the rear leg and rotate the hips and torso into the punch.",
        "Extend the fist straight and strike with the first two knuckles, turning the palm up at impact; retract to guard."
      ],
      "key_points_es": [
        "Carga el puño trasero junto a las costillas con la palma hacia arriba.",
        "Impulsa desde la pierna trasera y gira las caderas y el torso hacia el golpe.",
        "Extiende el puño en línea recta y golpea con los dos primeros nudillos, girando la palma hacia arriba en el impacto; vuelve a la guardia."
      ],
      "mistakes": [
        "Telegraphing by dropping the shoulder or pulling the fist back.",
        "Punching with the arm only and not rotating the hips.",
        "Locking the elbow or dropping the guard after the punch."
      ],
      "mistakes_es": [
        "Anunciar el golpe bajando el hombro o llevando el puño hacia atrás.",
        "Golpear solo con el brazo y no girar las caderas.",
        "Bloquear el codo o bajar la guardia después del golpe."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.age-tsuki",
      "japanese": "Age Tsuki",
      "translation": "Rising punch",
      "translation_es": "Puñetazo ascendente",
      "literal": "age (rising) + tsuki (punch)",
      "literal_es": "age (ascendente) + tsuki (puñetazo)",
      "category": "atemi",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Chamber the fist low at the ribs palm-up, drive from the legs and hips and send it upward in a short arc, striking with the first two knuckles.",
      "cue_es": "Carga el puño abajo, junto a las costillas y con la palma hacia arriba; impulsa con piernas y caderas y súbelo en un arco corto, golpeando con los dos primeros nudillos.",
      "common": 2,
      "source": {
        "title": "Age Tsuki",
        "channel": "Kampfsportverein Marico San e.v.",
        "url": "https://www.youtube.com/watch?v=t7opdz6lSy8",
        "start": 12
      },
      "frames": [
        {
          "src": "cards/atemi.age-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 17
        },
        {
          "src": "cards/atemi.age-tsuki/02.jpg",
          "phase": "Chamber",
          "source_time": 18
        },
        {
          "src": "cards/atemi.age-tsuki/03.jpg",
          "phase": "Strike",
          "source_time": 19
        },
        {
          "src": "cards/atemi.age-tsuki/04.jpg",
          "phase": "Retract",
          "source_time": 20
        }
      ],
      "order": 100,
      "hero": 2,
      "views": 1568,
      "key_points": [
        "Chamber the fist low beside the ribs with the palm facing up and the elbow close to the body.",
        "Drive with the legs and rotate the hips as the fist travels upward in a short arc.",
        "Strike with the first two knuckles and keep the other hand in guard; retract along the same path."
      ],
      "key_points_es": [
        "Carga el puño abajo, junto a las costillas, con la palma hacia arriba y el codo cerca del cuerpo.",
        "Impulsa con las piernas y gira las caderas mientras el puño sube en un arco corto.",
        "Golpea con los dos primeros nudillos y mantén la otra mano en guardia; retira el puño por el mismo camino."
      ],
      "mistakes": [
        "Swinging the fist wide like a hook instead of driving upward.",
        "Bending at the waist and losing posture.",
        "Using only the arm and not the legs and hips."
      ],
      "mistakes_es": [
        "Balancear el brazo en un gancho amplio en lugar de impulsarlo hacia arriba.",
        "Doblar la cintura y perder la postura.",
        "Usar solo el brazo y no las piernas y las caderas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.ura-mawashi-geri",
      "japanese": "Ura Mawashi Geri",
      "translation": "Reverse roundhouse kick",
      "translation_es": "Patada circular inversa",
      "literal": "ura (back) + mawashi (circular) + geri (kick)",
      "literal_es": "ura (atrás) + mawashi (circular) + geri (patada)",
      "category": "atemi",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Pivot on the support foot, swing the leg past the target and hook the heel back across it in a reverse roundhouse.",
      "cue_es": "Gira sobre el pie de apoyo, pasa la pierna por fuera del objetivo y engancha el talón de vuelta en un redondo inverso.",
      "common": 2,
      "source": {
        "title": "Hook Kick - Ura Mawashi Geri",
        "channel": "Curran's Karate",
        "url": "https://www.youtube.com/watch?v=vwZSideV6F0",
        "start": 57.2
      },
      "frames": [
        {
          "src": "cards/atemi.ura-mawashi-geri/01.jpg",
          "phase": "Guard",
          "source_time": 57.2
        },
        {
          "src": "cards/atemi.ura-mawashi-geri/02.jpg",
          "phase": "Turn",
          "source_time": 57.8
        },
        {
          "src": "cards/atemi.ura-mawashi-geri/03.jpg",
          "phase": "Strike",
          "source_time": 58.3
        },
        {
          "src": "cards/atemi.ura-mawashi-geri/04.jpg",
          "phase": "Retract",
          "source_time": 58.85
        }
      ],
      "order": 101,
      "hero": 2,
      "views": 1477,
      "key_points": [
        "Turn the head and pivot on the support foot before the kick leaves the floor.",
        "Swing the leg past the target, keeping the knee soft and the guard up.",
        "Hook the heel back across the target on the recoil, not on the extension.",
        "Rechamber the leg and recover to stance under control."
      ],
      "key_points_es": [
        "Gira la cabeza y pivota sobre el pie de apoyo antes de que la pierna salga del suelo.",
        "Pasa la pierna por fuera del objetivo, con la rodilla flexible y la guardia arriba.",
        "Engancha el talón de vuelta sobre el objetivo al recoger, no al extender.",
        "Recoge la pierna y vuelve a la posición con control."
      ],
      "mistakes": [
        "Driving the heel straight back; that is Ushiro Geri, not Ura Mawashi Geri.",
        "Swinging the leg without pivoting, so the hip blocks the arc.",
        "Dropping the guard or over-rotating and losing sight of the target."
      ],
      "mistakes_es": [
        "Impulsar el talón en línea recta hacia atrás; eso es Ushiro Geri, no Ura Mawashi Geri.",
        "Balancear la pierna sin pivotar, de modo que la cadera bloquea el arco.",
        "Bajar la guardia o girar de más y perder de vista el objetivo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.mikazuki-uke",
      "japanese": "Mikazuki Geri Uke",
      "translation": "Crescent-kick block",
      "translation_es": "Bloqueo con patada en media luna",
      "literal": "mikazuki (crescent) + geri (kick) + uke (block)",
      "literal_es": "mikazuki (media luna) + geri (patada) + uke (bloqueo)",
      "category": "uke",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Sweep the leg in a crescent arc and use the sole or edge of the foot to deflect uke's incoming arm or kick.",
      "cue_es": "Barre la pierna en un arco de media luna y usa la planta o el canto del pie para desviar el brazo o la patada de uke.",
      "common": 2,
      "source": {
        "title": "Mikazuki Uke",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=eDVHK-2KCks",
        "start": 4
      },
      "frames": [
        {
          "src": "cards/uke.mikazuki-uke/01.jpg",
          "phase": "Guard",
          "source_time": 12
        },
        {
          "src": "cards/uke.mikazuki-uke/02.jpg",
          "phase": "Block",
          "source_time": 12.75
        },
        {
          "src": "cards/uke.mikazuki-uke/03.jpg",
          "phase": "Return",
          "source_time": 13.5
        }
      ],
      "order": 103,
      "hero": 2,
      "views": 0,
      "key_points": [
        "Chamber the leg and open the hip.",
        "Make a controlled crescent arc across the line of the attack.",
        "Use the sole or edge, not the toes.",
        "Recover the foot to guard."
      ],
      "key_points_es": [
        "Recoge la pierna y abre la cadera.",
        "Haz un arco de media luna controlado sobre la línea del ataque.",
        "Usa la planta o el canto, no los dedos.",
        "Recupera el pie a la guardia."
      ],
      "mistakes": [
        "Swinging the leg wide and losing balance.",
        "Blocking with the toes.",
        "Letting the foot drop after the block."
      ],
      "mistakes_es": [
        "Abrir demasiado la pierna y perder el equilibrio.",
        "Bloquear con los dedos.",
        "Dejar caer el pie después del bloqueo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.ashibo-uke",
      "japanese": "Ashi Bo Uke",
      "translation": "Leg block",
      "translation_es": "Bloqueo con la pierna",
      "literal": "ashi (leg) + bo (rod) + uke (block)",
      "literal_es": "ashi (pierna) + bo (barra) + uke (bloqueo)",
      "category": "uke",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Chamber the knee, turn the shin into the path of the low kick and deflect it to the side while the support leg and the guard stay tall.",
      "cue_es": "Carga la rodilla, gira la espinilla hacia la trayectoria de la patada baja y desvíala a un lado mientras la pierna de apoyo y la guardia se mantienen firmes.",
      "common": 2,
      "source": {
        "title": "Ashibo Uke",
        "channel": "Dan Djurdjevic - The Way of Least Resistance",
        "url": "https://www.youtube.com/watch?v=8QwgBE8pRW0",
        "start": 17
      },
      "frames": [
        {
          "src": "cards/uke.ashibo-uke/01.jpg",
          "phase": "Guard",
          "source_time": 17
        },
        {
          "src": "cards/uke.ashibo-uke/02.jpg",
          "phase": "Block",
          "source_time": 22
        },
        {
          "src": "cards/uke.ashibo-uke/03.jpg",
          "phase": "Return",
          "source_time": 25
        }
      ],
      "order": 104,
      "hero": 2,
      "views": 4862,
      "key_points": [
        "Shift the weight onto the support leg and chamber the blocking leg with the knee bent.",
        "Turn the shin or lower leg into the path of the low attack and deflect it to the side.",
        "Keep the guard up and the posture tall, then recover the leg to stance."
      ],
      "key_points_es": [
        "Desplaza el peso a la pierna de apoyo y carga la pierna que bloquea con la rodilla flexionada.",
        "Gira la espinilla o la parte inferior de la pierna hacia la trayectoria del ataque bajo y desvíalo hacia un lado.",
        "Mantén la guardia arriba y la postura erguida; después recupera la pierna a la posición."
      ],
      "mistakes": [
        "Bending over and looking down at the attack.",
        "Lifting the leg too late or too high and missing the low line.",
        "Losing balance on the support leg."
      ],
      "mistakes_es": [
        "Doblar el cuerpo y mirar hacia abajo al ataque.",
        "Levantar la pierna demasiado tarde o demasiado alto y no cubrir la línea baja.",
        "Perder el equilibrio sobre la pierna de apoyo."
      ],
      "frames_ok": "review"
    },
    {
      "id": "nage.de-ashi-harai",
      "japanese": "De Ashi Harai",
      "translation": "Advancing foot sweep",
      "translation_es": "Barrido del pie adelantado",
      "literal": "de (advancing) + ashi (foot) + harai (sweep)",
      "literal_es": "de (adelantado) + ashi (pie) + harai (barrido)",
      "category": "nage",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Follow uke's advancing step, set the sole against the ankle the instant the weight lifts, and skim the foot sideways along the mat.",
      "cue_es": "Acompaña el paso de uke, apoya la planta contra el tobillo justo cuando el peso se levanta y barre el pie de lado rozando el tatami.",
      "common": 2,
      "source": {
        "title": "De Ashi Harai",
        "channel": "The Judokai Network",
        "url": "https://www.youtube.com/watch?v=HrS7cJ1oIic",
        "start": 2
      },
      "frames": [
        {
          "src": "cards/nage.de-ashi-harai/01.jpg",
          "phase": "Grip",
          "source_time": 7
        },
        {
          "src": "cards/nage.de-ashi-harai/02.jpg",
          "phase": "Step In",
          "source_time": 8
        },
        {
          "src": "cards/nage.de-ashi-harai/03.jpg",
          "phase": "Reap",
          "source_time": 9
        },
        {
          "src": "cards/nage.de-ashi-harai/04.jpg",
          "phase": "Fall",
          "source_time": 10
        }
      ],
      "order": 105,
      "hero": 2,
      "views": 0,
      "key_points": [
        "Kuzushi: grip the collar and sleeve and move with uke as the foot advances, keeping the upper body controlled.",
        "Tsukuri: place the right sole against uke's advancing ankle at the moment the weight leaves it.",
        "Kake: sweep the foot sideways along the mat while the hands control the upper body.",
        "Follow uke down and keep the sweep low and fast."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): agarra la solapa y la manga, y acompasa a uke mientras adelanta el pie, controlando la parte superior del cuerpo.",
        "Tsukuri (entrada): coloca la planta del pie derecho contra el tobillo adelantado de uke en el momento en que el peso lo abandona.",
        "Kake (remate): barre el pie de lado sobre el tatami mientras las manos controlan la parte superior del cuerpo.",
        "Acompaña a uke en la caída y mantén el barrido bajo y rápido."
      ],
      "mistakes": [
        "Sweeping after the weight has already settled on the foot.",
        "Sweeping too high instead of skimming the mat.",
        "Reaching with the leg and losing your own balance."
      ],
      "mistakes_es": [
        "Segar después de que el peso ya se ha asentado en el pie.",
        "Segar demasiado alto en lugar de rozar el tatami.",
        "Estirar la pierna y perder tu propio equilibrio."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.okuri-ashi-harai",
      "japanese": "Okuri Ashi Harai",
      "translation": "Following foot sweep",
      "translation_es": "Barrido del pie que sigue",
      "literal": "okuri (following) + ashi (foot) + harai (sweep)",
      "literal_es": "okuri (siguiente) + ashi (pie) + harai (barrido)",
      "category": "nage",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Shadow uke's sideways slide, set the sole against the outside of the near foot so both feet travel together, and sweep them sideways along the mat.",
      "cue_es": "Acompaña el deslizamiento lateral de uke, apoya la planta contra el exterior del pie más cercano para que los dos pies vayan juntos y barre ambos de lado sobre el tatami.",
      "common": 2,
      "source": {
        "title": "Okuri Ashi Harai",
        "channel": "The Judokai Network",
        "url": "https://www.youtube.com/watch?v=R6qrrG3oqQc",
        "start": 4
      },
      "frames": [
        {
          "src": "cards/nage.okuri-ashi-harai/01.jpg",
          "phase": "Grip"
        },
        {
          "src": "cards/nage.okuri-ashi-harai/02.jpg",
          "phase": "Reap"
        },
        {
          "src": "cards/nage.okuri-ashi-harai/03.jpg",
          "phase": "Airborne"
        },
        {
          "src": "cards/nage.okuri-ashi-harai/04.jpg",
          "phase": "Landing"
        }
      ],
      "order": 106,
      "hero": 2,
      "views": 0,
      "key_points": [
        "Kuzushi: grip the collar and sleeve and follow uke's sideways slide so the weight moves onto the near foot.",
        "Tsukuri: place the right sole against the outside of uke's near foot so both feet are together.",
        "Kake: sweep both feet sideways along the mat while the hands control the upper body.",
        "Follow uke down and keep the sweep continuous."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): agarra la solapa y la manga, y acompaña el deslizamiento lateral de uke para que el peso pase al pie más cercano.",
        "Tsukuri (entrada): coloca la planta del pie derecho contra el exterior del pie más cercano de uke para que los dos pies queden juntos.",
        "Kake (remate): barre los dos pies de lado sobre el tatami mientras las manos controlan la parte superior del cuerpo.",
        "Acompaña a uke en la caída y mantén el barrido continuo."
      ],
      "mistakes": [
        "Sweeping only one foot instead of both together.",
        "Sweeping before uke's weight has moved onto the near foot.",
        "Standing too far away and reaching with the leg."
      ],
      "mistakes_es": [
        "Segar solo un pie en lugar de los dos a la vez.",
        "Segar antes de que el peso de uke se haya desplazado al pie más cercano.",
        "Quedarte demasiado lejos y estirar la pierna."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.koshi-nage",
      "japanese": "Koshi Nage",
      "translation": "Hip throw",
      "translation_es": "Proyección de cadera",
      "literal": "koshi (hip) + nage (throw)",
      "literal_es": "koshi (cadera) + nage (proyección)",
      "category": "nage",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Grip the belt and sleeve, pull uke tight onto your hip, sit your hips under theirs and wheel them over the hip line.",
      "cue_es": "Agarra cinturón y manga, atrae a uke pegado a tu cadera, sienta las caderas bajo las suyas y gíralo por encima de la línea de la cadera.",
      "common": 2,
      "source": {
        "title": "HIP THROWS (Koshi Waza) with Fighting Films France",
        "channel": "Ahmed On Line",
        "url": "https://www.youtube.com/watch?v=XE6CYg0Cyyo",
        "start": 18
      },
      "frames": [
        {
          "src": "cards/nage.koshi-nage/01.jpg",
          "phase": "Grip",
          "source_time": 18.2
        },
        {
          "src": "cards/nage.koshi-nage/02.jpg",
          "phase": "Turn",
          "source_time": 19.2
        },
        {
          "src": "cards/nage.koshi-nage/03.jpg",
          "phase": "Throw",
          "source_time": 21
        },
        {
          "src": "cards/nage.koshi-nage/04.jpg",
          "phase": "Landing",
          "source_time": 21.8
        }
      ],
      "order": 107,
      "hero": 3,
      "views": 0,
      "key_points": [
        "Kuzushi: grip the belt or wrap the arms around uke's waist and pull the hips close.",
        "Tsukuri: turn the back in, sit the hips under uke's hips and pull the belt so uke's body stays tight.",
        "Kake: drive with the legs and rotate the hips to wheel uke over.",
        "Follow uke down and keep control of the landing."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): agarra el cinturón o rodea la cintura de uke con los brazos y atrae las caderas cerca.",
        "Tsukuri (entrada): gira la espalda, sienta las caderas debajo de las de uke y tira del cinturón para mantener el cuerpo pegado.",
        "Kake (remate): impulsa con las piernas y gira las caderas para voltear a uke por encima.",
        "Acompaña a uke en la caída y controla el aterrizaje."
      ],
      "mistakes": [
        "Leaving a gap between your hips and uke's body.",
        "Bending at the waist instead of sitting the hips under uke.",
        "Trying to throw with the arms only."
      ],
      "mistakes_es": [
        "Dejar un hueco entre tus caderas y el cuerpo de uke.",
        "Doblar la cintura en lugar de sentar las caderas debajo de uke.",
        "Intentar proyectar solo con los brazos."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.irimi-nage",
      "japanese": "Irimi Nage",
      "translation": "Entering throw",
      "translation_es": "Proyección entrando",
      "literal": "irimi (entering) + nage (throw)",
      "literal_es": "irimi (entrada) + nage (proyección)",
      "category": "nage",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Step past uke's attacking arm, control the back of the neck and the far arm, and turn their head down in a circle while your hips keep turning.",
      "cue_es": "Entra por fuera del brazo que ataca, controla la nuca y el brazo contrario y baja la cabeza de uke en círculo mientras las caderas siguen girando.",
      "common": 2,
      "source": {
        "title": "Irimi Nage",
        "channel": "Harry Fontanez",
        "url": "https://www.youtube.com/watch?v=ybLXeDMGQiw",
        "start": 2
      },
      "frames": [
        {
          "src": "cards/nage.irimi-nage/01.jpg",
          "phase": "Grip",
          "source_time": 5
        },
        {
          "src": "cards/nage.irimi-nage/02.jpg",
          "phase": "Entry",
          "source_time": 6
        },
        {
          "src": "cards/nage.irimi-nage/03.jpg",
          "phase": "Turn",
          "source_time": 7
        },
        {
          "src": "cards/nage.irimi-nage/04.jpg",
          "phase": "Throw",
          "source_time": 8
        }
      ],
      "order": 108,
      "hero": 2,
      "views": 0,
      "key_points": [
        "Kuzushi: step past uke's attacking arm and keep your posture and centre.",
        "Tsukuri: control the back of uke's neck with one hand and the far arm with the other.",
        "Kake: turn the hips and guide uke's head down in a circular path, or turn them over your hip.",
        "Follow uke down and keep control to the landing."
      ],
      "key_points_es": [
        "Kuzushi (desequilibrio): da un paso más allá del brazo atacante de uke y mantén la postura y el centro.",
        "Tsukuri (entrada): controla la nuca de uke con una mano y el brazo contrario con la otra.",
        "Kake (remate): gira las caderas y guía la cabeza de uke hacia abajo en un recorrido circular, o gíralo por encima de tu cadera.",
        "Acompaña a uke en la caída y mantén el control hasta el aterrizaje."
      ],
      "mistakes": [
        "Meeting the attack head-on instead of entering past it.",
        "Reaching with the arms and losing your own posture.",
        "Pushing with the arms instead of turning the hips."
      ],
      "mistakes_es": [
        "Recibir el ataque de frente en lugar de entrar pasándolo.",
        "Estirar los brazos y perder tu propia postura.",
        "Empujar con los brazos en lugar de girar las caderas."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.hara-gatame",
      "japanese": "Hara Gatame",
      "translation": "Stomach lock",
      "translation_es": "Luxación de brazo contra el abdomen",
      "literal": "hara (stomach) + gatame (lock)",
      "literal_es": "hara (estómago) + gatame (luxación)",
      "category": "katame",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Trap the arm against your body and press the elbow against your stomach.",
      "cue_es": "Atrapa el brazo contra tu cuerpo y presiona el codo contra tu estómago.",
      "common": 2,
      "source": {
        "title": "Hara Gatame",
        "channel": "Sampson Judo",
        "url": "https://www.youtube.com/watch?v=f1BwochCXIc",
        "start": 2
      },
      "frames": [
        {
          "src": "cards/katame.hara-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 1
        },
        {
          "src": "cards/katame.hara-gatame/02.jpg",
          "phase": "Control",
          "source_time": 2.5
        },
        {
          "src": "cards/katame.hara-gatame/03.jpg",
          "phase": "Lock",
          "source_time": 4.5
        },
        {
          "src": "cards/katame.hara-gatame/04.jpg",
          "phase": "Pin",
          "source_time": 9
        }
      ],
      "order": 109,
      "hero": 2,
      "views": 0,
      "key_points": [
        "This is an elbow lock: trap uke's wrist with one hand and place the elbow against your abdomen.",
        "Trap the arm against your body with the other arm or elbow, keeping the elbow pinned to your centre.",
        "Pull the wrist toward your chest and press the elbow into your abdomen to extend the arm; release as soon as uke taps."
      ],
      "key_points_es": [
        "Es una luxación de codo: atrapa la muñeca de uke con una mano y coloca el codo contra tu abdomen.",
        "Fija el brazo contra tu cuerpo con el otro brazo o el codo, manteniendo el codo pegado a tu centro.",
        "Tira de la muñeca hacia tu pecho y presiona el codo contra el abdomen para extender el brazo; suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Applying pressure before the elbow is seated on the abdomen.",
        "Pulling with the arms only instead of using the body.",
        "Letting the elbow slide off the abdomen."
      ],
      "mistakes_es": [
        "Aplicar presión antes de apoyar el codo en el abdomen.",
        "Tirar solo con los brazos en lugar de usar el cuerpo.",
        "Dejar que el codo se resbale del abdomen."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "shime.okuri-eri-jime",
      "japanese": "Okuri Eri Jime",
      "translation": "Sliding collar choke",
      "translation_es": "Estrangulación deslizante de solapa",
      "literal": "okuri (sliding) + eri (collar) + jime (choke)",
      "literal_es": "okuri (deslizante) + eri (solapa) + jime (estrangulación)",
      "category": "shime",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Slide one hand up the collar and close the choke with the other.",
      "cue_es": "Desliza una mano por la solapa y cierra la estrangulación con la otra.",
      "common": 2,
      "source": {
        "title": "Okuri Eri Jime",
        "channel": "JudoFanatics",
        "url": "https://www.youtube.com/watch?v=TfZQs_Gi5rI",
        "start": 5
      },
      "frames": [
        {
          "src": "cards/shime.okuri-eri-jime/01.jpg",
          "phase": "Grip",
          "source_time": 5
        },
        {
          "src": "cards/shime.okuri-eri-jime/02.jpg",
          "phase": "Set",
          "source_time": 8
        },
        {
          "src": "cards/shime.okuri-eri-jime/03.jpg",
          "phase": "Squeeze",
          "source_time": 10.5
        },
        {
          "src": "cards/shime.okuri-eri-jime/04.jpg",
          "phase": "Finish",
          "source_time": 13
        }
      ],
      "order": 110,
      "hero": 2,
      "views": 0,
      "key_points": [
        "From behind or on top, grip uke's left lapel with the right hand, palm down and thumb inside, and slide it up the neck.",
        "Grip the right lapel with the left hand, palm down and thumb inside, and pull it across the neck.",
        "Pull the elbows down and rotate the wrists while the collar slides across the neck; release as soon as uke taps."
      ],
      "key_points_es": [
        "Desde detrás o desde arriba, agarra la solapa izquierda de uke con la mano derecha, con la palma hacia abajo y el pulgar por dentro, y deslízala por el cuello.",
        "Agarra la solapa derecha con la mano izquierda, con la palma hacia abajo y el pulgar por dentro, y tira de ella a través del cuello.",
        "Baja los codos y gira las muñecas mientras la solapa se desliza por el cuello; suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Sliding the collar over the jaw instead of the side of the neck.",
        "Pulling with the arms only and not the elbows and body.",
        "Letting uke tuck the chin or turn the head."
      ],
      "mistakes_es": [
        "Deslizar la solapa sobre la mandíbula en lugar del lateral del cuello.",
        "Tirar solo con los brazos y no con los codos y el cuerpo.",
        "Dejar que uke esconda la barbilla o gire la cabeza."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "shime.kata-ha-jime",
      "japanese": "Kata Ha Jime",
      "translation": "Single-wing choke",
      "translation_es": "Estrangulación de un ala",
      "literal": "kata (one side) + ha (wing) + jime (choke)",
      "literal_es": "kata (un) + ha (ala) + jime (estrangulación)",
      "category": "shime",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "Thread the arm under the neck and grip the collar with the other hand.",
      "cue_es": "Pasa el brazo bajo el cuello y agarra la solapa con la otra mano.",
      "common": 2,
      "source": {
        "title": "Kata Ha Jime",
        "channel": "Sampson Judo",
        "url": "https://www.youtube.com/watch?v=7xbZMOqw8RA",
        "start": 2
      },
      "frames": [
        {
          "src": "cards/shime.kata-ha-jime/01.jpg",
          "phase": "Grip"
        },
        {
          "src": "cards/shime.kata-ha-jime/02.jpg",
          "phase": "Set"
        },
        {
          "src": "cards/shime.kata-ha-jime/03.jpg",
          "phase": "Lock"
        },
        {
          "src": "cards/shime.kata-ha-jime/04.jpg",
          "phase": "Squeeze"
        }
      ],
      "order": 111,
      "hero": 2,
      "views": 0,
      "key_points": [
        "From behind or on top, thread the right arm under uke's neck and grip the left lapel, palm down and thumb inside.",
        "Grip the right lapel with the left hand, palm down and thumb inside, or grip the back of the neck.",
        "Pull the elbows down and rotate the right forearm so the collar edge presses the neck; release as soon as uke taps."
      ],
      "key_points_es": [
        "Desde detrás o desde arriba, pasa el brazo derecho bajo el cuello de uke y agarra la solapa izquierda, con la palma hacia abajo y el pulgar por dentro.",
        "Agarra la solapa derecha con la mano izquierda, con la palma hacia abajo y el pulgar por dentro, o agarra la nuca.",
        "Baja los codos y gira el antebrazo derecho para que el borde de la solapa presione el cuello; suelta en cuanto uke dé la palmada."
      ],
      "mistakes": [
        "Threading the arm too low so it sits on the jaw.",
        "Gripping the collar too shallow.",
        "Driving with the arms instead of dropping the elbows and using the body."
      ],
      "mistakes_es": [
        "Pasar el brazo demasiado bajo y apoyarlo en la mandíbula.",
        "Agarrar la solapa sin suficiente profundidad.",
        "Empujar con los brazos en lugar de bajar los codos."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "kata.omote-jitsu-no-kata",
      "japanese": "Omote Jitsu no Kata",
      "translation": "Front form",
      "translation_es": "Kata frontal",
      "literal": "omote (front) + jitsu (technique) + no (of) + kata (form)",
      "literal_es": "omote (frontal) + jitsu (técnica) + no (de) + kata (forma)",
      "category": "kata",
      "grade": "1st kyu",
      "grade_id": "1st",
      "belt": "Brown",
      "cue": "A fixed sequence of frontal attacks and defences, alternating strikes, locks, chokes and throws. It is demonstrated as a pre-arranged set; this atlas does not enumerate its steps.",
      "cue_es": "Secuencia fija de ataques y defensas frontales que alterna golpes, luxaciones, estrangulaciones y proyecciones. Se demuestra como una serie preestablecida; este atlas no enumera sus pasos.",
      "common": 2,
      "source": {
        "title": "omote jitsu no kata Cinturón negro",
        "channel": "Feajjyda Defedera",
        "url": "https://www.youtube.com/watch?v=TtTPJvhTYys",
        "start": 27.5
      },
      "frames": [
        {
          "src": "cards/kata.omote-jitsu-no-kata/01.jpg",
          "phase": "Frontal guard",
          "source_time": 27.5
        },
        {
          "src": "cards/kata.omote-jitsu-no-kata/02.jpg",
          "phase": "Deflect and grip",
          "source_time": 33
        },
        {
          "src": "cards/kata.omote-jitsu-no-kata/03.jpg",
          "phase": "Neck control",
          "source_time": 44
        },
        {
          "src": "cards/kata.omote-jitsu-no-kata/04.jpg",
          "phase": "Rear grip",
          "source_time": 55
        },
        {
          "src": "cards/kata.omote-jitsu-no-kata/05.jpg",
          "phase": "Strike and block",
          "source_time": 68.5
        },
        {
          "src": "cards/kata.omote-jitsu-no-kata/06.jpg",
          "phase": "Ground lock",
          "source_time": 72.5
        }
      ],
      "order": 112,
      "hero": 5,
      "views": 0,
      "key_points": [
        "Bow and set the distance: uke takes the first right-side rear guard in zenkutsu dachi, and the form runs blocks and strikes, then joint locks, then chokes and throws.",
        "First two pairs: Hidari Nagashi Uke with Migi Haito Uchi, then Migi Nagashi Uke with Hidari Teisho Uchi.",
        "Next two pairs: Migi Sankyo into Hara Gatame, then Hidari Ude Garami.",
        "Final four pairs: Migi Hadaka Jime, Migi Okuri Eri Jime, Migi O Soto Otoshi and Migi Ko Soto Gari; close with the bow."
      ],
      "key_points_es": [
        "Saluda y fija la distancia: uke adopta la primera guardia trasera derecha en zenkutsu dachi, y la forma recorre bloqueos y golpes, después luxaciones y por último estrangulaciones y proyecciones.",
        "Primeras dos parejas: Hidari Nagashi Uke con Migi Haito Uchi, luego Migi Nagashi Uke con Hidari Teisho Uchi.",
        "Siguientes dos parejas: Migi Sankyo hacia Hara Gatame, luego Hidari Ude Garami.",
        "Últimas cuatro parejas: Migi Hadaka Jime, Migi Okuri Eri Jime, Migi O Soto Otoshi y Migi Ko Soto Gari; cierra con la reverencia."
      ],
      "mistakes": [
        "Rushing the transitions between attack and defence.",
        "Dropping the guard or losing posture during the locks and chokes.",
        "Applying pressure before controlling the position, or throwing without kuzushi."
      ],
      "mistakes_es": [
        "Ir con prisa en las transiciones entre ataque y defensa.",
        "Bajar la guardia o perder la postura durante las luxaciones y estrangulaciones.",
        "Aplicar presión antes de controlar la posición o proyectar sin kuzushi."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "atemi.mawashi-tsuki",
      "japanese": "Mawashi Tsuki",
      "translation": "Circular punch",
      "literal": "mawashi (circular) + tsuki (thrust)",
      "category": "atemi",
      "grade": "1st kyu",
      "belt": "Brown",
      "cue": "The fist travels a circular path around the guard and lands on the target from the side.",
      "key_points": [
        "Start the circle from the floor: turn the hip and the shoulder into the punch.",
        "Keep the elbow bent through the arc and straighten it only on contact.",
        "Bring the guard hand back to the face the instant the punch lands."
      ],
      "mistakes": [
        "Swinging the arm alone, with no turn of the body.",
        "Straightening the elbow early, telegraphing the arc.",
        "Dropping the guard hand as the punch travels."
      ],
      "source": {
        "title": "Mawashi Zuki - Kyushin Ryu Jujitsu",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=xWCp92b5FnM",
        "start": 13
      },
      "hero": 3,
      "order": 102,
      "frames": [
        {
          "src": "cards/atemi.mawashi-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 13
        },
        {
          "src": "cards/atemi.mawashi-tsuki/02.jpg",
          "phase": "Chamber",
          "source_time": 15
        },
        {
          "src": "cards/atemi.mawashi-tsuki/03.jpg",
          "phase": "Strike",
          "source_time": 17
        },
        {
          "src": "cards/atemi.mawashi-tsuki/04.jpg",
          "phase": "Impact",
          "source_time": 21.3
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "1st",
      "translation_es": "Puñetazo circular",
      "literal_es": "mawashi (circular) + tsuki (puñetazo)",
      "cue_es": "El puño describe un arco y llega al objetivo desde el lado, rodeando la guardia.",
      "key_points_es": [
        "El círculo nace del suelo: gira la cadera y el hombro hacia el golpe.",
        "Mantén el codo flexionado durante el arco y estíralo solo al impactar.",
        "Devuelve la mano de guardia a la cara en cuanto el puño llega."
      ],
      "mistakes_es": [
        "Mover solo el brazo, sin girar el cuerpo.",
        "Estirar el codo demasiado pronto y avisar el arco.",
        "Bajar la mano de guardia mientras viaja el puño."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "uke.juji-uke",
      "japanese": "Juji Uke",
      "translation": "Cross block",
      "literal": "juji (cross) + uke (block)",
      "category": "uke",
      "grade": "2nd kyu",
      "belt": "Blue",
      "cue": "Both forearms cross in front of the chest, one over the other, to meet an attack down the centre line.",
      "key_points": [
        "The forearms cross at the wrists, making a clear X.",
        "Elbows stay low and close to the body, not flared out.",
        "Absorb with a small turn, then open the arms to counter."
      ],
      "mistakes": [
        "Crossing straight arms at the wrists.",
        "Raising the shoulders and losing the guard.",
        "Blocking far from the body, where the arms are weakest."
      ],
      "source": {
        "title": "Juji Uke - Kyushin Ryu Jujitsu",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=lvKByezP7nE",
        "start": 14
      },
      "hero": 2,
      "order": 85,
      "frames": [
        {
          "src": "cards/uke.juji-uke/01.jpg",
          "phase": "Stance"
        },
        {
          "src": "cards/uke.juji-uke/02.jpg",
          "phase": "Guard"
        },
        {
          "src": "cards/uke.juji-uke/03.jpg",
          "phase": "Approach"
        },
        {
          "src": "cards/uke.juji-uke/04.jpg",
          "phase": "Block"
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "2nd",
      "translation_es": "Bloqueo en cruz",
      "literal_es": "juji (cruz) + uke (bloqueo)",
      "cue_es": "Ambos antebrazos se cruzan delante del pecho, uno sobre otro, para detener un ataque en la línea central.",
      "key_points_es": [
        "Los antebrazos se cruzan a la altura de las muñecas, formando una X clara.",
        "Los codos quedan bajos y cerca del cuerpo, no abiertos.",
        "Absorbe con un pequeño giro y abre los brazos para contraatacar."
      ],
      "mistakes_es": [
        "Cruzar los brazos estirados por las muñecas.",
        "Subir los hombros y perder la guardia.",
        "Bloquear lejos del cuerpo, donde los brazos son débiles."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.shiho-nage",
      "japanese": "Shiho Nage",
      "translation": "Four-direction throw",
      "literal": "shiho (four directions) + nage (throw)",
      "category": "nage",
      "grade": "2nd kyu",
      "belt": "Blue",
      "cue": "Take the wrist, turn under the arm and wheel uke over in an arc, dropping them toward the open direction.",
      "key_points": [
        "Control the wrist and keep it close to your own centre.",
        "Turn your whole body under the arm instead of pulling with it.",
        "Cut uke's balance over the shoulder line, then guide them down."
      ],
      "mistakes": [
        "Pulling with the arm instead of turning the body.",
        "Letting the wrist drift away from your centre.",
        "Stopping halfway and leaving uke balanced on their feet."
      ],
      "source": {
        "title": "Shiho Nage - Kyushin Ryu Jujitsu",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=5ar4P48q4q0",
        "start": 15
      },
      "hero": 2,
      "order": 91,
      "frames": [
        {
          "src": "cards/nage.shiho-nage/01.jpg",
          "phase": "Grip",
          "source_time": 15.7
        },
        {
          "src": "cards/nage.shiho-nage/02.jpg",
          "phase": "Throw",
          "source_time": 19.7
        },
        {
          "src": "cards/nage.shiho-nage/03.jpg",
          "phase": "Landing",
          "source_time": 23.6
        },
        {
          "src": "cards/nage.shiho-nage/04.jpg",
          "phase": "Control",
          "source_time": 39.3
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "2nd",
      "translation_es": "Proyección en cuatro direcciones",
      "literal_es": "shiho (cuatro direcciones) + nage (proyección)",
      "cue_es": "Toma la muñeca, gira por debajo del brazo y voltea a uke en arco, dejándolo caer hacia la dirección libre.",
      "key_points_es": [
        "Controla la muñeca y mantenla cerca de tu centro.",
        "Gira todo el cuerpo por debajo del brazo en lugar de tirar con él.",
        "Corta el equilibrio de uke en la línea del hombro y acompáñalo abajo."
      ],
      "mistakes_es": [
        "Tirar con el brazo en vez de girar el cuerpo.",
        "Dejar que la muñeca se aleje de tu centro.",
        "Quedarse a medias y dejar a uke equilibrado de pie."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.kata-ude-kansetsu",
      "japanese": "Kata Ude Kansetsu",
      "translation": "Single-arm joint lock",
      "literal": "kata (one side) + ude (arm) + kansetsu (joint)",
      "category": "katame",
      "grade": "2nd kyu",
      "belt": "Blue",
      "cue": "Trap one bent arm against your body and lock the elbow by controlling the wrist with one hand and the upper arm with the other.",
      "key_points": [
        "Keep the elbow pinned to your ribs; the lock comes from the body, not the hands.",
        "Control the wrist with one hand and the forearm with the other.",
        "Apply pressure slowly and stop at the first sign of a tap."
      ],
      "mistakes": [
        "Locking with the arms held away from the body.",
        "Jerking the wrist instead of controlling it.",
        "Applying the lock before the arm is trapped."
      ],
      "source": {
        "title": "Kata Ude Kansetsu y Shiho Nage",
        "channel": "Manolo Ortiz",
        "url": "https://www.youtube.com/watch?v=h0mm-4uK5lw",
        "start": 40
      },
      "hero": 2,
      "order": 93,
      "frames": [
        {
          "src": "cards/katame.kata-ude-kansetsu/01.jpg",
          "phase": "Approach",
          "source_time": 40
        },
        {
          "src": "cards/katame.kata-ude-kansetsu/02.jpg",
          "phase": "Lock",
          "source_time": 80
        },
        {
          "src": "cards/katame.kata-ude-kansetsu/03.jpg",
          "phase": "Finish",
          "source_time": 92.7
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "2nd",
      "translation_es": "Luxación de un solo brazo",
      "literal_es": "kata (uno) + ude (brazo) + kansetsu (articulación)",
      "cue_es": "Atrapa un brazo flexionado contra tu cuerpo y bloquea el codo controlando la muñeca con una mano y el brazo con la otra.",
      "key_points_es": [
        "Mantén el codo pegado a tus costillas; la luxación nace del cuerpo, no de las manos.",
        "Controla la muñeca con una mano y el antebrazo con la otra.",
        "Aplica presión despacio y detente ante la primera señal de abandono."
      ],
      "mistakes_es": [
        "Hacer la llave con los brazos lejos del cuerpo.",
        "Sacudir la muñeca en vez de controlarla.",
        "Aplicar la llave antes de atrapar el brazo."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.juji-gatame",
      "japanese": "Juji Gatame",
      "translation": "Cross arm-lock",
      "literal": "juji (cross) + gatame (hold, lock)",
      "category": "katame",
      "grade": "2nd kyu",
      "belt": "Blue",
      "cue": "On the ground, pin uke's wrist between your thighs and lean back to straighten the elbow, your body lying across theirs.",
      "key_points": [
        "Pin the wrist tight to your body with the thumb up.",
        "Squeeze the knees together and keep your legs heavy on uke's shoulder.",
        "Raise the hips and lean back to extend the arm; do not arch the back."
      ],
      "mistakes": [
        "Leaving space between the knees so uke pulls the arm free.",
        "Pushing with the arms instead of the hips.",
        "Lifting the head and losing control of uke's shoulder."
      ],
      "source": {
        "title": "腕挫十字固 / Ude-hishigi-juji-gatame",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=OWgSOlCuMXw",
        "start": 14
      },
      "hero": 3,
      "order": 94,
      "frames": [
        {
          "src": "cards/katame.juji-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 14.2
        },
        {
          "src": "cards/katame.juji-gatame/02.jpg",
          "phase": "Entry",
          "source_time": 18.9
        },
        {
          "src": "cards/katame.juji-gatame/03.jpg",
          "phase": "Lock",
          "source_time": 33.1
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "2nd",
      "translation_es": "Luxación en cruz",
      "literal_es": "juji (cruz) + gatame (control)",
      "cue_es": "En el suelo, aprisiona la muñeca de uke entre tus muslos e inclínate atrás para estirar el codo, con el cuerpo cruzado sobre el suyo.",
      "key_points_es": [
        "Aprisiona la muñeca pegada a tu cuerpo, con el pulgar arriba.",
        "Junta las rodillas y mantén las piernas pesadas sobre el hombro de uke.",
        "Eleva la cadera e inclínate atrás para estirar el brazo; no arquees la espalda."
      ],
      "mistakes_es": [
        "Dejar hueco entre las rodillas y que uke escape el brazo.",
        "Empujar con los brazos en lugar de con la cadera.",
        "Levantar la cabeza y perder el control del hombro de uke."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.ushiro-kiri-otoshi",
      "japanese": "Ushiro Kiri Otoshi",
      "translation": "Rear cutting drop",
      "literal": "ushiro (behind) + kiri (cutting) + otoshi (drop)",
      "category": "nage",
      "grade": "3rd kyu",
      "belt": "Green",
      "cue": "From a grip to the side or back, cut uke's balance across the line and drop them to the mat.",
      "key_points": [
        "Break uke's posture toward their back corner first.",
        "Step across so your body blocks the line of the fall.",
        "Cut down sharply and follow uke to the mat."
      ],
      "mistakes": [
        "Pulling forward instead of cutting across.",
        "Standing too far away to control the drop.",
        "Stopping the cut halfway."
      ],
      "source": {
        "title": "#Ushiro Kiri Otoshi, derribo por la espalda",
        "channel": "jose luis de antonio herrera",
        "url": "https://www.youtube.com/watch?v=p5f6wssHf3A",
        "start": 14
      },
      "hero": 3,
      "order": 71,
      "frames": [
        {
          "src": "cards/nage.ushiro-kiri-otoshi/01.jpg",
          "phase": "Stance",
          "source_time": 14.4
        },
        {
          "src": "cards/nage.ushiro-kiri-otoshi/02.jpg",
          "phase": "Grip",
          "source_time": 18.2
        },
        {
          "src": "cards/nage.ushiro-kiri-otoshi/03.jpg",
          "phase": "Throw",
          "source_time": 21
        },
        {
          "src": "cards/nage.ushiro-kiri-otoshi/04.jpg",
          "phase": "Landing",
          "source_time": 24
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "3rd",
      "translation_es": "Proyección cortando por detrás",
      "literal_es": "ushiro (detrás) + kiri (cortando) + otoshi (caída)",
      "cue_es": "Desde un agarre lateral o por detrás, corta el equilibrio de uke en diagonal y déjalo caer al tatami.",
      "key_points_es": [
        "Rompe la postura de uke hacia su esquina trasera antes de nada.",
        "Cruza el paso para bloquear la línea de la caída con tu cuerpo.",
        "Corta hacia abajo con decisión y acompaña a uke hasta el suelo."
      ],
      "mistakes_es": [
        "Tirar hacia delante en lugar de cortar en diagonal.",
        "Quedarse demasiado lejos para controlar la caída.",
        "Detener el corte a medias."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "nage.ko-uchi-gari",
      "japanese": "Ko Uchi Gari",
      "translation": "Minor inner reap",
      "literal": "ko (minor) + uchi (inner) + gari (reap)",
      "category": "nage",
      "grade": "3rd kyu",
      "belt": "Green",
      "cue": "Draw uke's weight forward, then scoop the inside of their near leg from behind with your own and reap it away.",
      "key_points": [
        "Pull uke's weight onto their front foot before you reap.",
        "Keep your reaping leg bent and close to uke's ankle.",
        "Turn your body and drive with the hips, not just the leg."
      ],
      "mistakes": [
        "Reaping before uke's weight has moved.",
        "Kicking with the leg instead of scooping with the sole.",
        "Leaning back and losing your own balance."
      ],
      "source": {
        "title": "小内刈 / Ko-uchi-gari",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=3Jb3tZvr9Ng",
        "start": 6
      },
      "hero": 3,
      "order": 72,
      "frames": [
        {
          "src": "cards/nage.ko-uchi-gari/01.jpg",
          "phase": "Grip",
          "source_time": 6.1
        },
        {
          "src": "cards/nage.ko-uchi-gari/02.jpg",
          "phase": "Entry",
          "source_time": 12.3
        },
        {
          "src": "cards/nage.ko-uchi-gari/03.jpg",
          "phase": "Throw",
          "source_time": 18.4
        },
        {
          "src": "cards/nage.ko-uchi-gari/04.jpg",
          "phase": "Finish",
          "source_time": 30.7
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "3rd",
      "translation_es": "Pequeña siega interior",
      "literal_es": "ko (menor) + uchi (interior) + gari (siega)",
      "cue_es": "Atrae el peso de uke hacia delante y después engancha el interior de su pierna cercana desde atrás y siega.",
      "key_points_es": [
        "Lleva el peso de uke a su pie delantero antes de segar.",
        "Mantén la pierna que siega flexionada y cerca del tobillo de uke.",
        "Gira el cuerpo y empuja con la cadera, no solo con la pierna."
      ],
      "mistakes_es": [
        "Segar antes de que el peso de uke se haya desplazado.",
        "Golpear con la pierna en vez de segar con la planta.",
        "Echarse atrás y perder tu propio equilibrio."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "osae.kata-gatame",
      "japanese": "Kata Gatame",
      "translation": "Shoulder hold",
      "literal": "kata (shoulder) + gatame (hold)",
      "category": "osae",
      "grade": "3rd kyu",
      "belt": "Green",
      "cue": "From the side, trap uke's upper arm against your chest and clamp their head with your other arm, holding them flat.",
      "key_points": [
        "Tuck uke's arm under your armpit and pin it to your chest.",
        "Wrap your free arm around their neck and grip your own collar or their belt.",
        "Keep your chest low on uke and your hips off the mat to add weight."
      ],
      "mistakes": [
        "Leaving space so uke slips their arm free.",
        "Sitting up and losing weight on uke's chest.",
        "Crossing your feet, which gives uke a way to tip you over."
      ],
      "source": {
        "title": "肩固 / Kata-gatame",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=zQR3IOXxO_Q",
        "start": 6
      },
      "hero": 4,
      "order": 77,
      "frames": [
        {
          "src": "cards/osae.kata-gatame/01.jpg",
          "phase": "Stance",
          "source_time": 6
        },
        {
          "src": "cards/osae.kata-gatame/02.jpg",
          "phase": "Entry",
          "source_time": 10
        },
        {
          "src": "cards/osae.kata-gatame/03.jpg",
          "phase": "Hold",
          "source_time": 14
        },
        {
          "src": "cards/osae.kata-gatame/04.jpg",
          "phase": "Control",
          "source_time": 26
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "3rd",
      "translation_es": "Inmovilización por el hombro",
      "literal_es": "kata (hombro) + gatame (control)",
      "cue_es": "Desde el costado, atrapa el brazo de uke contra tu pecho y sujeta su cabeza con el otro brazo, manteniéndolo plano.",
      "key_points_es": [
        "Encaja el brazo de uke bajo tu axila y presiónalo contra tu pecho.",
        "Rodea su cuello con el brazo libre y agarra tu propia solapa o su cinturón.",
        "Mantén el pecho pegado a uke y la cadera separada del tatami para dar peso."
      ],
      "mistakes_es": [
        "Dejar hueco y que uke libere el brazo.",
        "Incorporarse y perder peso sobre el pecho de uke.",
        "Cruzar los pies, que da a uke una forma de voltearte."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.kuzure-kote-gaeshi",
      "japanese": "Kuzure Kote Gaeshi",
      "translation": "Modified wrist reversal",
      "literal": "kuzure (modified) + kote (wrist) + gaeshi (reversal)",
      "category": "katame",
      "grade": "4th kyu",
      "belt": "Orange",
      "cue": "A variation of the wrist reversal in which the hand is fed in from a different angle, taking uke down to their side.",
      "key_points": [
        "Take the hand so the thumb points inward or away, opening the wrist.",
        "Fold the wrist with a small, sharp turn of your whole body.",
        "Keep your elbow close and guide uke down rather than shoving."
      ],
      "mistakes": [
        "Opening the wrist with the arm extended.",
        "Turning only the wrist and not the body.",
        "Releasing control as uke goes to the ground."
      ],
      "source": {
        "title": "Ju-Jutsu-Do | Kipphandhebel - Kuzure Kote Gaeshi",
        "channel": "RoninZ Kampfkunstschule",
        "url": "https://www.youtube.com/watch?v=Ssq13RO7Gjo",
        "start": 11
      },
      "hero": 3,
      "order": 54,
      "frames": [
        {
          "src": "cards/katame.kuzure-kote-gaeshi/01.jpg",
          "phase": "Grip",
          "source_time": 11.7
        },
        {
          "src": "cards/katame.kuzure-kote-gaeshi/02.jpg",
          "phase": "Turn",
          "source_time": 17.6
        },
        {
          "src": "cards/katame.kuzure-kote-gaeshi/03.jpg",
          "phase": "Throw",
          "source_time": 23.5
        },
        {
          "src": "cards/katame.kuzure-kote-gaeshi/04.jpg",
          "phase": "Finish",
          "source_time": 29.3
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "4th",
      "translation_es": "Inversión de muñeca modificada",
      "literal_es": "kuzure (modificada) + kote (muñeca) + gaeshi (reversión)",
      "cue_es": "Una variante de la reversión de muñeca en la que la mano entra desde otro ángulo, llevando a uke al suelo de costado.",
      "key_points_es": [
        "Toma la mano de modo que el pulgar mire hacia dentro o hacia fuera, abriendo la muñeca.",
        "Dobla la muñeca con un giro corto y seco de todo el cuerpo.",
        "Mantén el codo cerca y acompaña a uke abajo en lugar de empujar."
      ],
      "mistakes_es": [
        "Abrir la muñeca con el brazo estirado.",
        "Girar solo la muñeca y no el cuerpo.",
        "Soltar el control mientras uke cae."
      ],
      "frames_ok": "ok"
    },
    {
      "id": "katame.kannuki-gatame",
      "japanese": "Kannuki Gatame",
      "translation": "Barred arm-lock",
      "translation_es": "Luxación con barra (cerrojo)",
      "literal": "kannuki (door bolt) + gatame (hold)",
      "literal_es": "kannuki (barra) + gatame (control)",
      "category": "katame",
      "grade": "3rd kyu",
      "belt": "Green",
      "cue": "A barred arm-lock: tori traps uke's bent arm against the body and levers the elbow, in the manner of a door bolt. A variant of the entangled arm-lock.",
      "cue_es": "Una luxación de barra: tori atrapa el brazo flexionado de uke contra el cuerpo y hace palanca sobre el codo, como una barra de puerta. Variante de la luxación enredada.",
      "key_points": [
        "Trap uke's bent arm tight against your chest; the lock comes from the body.",
        "Thread your forearms so the figure-four closes the bar over the elbow.",
        "Lever the joint slowly and stop the moment uke taps."
      ],
      "key_points_es": [
        "Atrapa el brazo flexionado de uke pegado a tu pecho; la luxación nace del cuerpo.",
        "Enlaza los antebrazos de modo que la «figura cuatro» cierre la barra sobre el codo.",
        "Haz palanca despacio y detente en cuanto uke abandone."
      ],
      "mistakes": [
        "Leaving space so the arm slips out of the bar.",
        "Pulling with the arms instead of closing the body over the elbow.",
        "Rushing the lever, which risks the joint."
      ],
      "mistakes_es": [
        "Dejar hueco y que el brazo escape de la barra.",
        "Tirar con los brazos en lugar de cerrar el cuerpo sobre el codo.",
        "Ir demasiado rápido con la palanca, con riesgo para la articulación."
      ],
      "source": {
        "title": "KANNUKI GATAME",
        "channel": "Welcome Mat Judo Channel",
        "url": "https://www.youtube.com/watch?v=5rfOTdljDls",
        "start": 40
      },
      "hero": 2,
      "order": 73,
      "frames": [
        {
          "src": "cards/katame.kannuki-gatame/01.jpg",
          "phase": "Approach",
          "source_time": 40.3
        },
        {
          "src": "cards/katame.kannuki-gatame/02.jpg",
          "phase": "Lock",
          "source_time": 60.4
        },
        {
          "src": "cards/katame.kannuki-gatame/03.jpg",
          "phase": "Control",
          "source_time": 120.8
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "3rd",
      "frames_ok": "ok"
    },
    {
      "id": "atemi.gedan-geri",
      "japanese": "Gedan Geri",
      "translation": "Low kick",
      "literal": "gedan (lower level) + geri (kick)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "From a guarded stance, chamber the rear leg and snap a low kick with the instep or ball of the foot into uke's thigh or knee, then recover the guard.",
      "key_points": [
        "Keep both hands up and the support knee slightly bent as the kick travels.",
        "Chamber the kicking leg before extending, so the kick is a snap rather than a push.",
        "Turn the hip into the low line and keep the toes back if you strike with the ball of the foot.",
        "Recover the foot under your body and rebuild the guard before the next action."
      ],
      "mistakes": [
        "Leaning the torso back and losing balance.",
        "Kicking with the toes instead of the instep or ball.",
        "Dropping the guard to swing the arms."
      ],
      "source": {
        "title": "JIU JITSU ATEMI WAZA GEDAN GERI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=ifW1j_5z5FQ",
        "start": 3
      },
      "hero": 2,
      "order": 113,
      "frames": [
        {
          "src": "cards/atemi.gedan-geri/01.jpg",
          "phase": "Guard",
          "source_time": 3
        },
        {
          "src": "cards/atemi.gedan-geri/02.jpg",
          "phase": "Strike",
          "source_time": 8
        },
        {
          "src": "cards/atemi.gedan-geri/03.jpg",
          "phase": "Return to guard",
          "source_time": 13
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Patada baja",
      "literal_es": "gedan (nivel bajo) + geri (patada)",
      "cue_es": "Desde una guardia, recoge la pierna trasera y lanza una patada baja con el empeine o la base de los dedos a la pierna o la rodilla de uke; recupera la guardia.",
      "key_points_es": [
        "Mantén las dos manos arriba y la rodilla de apoyo algo flexionada mientras viaja la patada.",
        "Recoge la pierna antes de extender, para que la patada sea un latigazo y no un empujón.",
        "Gira la cadera hacia la línea baja y mantén los dedos hacia atrás si golpeas con la base.",
        "Recupera el pie bajo el cuerpo y rehaz la guardia antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Echar el torso hacia atrás y perder el equilibrio.",
        "Golpear con los dedos en vez del empeine o la base.",
        "Bajar la guardia para balancear los brazos."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "atemi.atama-waza",
      "japanese": "Atama Waza",
      "translation": "Head strike",
      "literal": "atama (head) + waza (technique)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "In clinch range, hold uke's collar or arms, tuck your chin and drive the hard flat of your forehead forward with your legs and hips. The sheet lists the head strikes as a group; this card teaches the basic forehead strike.",
      "key_points": [
        "Close the distance and control uke's posture with the collar and far arm before the strike.",
        "Tuck your chin hard into your chest and hit with the flat forehead, not the crown.",
        "Drive from the legs and hips, not by swinging the neck; the head travels with the body.",
        "Return to guard with both hands in front and the chin still tucked."
      ],
      "mistakes": [
        "Swinging the head from the neck: you telegraph the strike and lose posture on impact.",
        "Hitting with the top of the skull, which risks your own neck and cuts your vision.",
        "Closing the eyes and dropping the guard, so uke can counter while you recover."
      ],
      "source": {
        "title": "ATAMA WAZA - JIU JITSU ATEMI WAZA - 1er dan",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=yejtzfzDTss",
        "start": 6
      },
      "hero": 2,
      "order": 114,
      "frames": [
        {
          "src": "cards/atemi.atama-waza/01.jpg",
          "phase": "Guard",
          "source_time": 6
        },
        {
          "src": "cards/atemi.atama-waza/02.jpg",
          "phase": "Strike",
          "source_time": 12
        },
        {
          "src": "cards/atemi.atama-waza/03.jpg",
          "phase": "Return to guard",
          "source_time": 16
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Golpes de cabeza",
      "literal_es": "atama (cabeza) + waza (técnica)",
      "cue_es": "En distancia de clinch, sujeta la solapa o los brazos de uke, mete la barbilla y lleva la frente plana hacia delante con las piernas y la cadera. El programa lo lista como grupo de golpes de cabeza; esta ficha enseña el golpe básico de frente.",
      "key_points_es": [
        "Cierra la distancia y controla la postura de uke con solapa y brazo lejano antes del golpe.",
        "Mete la barbilla en el pecho y golpea con la frente plana, no con la coronilla.",
        "Impulsa con piernas y cadera, no balanceando el cuello; la cabeza viaja con el cuerpo.",
        "Vuelve a la guardia con las dos manos delante y la barbilla aún metida."
      ],
      "mistakes_es": [
        "Balancear la cabeza desde el cuello: avisas el golpe y pierdes la postura en el impacto.",
        "Golpear con la parte superior del cráneo, que arriesga tu cuello y te quita visión.",
        "Cerrar los ojos y bajar la guardia, con lo que uke contraataca mientras te recuperas."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "atemi.ippon-nukite",
      "japanese": "Ippon Nukite",
      "translation": "One-finger spear hand",
      "literal": "ippon (one) + nukite (spear hand)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Spear the straight index finger into a soft target, with the finger aligned and the rest of the hand braced.",
      "key_points": [
        "Keep the index finger straight and in line with the forearm, not bent at the joint.",
        "Brace the finger with the thumb and the other fingers folded around it.",
        "Drive from the shoulder and hips, not the finger alone, into a soft target.",
        "Retract the hand immediately and restore the guard before the next action."
      ],
      "mistakes": [
        "Bending the finger on impact, which jams the joint instead of driving into the target.",
        "Using the finger without bracing it against the thumb, so it folds at the first resistance.",
        "Telegraphing the strike by pulling the hand back before the thrust."
      ],
      "source": {
        "title": "IPPON NUKITE - JIU JITSU ATEMI WAZA - 1er Dan",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=HipOy-_4q94",
        "start": 4
      },
      "hero": 2,
      "order": 115,
      "frames": [
        {
          "src": "cards/atemi.ippon-nukite/01.jpg",
          "phase": "Guard",
          "source_time": 4
        },
        {
          "src": "cards/atemi.ippon-nukite/02.jpg",
          "phase": "Strike",
          "source_time": 8
        },
        {
          "src": "cards/atemi.ippon-nukite/03.jpg",
          "phase": "Return to guard",
          "source_time": 13
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Mano en lanza de un dedo",
      "literal_es": "ippon (uno) + nukite (mano en lanza)",
      "cue_es": "Clava el dedo índice recto en un blanco blando, con el dedo alineado y el resto de la mano reforzándolo.",
      "key_points_es": [
        "Mantén el índice recto y alineado con el antebrazo, sin doblar la articulación.",
        "Refuerza el dedo con el pulgar y los demás dedos recogidos alrededor.",
        "Impulsa desde el hombro y la cadera, no solo con el dedo, hacia un blanco blando.",
        "Retira la mano de inmediato y recupera la guardia antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Doblar el dedo en el impacto, que bloquea la articulación en vez de entrar en el blanco.",
        "Usar el dedo sin reforzarlo contra el pulgar, con lo que cede ante la menor resistencia.",
        "Avisar el golpe echando la mano atrás antes de clavar."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "atemi.nihon-nukite",
      "japanese": "Nihon Nukite",
      "translation": "Two-finger spear hand",
      "literal": "nihon (two) + nukite (spear hand)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Spear the straight index and middle fingers into a soft target, keeping both fingers together and the hand braced.",
      "key_points": [
        "Keep the index and middle fingers straight and pressed together, in line with the forearm.",
        "Fold the little finger and ring finger down and brace them with the thumb along the hand edge.",
        "Drive from the shoulder and hips so the whole body follows the fingers into a soft target.",
        "Retract the hand along the same line and bring it back to the guard before the next action."
      ],
      "mistakes": [
        "Separating or bending the fingers on contact, so the hand folds instead of penetrating.",
        "Pushing with the fingers alone instead of driving them from the shoulder and hips.",
        "Leaving the hand extended after the strike, which invites uke to grab the wrist."
      ],
      "source": {
        "title": "NIHON NUKITE - JIU JITSU ATEMI WAZA - 1er dan",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=tOZt1PTUzhc",
        "start": 5
      },
      "hero": 2,
      "order": 116,
      "frames": [
        {
          "src": "cards/atemi.nihon-nukite/01.jpg",
          "phase": "Guard",
          "source_time": 5
        },
        {
          "src": "cards/atemi.nihon-nukite/02.jpg",
          "phase": "Strike",
          "source_time": 8
        },
        {
          "src": "cards/atemi.nihon-nukite/03.jpg",
          "phase": "Return to guard",
          "source_time": 18
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Mano en lanza de dos dedos",
      "literal_es": "nihon (dos) + nukite (mano en lanza)",
      "cue_es": "Clava los dedos índice y medio rectos en un blanco blando, manteniéndolos juntos y la mano reforzada.",
      "key_points_es": [
        "Mantén los dedos índice y medio rectos y pegados, alineados con el antebrazo.",
        "Dobla el meñique y el anular y refuérzalos con el pulgar a lo largo del canto de la mano.",
        "Impulsa desde el hombro y la cadera para que todo el cuerpo siga a los dedos hacia un blanco blando.",
        "Retira la mano por la misma línea y vuelve a la guardia antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Separar o doblar los dedos al contacto, con lo que la mano se pliega en vez de entrar.",
        "Empujar solo con los dedos en vez de llevarlos desde el hombro y la cadera.",
        "Dejar la mano extendida tras el golpe, que invita a uke a agarrar la muñeca."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "atemi.yonhon-nukite",
      "japanese": "Yonhon Nukite",
      "translation": "Four-finger spear hand",
      "literal": "yonhon (four) + nukite (spear hand)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Drive the four straight fingers into a soft target with the palm turned as the line requires, keeping the hand braced.",
      "key_points": [
        "Keep the four fingers straight and pressed together, with the thumb folded across the palm.",
        "Turn the palm so the fingertips meet the target square, not edge-on.",
        "Brace the hand by locking the wrist straight and keeping the forearm behind the fingers.",
        "Drive from the shoulder and hips, then retract the hand to the guard along the same line."
      ],
      "mistakes": [
        "Bending the fingers on contact, so the hand buckles against a hard surface.",
        "Striking with a loose hand and no thumb brace, which leaves the fingers unsupported.",
        "Overextending the arm and losing balance forward after the thrust."
      ],
      "source": {
        "title": "YONHON NUKITE - JIU JITSU ATEMI WAZA - 1er dan",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=NlwJh06tGr4",
        "start": 5
      },
      "hero": 2,
      "order": 117,
      "frames": [
        {
          "src": "cards/atemi.yonhon-nukite/01.jpg",
          "phase": "Guard",
          "source_time": 5
        },
        {
          "src": "cards/atemi.yonhon-nukite/02.jpg",
          "phase": "Strike",
          "source_time": 8
        },
        {
          "src": "cards/atemi.yonhon-nukite/03.jpg",
          "phase": "Return to guard",
          "source_time": 15
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Mano en lanza de cuatro dedos",
      "literal_es": "yonhon (cuatro) + nukite (mano en lanza)",
      "cue_es": "Clava los cuatro dedos rectos en un blanco blando con la palma orientada según la línea, manteniendo la mano reforzada.",
      "key_points_es": [
        "Mantén los cuatro dedos rectos y pegados, con el pulgar doblado sobre la palma.",
        "Gira la palma para que las puntas lleguen de frente al blanco, no de canto.",
        "Refuerza la mano con la muñeca recta y el antebrazo alineado detrás de los dedos.",
        "Impulsa desde el hombro y la cadera y retira la mano a la guardia por la misma línea."
      ],
      "mistakes_es": [
        "Doblar los dedos al contacto, con lo que la mano cede contra una superficie dura.",
        "Golpear con la mano floja y sin el pulgar de refuerzo, dejando los dedos sin apoyo.",
        "Extender demasiado el brazo y perder el equilibrio hacia delante tras el golpe."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "atemi.hiraken",
      "japanese": "Hiraken",
      "translation": "Flat fist",
      "literal": "hira (flat) + ken (fist)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Make a flat fist and strike with the ridge of the first two knuckles, keeping the wrist straight.",
      "key_points": [
        "Curl the fingers at the first joint so the hand forms a flat plate, not a knuckle fist.",
        "Strike with the ridge of the first two knuckles and keep the other knuckles tucked back.",
        "Keep the wrist straight and the forearm in line behind the knuckles when you land.",
        "Recover the hand to the guard on the same path, chin down and the other hand up."
      ],
      "mistakes": [
        "Hitting with the fingertips, which bend back instead of striking with the knuckle ridge.",
        "Bending the wrist on impact, so the force leaks away and the joint takes the load.",
        "Using a loose fist, which spreads the impact across the whole hand."
      ],
      "source": {
        "title": "Karate Striking Points - Knuckle Joint - Hira Ken",
        "channel": "Brian Cole",
        "url": "https://www.youtube.com/watch?v=WbPjBYnLT28",
        "start": 13.2
      },
      "hero": 2,
      "order": 118,
      "frames": [
        {
          "src": "cards/atemi.hiraken/01.jpg",
          "phase": "Flat fist",
          "source_time": 13.2
        },
        {
          "src": "cards/atemi.hiraken/02.jpg",
          "phase": "Guard",
          "source_time": 43.2
        },
        {
          "src": "cards/atemi.hiraken/03.jpg",
          "phase": "Strike",
          "source_time": 44
        },
        {
          "src": "cards/atemi.hiraken/04.jpg",
          "phase": "Recover",
          "source_time": 46.6
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Puño plano",
      "literal_es": "hira (plano) + ken (puño)",
      "cue_es": "Forma un puño plano y golpea con la línea de los dos primeros nudillos, manteniendo la muñeca recta.",
      "key_points_es": [
        "Dobla los dedos por la primera articulación para formar una placa plana, no un puño de nudillos.",
        "Golpea con la línea de los dos primeros nudillos y mantén los demás recogidos.",
        "Mantén la muñeca recta y el antebrazo alineado detrás de los nudillos al impactar.",
        "Recupera la mano a la guardia por el mismo camino, con la barbilla baja y la otra mano arriba."
      ],
      "mistakes_es": [
        "Golpear con las puntas de los dedos, que se doblan hacia atrás en vez de golpear con los nudillos.",
        "Doblar la muñeca en el impacto, con lo que la fuerza se pierde y la articulación carga.",
        "Usar un puño flojo, que reparte el impacto por toda la mano."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "atemi.ippon-ken",
      "japanese": "Ippon Ken",
      "translation": "One-knuckle fist",
      "literal": "ippon (one) + ken (fist)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Make a fist with the index knuckle forward, brace it with the thumb and strike a soft target.",
      "key_points": [
        "Make a fist and push the index knuckle forward, with the thumb braced over the middle finger.",
        "Keep the wrist straight and the forearm behind the knuckle so the line does not break.",
        "Strike only a soft target such as the throat, the solar plexus or the ribs, never bone.",
        "Retract the knuckle immediately and rebuild the guard before the next action."
      ],
      "mistakes": [
        "Leaving the knuckle unsupported, so the index joint bends sideways on impact.",
        "Hitting a hard target such as the skull or the elbow, which jams the knuckle.",
        "Bending the wrist at the moment of impact and losing the line of force."
      ],
      "source": {
        "title": "IPPON KEN",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=pupiYDC4Mq4",
        "start": 5
      },
      "hero": 2,
      "order": 119,
      "frames": [
        {
          "src": "cards/atemi.ippon-ken/01.jpg",
          "phase": "Guard",
          "source_time": 5
        },
        {
          "src": "cards/atemi.ippon-ken/02.jpg",
          "phase": "Strike",
          "source_time": 12
        },
        {
          "src": "cards/atemi.ippon-ken/03.jpg",
          "phase": "Return to guard",
          "source_time": 18
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Puño de un nudillo",
      "literal_es": "ippon (uno) + ken (puño)",
      "cue_es": "Forma un puño con el nudillo del índice adelante, refuérzalo con el pulgar y golpea un blanco blando.",
      "key_points_es": [
        "Forma el puño y adelanta el nudillo del índice, con el pulgar apoyado sobre el dedo medio.",
        "Mantén la muñeca recta y el antebrazo detrás del nudillo para que la línea no se rompa.",
        "Golpea solo un blanco blando como la garganta, el plexo o las costillas, nunca hueso.",
        "Retira el nudillo de inmediato y rehaz la guardia antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Dejar el nudillo sin apoyo, con lo que la articulación del índice se dobla de lado.",
        "Golpear un blanco duro como el cráneo o el codo, que bloquea el nudillo.",
        "Doblar la muñeca en el momento del impacto y perder la línea de fuerza."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "atemi.nakadaka-ippon-ken",
      "japanese": "Nakadaka Ippon Ken",
      "translation": "Middle-knuckle one-knuckle fist",
      "literal": "nakadaka (middle knuckle) + ippon (one) + ken (fist)",
      "category": "atemi",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Make a fist with the middle knuckle forward, brace it with the thumb and strike a soft target.",
      "key_points": [
        "Form the fist and push the middle-finger knuckle forward, with the thumb braced on the index finger.",
        "Line the knuckle up with a soft target and keep the wrist straight, not bent.",
        "Drive from the legs and hips with a short, precise thrust; the arm does not wind up.",
        "Retract along the same line and recover the guard before the next action."
      ],
      "mistakes": [
        "Using the middle knuckle without bracing it, so the joint bends sideways.",
        "Hitting a hard target such as the skull, which jams the knuckle.",
        "Overextending the arm, so the elbow locks and you lose the guard."
      ],
      "source": {
        "title": "NAKADAKA IPPON KEN - JIU JITSU ATEMI WAZA - 1er dan",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=6E7Mg_5IU7Y",
        "start": 5
      },
      "hero": 2,
      "order": 120,
      "frames": [
        {
          "src": "cards/atemi.nakadaka-ippon-ken/01.jpg",
          "phase": "Guard",
          "source_time": 5
        },
        {
          "src": "cards/atemi.nakadaka-ippon-ken/02.jpg",
          "phase": "Strike",
          "source_time": 10
        },
        {
          "src": "cards/atemi.nakadaka-ippon-ken/03.jpg",
          "phase": "Return to guard",
          "source_time": 15
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Puño de un nudillo con el nudillo medio",
      "literal_es": "nakadaka (nudillo medio) + ippon (uno) + ken (puño)",
      "cue_es": "Forma un puño con el nudillo medio adelante, refuérzalo con el pulgar y golpea un blanco blando.",
      "key_points_es": [
        "Forma el puño y adelanta el nudillo del dedo medio, con el pulgar apoyado en el índice.",
        "Alinea el nudillo con un blanco blando y mantén la muñeca recta, sin doblarla.",
        "Impulsa con piernas y caderas en un empuje corto y preciso; el brazo no se enrolla.",
        "Retira el puño por la misma línea y recupera la guardia antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Usar el nudillo medio sin apoyo, con lo que la articulación se dobla de lado.",
        "Golpear un blanco duro como el cráneo, que bloquea el nudillo.",
        "Extender demasiado el brazo, con lo que el codo se bloquea y pierdes la guardia."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "uke.sokutei-osae-uke",
      "japanese": "Sokutei Osae Uke",
      "translation": "Sole-of-foot pressing block",
      "literal": "sokutei (sole) + osae (press) + uke (block)",
      "category": "uke",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Lift the foot and press the sole against uke's low kick or thrust, using the leg to stop it while the hands keep the guard.",
      "key_points": [
        "Read the low line early and lift the foot without leaning your torso back.",
        "Present the sole with the toes pulled back and the ankle locked, ready to absorb.",
        "Press through the leg and keep the standing knee soft so the block springs, not crashes.",
        "Set the foot down in guard under your body, not behind you or across the line."
      ],
      "mistakes": [
        "Lifting the foot too late, so the kick arrives before the sole is in place.",
        "Leaning the torso away and losing balance on the standing leg.",
        "Turning the sole away from the attack, which opens the line you meant to close."
      ],
      "source": {
        "title": "Sokutei Osae Uke",
        "channel": "María Merino Fernández",
        "url": "https://www.youtube.com/watch?v=kR5mlRNxvJA",
        "start": 8.35
      },
      "hero": 2,
      "order": 121,
      "frames": [
        {
          "src": "cards/uke.sokutei-osae-uke/01.jpg",
          "phase": "Attack",
          "source_time": 8.35
        },
        {
          "src": "cards/uke.sokutei-osae-uke/02.jpg",
          "phase": "Block",
          "source_time": 8.55
        },
        {
          "src": "cards/uke.sokutei-osae-uke/03.jpg",
          "phase": "Return",
          "source_time": 8.75
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Bloqueo con la planta del pie",
      "literal_es": "sokutei (planta del pie) + osae (presión) + uke (bloqueo)",
      "cue_es": "Levanta el pie y presiona la planta contra la patada o el empuje bajo de uke, usando la pierna para detenerlo mientras las manos mantienen la guardia.",
      "key_points_es": [
        "Lee la línea baja pronto y levanta el pie sin echar el torso hacia atrás.",
        "Presenta la planta con los dedos recogidos y el tobillo firme, listo para absorber.",
        "Presiona con la pierna y mantén la rodilla de apoyo flexible para que el bloqueo amortigüe.",
        "Apoya el pie en guardia bajo el cuerpo, no detrás de ti ni cruzado sobre la línea."
      ],
      "mistakes_es": [
        "Levantar el pie demasiado tarde, con lo que la patada llega antes de que la planta esté puesta.",
        "Inclinar el torso hacia atrás y perder el equilibrio sobre la pierna de apoyo.",
        "Girar la planta fuera del ataque, que abre la línea que querías cerrar."
      ],
      "frames_ok": "review",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "uke.sokuto-osae-uke",
      "japanese": "Sokuto Osae Uke",
      "translation": "Foot-edge pressing block",
      "literal": "sokuto (foot edge) + osae (press) + uke (block)",
      "category": "uke",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Turn the hip and press the blade of the foot against uke's low kick, keeping the standing leg stable.",
      "key_points": [
        "Turn the hip so the outer edge of the foot faces the incoming kick before you lift it.",
        "Lift the knee to hip height and press with the blade of the foot, not with the toes.",
        "Keep the standing leg slightly bent and the guard up so the block does not unbalance you.",
        "Set the foot back under your body in guard, not behind you or across the line."
      ],
      "mistakes": [
        "Meeting the kick with the toes instead of the edge, which bends them back.",
        "Standing too tall on the support leg, so the block pushes you off balance.",
        "Dropping the guard to lift the leg, which leaves the head and centre open."
      ],
      "source": {
        "title": "JIU JITSU UKE WAZA SOKUTO OSAE UKE",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=GQzTKdtgnyc",
        "start": 5
      },
      "hero": 2,
      "order": 122,
      "frames": [
        {
          "src": "cards/uke.sokuto-osae-uke/01.jpg",
          "phase": "Attack",
          "source_time": 5
        },
        {
          "src": "cards/uke.sokuto-osae-uke/02.jpg",
          "phase": "Block",
          "source_time": 10
        },
        {
          "src": "cards/uke.sokuto-osae-uke/03.jpg",
          "phase": "Return",
          "source_time": 15
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Bloqueo con el canto del pie",
      "literal_es": "sokuto (canto del pie) + osae (presión) + uke (bloqueo)",
      "cue_es": "Gira la cadera y presiona el canto del pie contra la patada baja de uke, manteniendo estable la pierna de apoyo.",
      "key_points_es": [
        "Gira la cadera para que el canto exterior del pie mire a la patada antes de levantarlo.",
        "Sube la rodilla a la altura de la cadera y presiona con el canto, no con los dedos.",
        "Mantén la pierna de apoyo algo flexionada y la guardia arriba para no desequilibrarte.",
        "Devuelve el pie bajo el cuerpo en guardia, ni detrás ni cruzado sobre la línea."
      ],
      "mistakes_es": [
        "Recibir la patada con los dedos en vez del canto, que se doblan hacia atrás.",
        "Quedarte demasiado alto sobre la pierna de apoyo, con lo que el bloqueo te desequilibra.",
        "Bajar la guardia para subir la pierna, que deja la cabeza y el centro abiertos."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "uke.mikazuki-geri-uke",
      "japanese": "Mikazuki Geri Uke",
      "translation": "Crescent-kick block",
      "literal": "mikazuki (crescent) + geri (kick) + uke (block)",
      "category": "uke",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Sweep the leg in a crescent arc and use the sole or edge of the foot to deflect uke's incoming arm or kick.",
      "key_points": [
        "Chamber the leg with the knee across the body and open the hip before the foot travels.",
        "Sweep a controlled crescent from the inside out across the attack line, not a wide swing.",
        "Deflect with the sole or the outer edge of the foot, toes pulled back and ankle firm.",
        "Recover the foot under the body to guard and keep both hands up through the block."
      ],
      "mistakes": [
        "Swinging the leg wide from the hip, which turns the block into a kick you cannot stop.",
        "Blocking with the toes, so the foot folds back against the incoming line.",
        "Letting the foot drop after the block instead of recovering it under the body."
      ],
      "source": {
        "title": "UKE WAZA JIUJITSU",
        "channel": "Club Jiu-Jitsu Sant Cugat",
        "url": "https://www.youtube.com/watch?v=y7V0o0_TXlU",
        "start": 53.4,
        "note": "Solo federation demonstration: the frames show the crescent sweep itself, not a paired incoming attack. The execution is kept for review because the clip is a federation exam of a different jujitsu school."
      },
      "hero": 2,
      "order": 123,
      "frames": [
        {
          "src": "cards/uke.mikazuki-geri-uke/01.jpg",
          "phase": "Chamber",
          "source_time": 53.4
        },
        {
          "src": "cards/uke.mikazuki-geri-uke/02.jpg",
          "phase": "Sweep",
          "source_time": 53.7
        },
        {
          "src": "cards/uke.mikazuki-geri-uke/03.jpg",
          "phase": "Return",
          "source_time": 54
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Bloqueo con patada en media luna",
      "literal_es": "mikazuki (media luna) + geri (patada) + uke (bloqueo)",
      "cue_es": "Barre la pierna en un arco de media luna y usa la planta o el canto del pie para desviar el brazo o la patada de uke.",
      "key_points_es": [
        "Recoge la pierna con la rodilla cruzada al cuerpo y abre la cadera antes de que viaje el pie.",
        "Barre un arco de media luna controlado de dentro afuera sobre la línea del ataque, no un balanceo amplio.",
        "Desvía con la planta o el canto exterior del pie, con los dedos recogidos y el tobillo firme.",
        "Recupera el pie bajo el cuerpo en guardia y mantén las dos manos arriba durante el bloqueo."
      ],
      "mistakes_es": [
        "Balancear la pierna desde la cadera, con lo que el bloqueo se vuelve una patada que no puedes frenar.",
        "Bloquear con los dedos, con lo que el pie se dobla contra la línea que llega.",
        "Dejar caer el pie tras el bloqueo en vez de recuperarlo bajo el cuerpo."
      ],
      "frames_ok": "review",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "nage.uki-otoshi",
      "japanese": "Uki Otoshi",
      "translation": "Floating drop",
      "literal": "uki (floating) + otoshi (drop)",
      "category": "nage",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Break uke's balance forward, step back and drop your body while pulling both sleeves down and forward; uke falls in front of you.",
      "key_points": [
        "Break uke forward onto the toes with both sleeve grips before your body starts to drop.",
        "Step back with one foot and drop the hips straight down, keeping the back upright.",
        "Pull both sleeves down and forward in a long arc, not out to the sides.",
        "Keep the grips through the fall and settle uke on the mat in front of your feet."
      ],
      "mistakes": [
        "Trying to lift uke instead of letting your body drop under their balance.",
        "Pulling with the arms alone while the hips stay high and the legs straight.",
        "Dropping before kuzushi, so uke steps off and the throw dies."
      ],
      "source": {
        "title": "浮落 / Uki-otoshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=6H5tmncOY4Q",
        "start": 12
      },
      "hero": 2,
      "order": 124,
      "frames": [
        {
          "src": "cards/nage.uki-otoshi/01.jpg",
          "phase": "Grip",
          "source_time": 12
        },
        {
          "src": "cards/nage.uki-otoshi/02.jpg",
          "phase": "Off-balance",
          "source_time": 24
        },
        {
          "src": "cards/nage.uki-otoshi/03.jpg",
          "phase": "Throw",
          "source_time": 36
        },
        {
          "src": "cards/nage.uki-otoshi/04.jpg",
          "phase": "Landing",
          "source_time": 48
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Caída flotante",
      "literal_es": "uki (flotante) + otoshi (caída)",
      "cue_es": "Rompe el equilibrio de uke hacia delante, retrocede y baja el cuerpo mientras tiras de ambas mangas hacia abajo y adelante; uke cae delante de ti.",
      "key_points_es": [
        "Rompe el equilibrio de uke hacia delante, sobre las puntas, con las dos mangas antes de bajar.",
        "Retrocede un pie y baja la cadera en vertical, manteniendo la espalda erguida.",
        "Tira de las dos mangas hacia abajo y adelante en un arco largo, no hacia los lados.",
        "Mantén los agarres durante la caída y deja a uke en el tatami delante de tus pies."
      ],
      "mistakes_es": [
        "Intentar levantar a uke en vez de dejar caer tu cuerpo bajo su equilibrio.",
        "Tirar solo con los brazos mientras la cadera sigue alta y las piernas rectas.",
        "Bajar antes de crear el kuzushi, con lo que uke da un paso y la proyección muere."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "nage.kata-guruma",
      "japanese": "Kata Guruma",
      "translation": "Shoulder wheel",
      "literal": "kata (shoulder) + guruma (wheel)",
      "category": "nage",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Load uke across your shoulders, hold the inside of the thigh and the arm, turn and drop to throw.",
      "key_points": [
        "Break uke forward, step in deep and take the inside of the far thigh with your free hand.",
        "Load uke across both shoulders, not on the neck, and keep the back straight.",
        "Keep your hips under the load and your knees bent before you start the turn.",
        "Turn and lower uke to the mat under control; do not let go at the top."
      ],
      "mistakes": [
        "Bending the back to lift instead of sitting under the load with the legs.",
        "Loading uke on the neck, which risks both their spine and your balance.",
        "Letting the legs drift away from under uke so the load pulls you forward."
      ],
      "source": {
        "title": "KATA GURUMA",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=oZVcQHCMC9E",
        "start": 5
      },
      "hero": 2,
      "order": 125,
      "frames": [
        {
          "src": "cards/nage.kata-guruma/01.jpg",
          "phase": "Grip",
          "source_time": 5
        },
        {
          "src": "cards/nage.kata-guruma/02.jpg",
          "phase": "Entry",
          "source_time": 8
        },
        {
          "src": "cards/nage.kata-guruma/03.jpg",
          "phase": "Load",
          "source_time": 10
        },
        {
          "src": "cards/nage.kata-guruma/04.jpg",
          "phase": "Throw",
          "source_time": 13
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Rueda sobre los hombros",
      "literal_es": "kata (hombro) + guruma (rueda)",
      "cue_es": "Carga a uke sobre los hombros, sujeta el interior del muslo y el brazo, gira y baja para proyectar.",
      "key_points_es": [
        "Rompe el equilibrio hacia delante, entra a fondo y toma el interior del muslo lejano con la mano libre.",
        "Carga a uke sobre los dos hombros, no sobre el cuello, y mantén la espalda recta.",
        "Mantén la cadera bajo la carga y las rodillas flexionadas antes de girar.",
        "Gira y baja a uke al tatami con control; no lo sueltes en lo alto de la proyección."
      ],
      "mistakes_es": [
        "Doblar la espalda para levantar en vez de sentarte bajo la carga con las piernas.",
        "Cargar a uke sobre el cuello, que arriesga su columna y tu equilibrio.",
        "Dejar que las piernas se alejen de debajo de uke, con lo que la carga te arrastra."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "nage.morote-gari",
      "japanese": "Morote Gari",
      "translation": "Two-hand reap",
      "literal": "morote (both hands) + gari (reap)",
      "category": "nage",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Change level, drive into uke's legs, grip both thighs and lift while turning to the side.",
      "key_points": [
        "Change level by bending the knees, not the waist, and drive your head inside uke's chest.",
        "Wrap both arms around the thighs with the hands locked and keep your back straight.",
        "Drive through uke's centre with the legs and turn them sideways over your shoulder line.",
        "Follow uke all the way to the mat and settle the pin before you release the legs."
      ],
      "mistakes": [
        "Bending at the waist, which puts your head low and your back under the load.",
        "Dropping your head outside uke's hip, so they can sprawl on your neck.",
        "Stopping the drive on contact instead of running through the legs."
      ],
      "source": {
        "title": "MOROTE GARI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=bhEurqcpZNA",
        "start": 5
      },
      "hero": 2,
      "order": 126,
      "frames": [
        {
          "src": "cards/nage.morote-gari/01.jpg",
          "phase": "Grip",
          "source_time": 5
        },
        {
          "src": "cards/nage.morote-gari/02.jpg",
          "phase": "Level change",
          "source_time": 7
        },
        {
          "src": "cards/nage.morote-gari/03.jpg",
          "phase": "Throw",
          "source_time": 10
        },
        {
          "src": "cards/nage.morote-gari/04.jpg",
          "phase": "Control",
          "source_time": 11
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Siega a dos manos",
      "literal_es": "morote (ambas manos) + gari (siega)",
      "cue_es": "Cambia de nivel, entra en las piernas de uke, agarra ambos muslos y levanta girando hacia un lado.",
      "key_points_es": [
        "Cambia de nivel flexionando las rodillas, no la cintura, y mete la cabeza dentro del pecho de uke.",
        "Abraza los dos muslos con las manos trabadas y mantén la espalda recta.",
        "Empuja a través del centro de uke con las piernas y gíralo de lado, sobre la línea del hombro.",
        "Acompaña a uke al tatami y asienta el control antes de soltar las piernas."
      ],
      "mistakes_es": [
        "Doblarte por la cintura, que baja tu cabeza y pone la espalda bajo la carga.",
        "Bajar la cabeza fuera de la cadera de uke, que puede desplomarse sobre tu cuello.",
        "Parar el empuje al contacto en vez de seguir a través de las piernas."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "nage.sasae-tsurikomi-ashi",
      "japanese": "Sasae Tsurikomi Ashi",
      "translation": "Supporting foot lift-pull throw",
      "literal": "sasae (supporting) + tsuri (lifting) + komi (pulling in) + ashi (foot)",
      "category": "nage",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Break uke forward, block the advancing ankle with the sole of your foot and pull-lift the sleeve and collar to turn uke over.",
      "key_points": [
        "Break uke forward and onto the toes with the collar and sleeve before the foot blocks.",
        "Place the sole of the blocking foot against the advancing ankle, not the knee or shin.",
        "Pull and lift with both hands as the ankle stops, turning uke over the blocked foot.",
        "Keep the support knee bent and your weight over it so the block does not push you back."
      ],
      "mistakes": [
        "Blocking too high at the knee, which lets uke step over the block.",
        "Pulling without kuzushi, so uke keeps their balance and simply lifts the foot.",
        "Losing your balance on the support leg as you reach for the ankle."
      ],
      "source": {
        "title": "SASAE TSURIKOMI ASHI",
        "channel": "TheJudoforall",
        "url": "https://www.youtube.com/watch?v=nrmtaMeVQd4",
        "start": 2
      },
      "hero": 2,
      "order": 127,
      "frames": [
        {
          "src": "cards/nage.sasae-tsurikomi-ashi/01.jpg",
          "phase": "Grip",
          "source_time": 2
        },
        {
          "src": "cards/nage.sasae-tsurikomi-ashi/02.jpg",
          "phase": "Off-balance",
          "source_time": 5
        },
        {
          "src": "cards/nage.sasae-tsurikomi-ashi/03.jpg",
          "phase": "Throw",
          "source_time": 7
        },
        {
          "src": "cards/nage.sasae-tsurikomi-ashi/04.jpg",
          "phase": "Control",
          "source_time": 12
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Proyección tirando y levantando sobre el pie de apoyo",
      "literal_es": "sasae (apoyo) + tsuri (tirar hacia arriba) + komi (traer) + ashi (pie)",
      "cue_es": "Rompe el equilibrio de uke hacia delante, bloquea el tobillo que avanza con la planta del pie y tira-eleva de la manga y la solapa para girarlo.",
      "key_points_es": [
        "Rompe el equilibrio de uke hacia delante y sobre las puntas con solapa y manga antes de bloquear.",
        "Apoya la planta del pie que bloquea contra el tobillo que avanza, no contra la rodilla ni la espinilla.",
        "Tira y eleva con las dos manos mientras el tobillo se detiene, girando a uke sobre el pie bloqueado.",
        "Mantén la rodilla de apoyo flexionada y el peso sobre ella para que el bloqueo no te empuje."
      ],
      "mistakes_es": [
        "Bloquear demasiado alto, en la rodilla, con lo que uke pasa por encima del bloqueo.",
        "Tirar sin kuzushi, con lo que uke conserva el equilibrio y solo levanta el pie.",
        "Perder el equilibrio sobre la pierna de apoyo al ir a por el tobillo."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "nage.ushiro-goshi",
      "japanese": "Ushiro Goshi",
      "translation": "Rear hip throw",
      "literal": "ushiro (behind) + goshi (hip)",
      "category": "nage",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "As uke drives forward, slip your hips under theirs, hold the waist and lift, then turn and throw backward.",
      "key_points": [
        "Close the distance as uke drives in and slip your hips below theirs before the lift.",
        "Hold the waist or the belt with both arms and pull uke tight against your chest.",
        "Lift with the legs and hips, keeping your back straight and uke's feet off the mat.",
        "Turn uke over your hip and guide them down to the mat; do not fall backwards on them."
      ],
      "mistakes": [
        "Standing too far away, so the hips never get under uke's centre.",
        "Trying to lift with the back instead of the legs, which jams your spine.",
        "Falling backwards without control, so your weight lands on uke's chest."
      ],
      "source": {
        "title": "後腰 / Ushiro-goshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=ORIYstuxYT8",
        "start": 12
      },
      "hero": 2,
      "order": 128,
      "frames": [
        {
          "src": "cards/nage.ushiro-goshi/01.jpg",
          "phase": "Grip",
          "source_time": 12
        },
        {
          "src": "cards/nage.ushiro-goshi/02.jpg",
          "phase": "Entry",
          "source_time": 27
        },
        {
          "src": "cards/nage.ushiro-goshi/03.jpg",
          "phase": "Throw",
          "source_time": 42
        },
        {
          "src": "cards/nage.ushiro-goshi/04.jpg",
          "phase": "Landing",
          "source_time": 55
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Proyección de cadera hacia atrás",
      "literal_es": "ushiro (detrás) + goshi (cadera)",
      "cue_es": "Cuando uke empuja hacia delante, mete la cadera bajo la suya, sujeta la cintura y levanta; después gira y proyecta hacia atrás.",
      "key_points_es": [
        "Cierra la distancia cuando uke entra y mete la cadera por debajo de la suya antes de levantar.",
        "Abraza la cintura o el cinturón con los dos brazos y pega a uke contra tu pecho.",
        "Levanta con piernas y cadera, con la espalda recta y los pies de uke fuera del tatami.",
        "Gira a uke sobre tu cadera y guíalo al tatami; no caigas hacia atrás sobre él."
      ],
      "mistakes_es": [
        "Quedarte demasiado lejos, con lo que la cadera nunca llega bajo el centro de uke.",
        "Intentar levantar con la espalda en vez de con las piernas, que bloquea tu columna.",
        "Caer hacia atrás sin control, con lo que tu peso aterriza sobre el pecho de uke."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "nage.tomoe-nage",
      "japanese": "Tomoe Nage",
      "translation": "Circle throw",
      "literal": "tomoe (circle) + nage (throw)",
      "category": "nage",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Break uke forward, place the sole of your foot on the hip, roll back and guide uke over in a circle.",
      "key_points": [
        "Break uke forward onto the toes before you sit, so their weight is already past your centre.",
        "Place the sole of the foot on the hip or the lower belly, never on the knee.",
        "Sit back and roll onto your back with the hips, keeping the leg loaded like a spring.",
        "Guide uke over your head in a circle and follow them to the mat with the grip."
      ],
      "mistakes": [
        "Sitting before kuzushi, so uke simply steps back and looks down at you.",
        "Letting the foot slip off the hip, which removes the fulcrum of the throw.",
        "Throwing uke over without control and letting them land on their head."
      ],
      "source": {
        "title": "TOMOE NAGE",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=GvP3hYmH6SI",
        "start": 5
      },
      "hero": 2,
      "order": 129,
      "frames": [
        {
          "src": "cards/nage.tomoe-nage/01.jpg",
          "phase": "Grip",
          "source_time": 5
        },
        {
          "src": "cards/nage.tomoe-nage/02.jpg",
          "phase": "Off-balance",
          "source_time": 18
        },
        {
          "src": "cards/nage.tomoe-nage/03.jpg",
          "phase": "Entry",
          "source_time": 20
        },
        {
          "src": "cards/nage.tomoe-nage/04.jpg",
          "phase": "Throw",
          "source_time": 22
        },
        {
          "src": "cards/nage.tomoe-nage/05.jpg",
          "phase": "Landing",
          "source_time": 24
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Proyección en círculo",
      "literal_es": "tomoe (círculo) + nage (proyección)",
      "cue_es": "Rompe el equilibrio de uke hacia delante, coloca la planta del pie en la cadera, rueda hacia atrás y guía a uke en círculo.",
      "key_points_es": [
        "Rompe el equilibrio de uke hacia delante, sobre las puntas, antes de sentarte.",
        "Coloca la planta del pie en la cadera o el bajo vientre, nunca en la rodilla.",
        "Siéntate y rueda sobre la espalda con la cadera, manteniendo la pierna cargada como un resorte.",
        "Guía a uke por encima de tu cabeza en círculo y acompáñalo al tatami con el agarre."
      ],
      "mistakes_es": [
        "Sentarte antes del kuzushi, con lo que uke da un paso atrás y te mira desde arriba.",
        "Dejar que el pie resbale de la cadera, que elimina el punto de apoyo de la proyección.",
        "Proyectar a uke sin control y dejar que caiga sobre la cabeza."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "shime.kata-te-jime",
      "japanese": "Kata Te Jime",
      "translation": "Single-hand choke",
      "literal": "kata (one side) + te (hand) + jime (choke)",
      "category": "shime",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "From behind or the side, slide one hand deep into the collar and use the other hand on the head to close the choke.",
      "key_points": [
        "Slide four fingers deep into the collar with the knuckles in and the palm on the neck.",
        "Control the head with the free hand so uke cannot turn their chin into your forearm.",
        "Close the elbow of the collar hand to your ribs and use body weight, not the arm.",
        "Release the grip the instant uke taps or goes quiet; never hold to the count."
      ],
      "mistakes": [
        "Taking a shallow grip on the collar, which leaves the forearm outside the neck.",
        "Squeezing with the arms only while the body stays upright and away.",
        "Ignoring the head, so uke turns their chin into the gap and breathes."
      ],
      "source": {
        "title": "KATATE JIME",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=kamloL1BdxY",
        "start": 2
      },
      "hero": 2,
      "order": 131,
      "frames": [
        {
          "src": "cards/shime.kata-te-jime/01.jpg",
          "phase": "Grip",
          "source_time": 2
        },
        {
          "src": "cards/shime.kata-te-jime/02.jpg",
          "phase": "Control",
          "source_time": 4
        },
        {
          "src": "cards/shime.kata-te-jime/03.jpg",
          "phase": "Set",
          "source_time": 6
        },
        {
          "src": "cards/shime.kata-te-jime/04.jpg",
          "phase": "Release",
          "source_time": 9
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Estrangulación a una mano",
      "literal_es": "kata (uno) + te (mano) + jime (estrangulación)",
      "cue_es": "Desde detrás o de lado, desliza una mano a fondo en la solapa y usa la otra en la cabeza para cerrar la estrangulación.",
      "key_points_es": [
        "Mete cuatro dedos a fondo en la solapa con los nudillos dentro y la palma en el cuello.",
        "Controla la cabeza con la mano libre para que uke no gire la barbilla hacia tu antebrazo.",
        "Cierra el codo de la mano que agarra contra tus costillas y usa el peso del cuerpo, no el brazo.",
        "Suelta en el instante en que uke palmeé o se quede quieto; nunca aguantes la cuenta."
      ],
      "mistakes_es": [
        "Agarra la solapa superficialmente, con lo que el antebrazo queda fuera del cuello.",
        "Apretar solo con los brazos mientras el cuerpo sigue erguido y lejos.",
        "Descuidar la cabeza, con lo que uke gira la barbilla hacia el hueco y respira."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "osae.hiza-gatame",
      "japanese": "Hiza Gatame",
      "translation": "Knee hold",
      "literal": "hiza (knee) + gatame (hold)",
      "category": "osae",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Place the knee on uke's chest or shoulder, keep the base wide and control the near arm.",
      "key_points": [
        "Place the knee on uke's chest or near shoulder, never on the throat or the face.",
        "Spread the other foot wide and keep the toes on the mat for a stable base.",
        "Trap the near arm against your thigh and control the head with your free hand.",
        "Adjust the pressure with your weight over the knee, not by driving the knee down."
      ],
      "mistakes": [
        "Placing the knee too high, on the throat, which is dangerous and easy to escape.",
        "Keeping a narrow base, so uke rolls you over the knee.",
        "Loading too much weight and losing the arm control."
      ],
      "source": {
        "title": "HIZA GATAME",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=pdC3a8NR0P4",
        "start": 6
      },
      "hero": 2,
      "order": 132,
      "frames": [
        {
          "src": "cards/osae.hiza-gatame/01.jpg",
          "phase": "Entry",
          "source_time": 6
        },
        {
          "src": "cards/osae.hiza-gatame/02.jpg",
          "phase": "Control",
          "source_time": 8
        },
        {
          "src": "cards/osae.hiza-gatame/03.jpg",
          "phase": "Release",
          "source_time": 9
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Control con la rodilla",
      "literal_es": "hiza (rodilla) + gatame (control)",
      "cue_es": "Coloca la rodilla en el pecho o el hombro de uke, mantén la base ancha y controla el brazo cercano.",
      "key_points_es": [
        "Coloca la rodilla en el pecho o el hombro cercano de uke, nunca en la garganta ni en la cara.",
        "Abre bien el otro pie y mantén los dedos en el tatami para una base estable.",
        "Atrapa el brazo cercano contra tu muslo y controla la cabeza con la mano libre.",
        "Ajusta la presión con tu peso sobre la rodilla, no empujando la rodilla hacia abajo."
      ],
      "mistakes_es": [
        "Colocar la rodilla demasiado alta, en la garganta, que es peligroso y fácil de escapar.",
        "Mantener una base estrecha, con lo que uke te voltea por encima de la rodilla.",
        "Cargar demasiado peso y perder el control del brazo."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "osae.mune-gatame",
      "japanese": "Mune Gatame",
      "translation": "Chest hold",
      "literal": "mune (chest) + gatame (hold)",
      "category": "osae",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Chest-to-chest, keep the hips low, control the head and near arm and settle your weight.",
      "key_points": [
        "Lie chest to chest with your hips low and your weight over uke's sternum, not on your knees.",
        "Control the head with your shoulder or near hand so uke cannot turn away.",
        "Trap the near arm against your side and keep your elbow tight to the ribs.",
        "Spread the knees wide and stay on the balls of the feet so uke cannot roll you."
      ],
      "mistakes": [
        "Lying with the hips too high, which lets uke bridge and turn into you.",
        "Leaving the head free, so uke turns their face away and starts the escape.",
        "Crossing the near arm too far over the chest, which opens the space under you."
      ],
      "source": {
        "title": "MUNE GATAME",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=zr9mdE48ORE",
        "start": 3
      },
      "hero": 2,
      "order": 133,
      "frames": [
        {
          "src": "cards/osae.mune-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 3
        },
        {
          "src": "cards/osae.mune-gatame/02.jpg",
          "phase": "Control",
          "source_time": 5
        },
        {
          "src": "cards/osae.mune-gatame/03.jpg",
          "phase": "Release",
          "source_time": 10
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Control con el pecho",
      "literal_es": "mune (pecho) + gatame (control)",
      "cue_es": "Pecho contra pecho, mantén la cadera baja, controla la cabeza y el brazo cercano y asienta el peso.",
      "key_points_es": [
        "Túmbate pecho contra pecho con las caderas bajas y el peso sobre el esternón de uke, no sobre las rodillas.",
        "Controla la cabeza con el hombro o la mano cercana para que uke no pueda girarse.",
        "Atrapa el brazo cercano contra tu costado y mantén el codo pegado a las costillas.",
        "Abre las rodillas y mantente sobre las puntas de los pies para que uke no pueda voltearte."
      ],
      "mistakes_es": [
        "Tumbarte con la cadera demasiado alta, con lo que uke hace puente y gira hacia ti.",
        "Dejar la cabeza libre, con lo que uke gira la cara y empieza la fuga.",
        "Cruzar demasiado el brazo cercano sobre el pecho, que abre el hueco bajo tu cuerpo."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "katame.yonkyo",
      "japanese": "Yonkyo",
      "translation": "Fourth teaching",
      "literal": "yon (four) + kyo (teaching)",
      "category": "katame",
      "grade": "1st dan",
      "belt": "Black",
      "cue": "Control the wrist with one hand and press the forearm into the radial nerve just above the wrist, applying gradually.",
      "key_points": [
        "Grip uke's wrist with one hand and take the forearm with the other, keeping both close.",
        "Find the radial nerve inside the forearm, a thumb's width above the wrist crease.",
        "Press with the ridge of your forearm, not the thumb tip, and keep the wrist controlled.",
        "Apply slowly and watch uke's free hand; release the moment they tap."
      ],
      "mistakes": [
        "Too much force too soon, which makes uke tense and rip the arm away.",
        "Pressing the wrong point, on the bone instead of the nerve line.",
        "Losing control of the arm, so uke bends the elbow and escapes."
      ],
      "source": {
        "title": "YONKYO",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=5boAEu9hlFk",
        "start": 7
      },
      "hero": 2,
      "order": 130,
      "frames": [
        {
          "src": "cards/katame.yonkyo/01.jpg",
          "phase": "Grip",
          "source_time": 7
        },
        {
          "src": "cards/katame.yonkyo/02.jpg",
          "phase": "Control",
          "source_time": 10
        },
        {
          "src": "cards/katame.yonkyo/03.jpg",
          "phase": "Lock",
          "source_time": 16
        },
        {
          "src": "cards/katame.yonkyo/04.jpg",
          "phase": "Pin",
          "source_time": 30
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan1",
      "translation_es": "Cuarta enseñanza",
      "literal_es": "yon (cuatro) + kyo (enseñanza)",
      "cue_es": "Controla la muñeca con una mano y presiona con el antebrazo sobre el nervio radial justo por encima de la muñeca, aplicando poco a poco.",
      "key_points_es": [
        "Agarra la muñeca de uke con una mano y toma el antebrazo con la otra, ambos cerca.",
        "Localiza el nervio radial en la cara interna del antebrazo, un pulgar por encima del pliegue.",
        "Presiona con el canto del antebrazo, no con la punta del pulgar, y controla la muñeca.",
        "Aplica despacio y vigila la mano libre de uke; suelta en el momento en que palmee."
      ],
      "mistakes_es": [
        "Demasiada fuerza demasiado pronto, que tensa a uke y le hace arrancar el brazo.",
        "Presionar el punto equivocado, sobre el hueso en vez de la línea del nervio.",
        "Perder el control del brazo, con lo que uke dobla el codo y escapa."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan1"
      ]
    },
    {
      "id": "nage.uchi-mata",
      "japanese": "Uchi Mata",
      "translation": "Inner-thigh throw",
      "literal": "uchi (inside) + mata (thigh)",
      "category": "nage",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Grip collar and sleeve, step in and turn your back, drive your inner thigh up between uke's legs while the collar hand pulls across. Uke turns over the thigh.",
      "key_points": [
        "Take the collar and the sleeve, pull uke onto the toes and turn your back into their chest.",
        "Keep your back close to uke and your knees bent; do not bend at the waist.",
        "Drive the inner thigh up between uke's legs as a fulcrum, not as a kick.",
        "Keep the collar hand pulling across and finish uke over the thigh under control."
      ],
      "mistakes": [
        "Turning away without off-balancing uke, so they step over your thigh.",
        "Keeping the thigh too low, which turns the throw into a leg lift.",
        "Dropping your head and losing posture as the thigh comes up."
      ],
      "source": {
        "title": "内股 / Uchi-mata",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=iUpSu5J-bgw",
        "start": 18
      },
      "hero": 2,
      "order": 134,
      "frames": [
        {
          "src": "cards/nage.uchi-mata/01.jpg",
          "phase": "Grip",
          "source_time": 18
        },
        {
          "src": "cards/nage.uchi-mata/02.jpg",
          "phase": "Entry",
          "source_time": 19
        },
        {
          "src": "cards/nage.uchi-mata/03.jpg",
          "phase": "Throw",
          "source_time": 20
        },
        {
          "src": "cards/nage.uchi-mata/04.jpg",
          "phase": "Control",
          "source_time": 22
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Proyección por la cara interna del muslo",
      "literal_es": "uchi (dentro) + mata (muslo)",
      "cue_es": "Agarra solapa y manga, entra girando la espalda y sube el muslo interior entre las piernas de uke mientras la mano de la solapa tira en diagonal. Uke gira sobre el muslo.",
      "key_points_es": [
        "Agarra solapa y manga, tira de uke sobre las puntas y gira la espalda hacia su pecho.",
        "Mantén la espalda cerca de uke y las rodillas flexionadas; no dobles la cintura.",
        "Sube el muslo interior entre las piernas de uke como punto de apoyo, no como patada.",
        "Sigue tirando de la solapa en diagonal y termina a uke sobre el muslo con control."
      ],
      "mistakes_es": [
        "Girar sin desequilibrar a uke, con lo que pasa por encima de tu muslo.",
        "Mantener el muslo demasiado bajo, que convierte la proyección en un levantamiento.",
        "Bajar la cabeza y perder la postura cuando sube el muslo."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "nage.hane-goshi",
      "japanese": "Hane Goshi",
      "translation": "Spring hip throw",
      "literal": "hane (spring) + goshi (hip)",
      "category": "nage",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Grip collar and sleeve, turn in and load uke on your hip, then snap the near leg up like a spring while the hands turn uke over.",
      "key_points": [
        "Load uke on your hip with the collar and sleeve before the leg moves at all.",
        "Snap the near leg up from the hip so the thigh springs against uke's inner thigh.",
        "Keep uke tight to your body and your support knee bent under the load.",
        "Turn the hands over and guide uke down to the mat instead of dropping them."
      ],
      "mistakes": [
        "Swinging the leg from the hip without loading uke first.",
        "Losing the collar grip as you turn, so uke can step back.",
        "Turning too far ahead of uke, so they stay behind your back."
      ],
      "source": {
        "title": "HANE GOSHI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=djgWk4NMa0c",
        "start": 5
      },
      "hero": 2,
      "order": 135,
      "frames": [
        {
          "src": "cards/nage.hane-goshi/01.jpg",
          "phase": "Grip",
          "source_time": 5
        },
        {
          "src": "cards/nage.hane-goshi/02.jpg",
          "phase": "Load",
          "source_time": 6
        },
        {
          "src": "cards/nage.hane-goshi/03.jpg",
          "phase": "Spring",
          "source_time": 7
        },
        {
          "src": "cards/nage.hane-goshi/04.jpg",
          "phase": "Throw",
          "source_time": 9
        },
        {
          "src": "cards/nage.hane-goshi/05.jpg",
          "phase": "Landing",
          "source_time": 10
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Proyección de cadera con resorte",
      "literal_es": "hane (resorte) + goshi (cadera)",
      "cue_es": "Agarra solapa y manga, gira y carga a uke en la cadera; después lanza la pierna cercana hacia arriba como un resorte mientras las manos giran a uke.",
      "key_points_es": [
        "Carga a uke en tu cadera con solapa y manga antes de que la pierna se mueva.",
        "Lanza la pierna cercana desde la cadera para que el muslo golpee como un resorte.",
        "Mantén a uke pegado al cuerpo y la rodilla de apoyo flexionada bajo la carga.",
        "Gira las manos al final y guía a uke hasta el tatami en vez de dejarlo caer."
      ],
      "mistakes_es": [
        "Balancear la pierna desde la cadera sin cargar antes a uke.",
        "Soltar el agarre de la solapa al girar, con lo que uke puede echarse atrás.",
        "Girar demasiado antes que uke, con lo que se queda detrás de tu espalda."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "nage.ura-nage",
      "japanese": "Ura Nage",
      "translation": "Rear throw",
      "literal": "ura (reverse / behind) + nage (throw)",
      "category": "nage",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "From a body lock or rear grip, drop your hips under uke and lift with the legs, throwing them backwards over your chest while keeping the grip.",
      "key_points": [
        "Take a body lock or a rear belt grip and pull uke tight against your chest.",
        "Drop your hips below uke's and bend your knees before the lift starts.",
        "Lift with the legs and drive your hips forward and up, arching uke over your chest.",
        "Turn uke to the side as they fall and keep the grip until they land safely."
      ],
      "mistakes": [
        "Lifting with a rounded back instead of dropping the hips and using the legs.",
        "Letting uke slip around your hips because the body lock is loose.",
        "Falling backwards onto uke instead of turning them to the side."
      ],
      "source": {
        "title": "裏投 / Ura-nage",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=Fgi9b8DJ5sQ",
        "start": 18
      },
      "hero": 2,
      "order": 136,
      "frames": [
        {
          "src": "cards/nage.ura-nage/01.jpg",
          "phase": "Grip",
          "source_time": 18
        },
        {
          "src": "cards/nage.ura-nage/02.jpg",
          "phase": "Lock",
          "source_time": 19
        },
        {
          "src": "cards/nage.ura-nage/03.jpg",
          "phase": "Load",
          "source_time": 20
        },
        {
          "src": "cards/nage.ura-nage/04.jpg",
          "phase": "Throw",
          "source_time": 22
        },
        {
          "src": "cards/nage.ura-nage/05.jpg",
          "phase": "Landing",
          "source_time": 23
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Proyección hacia atrás",
      "literal_es": "ura (revés / detrás) + nage (proyección)",
      "cue_es": "Desde un abrazo o agarre trasero, baja la cadera bajo uke y levanta con las piernas, proyectándolo hacia atrás sobre tu pecho sin soltar el agarre.",
      "key_points_es": [
        "Toma un abrazo o un agarre trasero del cinturón y pega a uke contra tu pecho.",
        "Baja la cadera por debajo de la de uke y flexiona las rodillas antes de levantar.",
        "Levanta con las piernas y lleva la cadera adelante y arriba, arqueando a uke sobre tu pecho.",
        "Gira a uke de lado cuando cae y mantén el agarre hasta que aterrice con seguridad."
      ],
      "mistakes_es": [
        "Levantar con la espalda redondeada en vez de bajar la cadera y usar las piernas.",
        "Dejar que uke resbale por tu cadera porque el abrazo está flojo.",
        "Caer hacia atrás sobre uke en vez de girarlo de lado."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "nage.yoko-guruma",
      "japanese": "Yoko Guruma",
      "translation": "Side wheel",
      "literal": "yoko (side) + guruma (wheel)",
      "category": "nage",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Grip and turn in, then drop onto your side and pull uke over your body in a wheel, keeping the sleeve and collar control.",
      "key_points": [
        "Break uke's balance forward and turn in with the collar and sleeve still tight.",
        "Drop onto your side, not flat on your back, with the near leg threading across.",
        "Pull uke over your body in a wheel, keeping them close to your chest.",
        "Finish facing uke with the grip still held and your hips free to move."
      ],
      "mistakes": [
        "Sitting down before the off-balance, so uke simply steps around you.",
        "Falling flat onto your back, which kills the wheel and lets uke land on you.",
        "Letting go at the top of the throw and losing the landing."
      ],
      "source": {
        "title": "Yoko Guruma - Kyushin Ryu Jujitsu",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=CZyAiVbA4QE",
        "start": 15
      },
      "hero": 2,
      "order": 137,
      "frames": [
        {
          "src": "cards/nage.yoko-guruma/01.jpg",
          "phase": "Grip",
          "source_time": 15
        },
        {
          "src": "cards/nage.yoko-guruma/02.jpg",
          "phase": "Entry",
          "source_time": 17
        },
        {
          "src": "cards/nage.yoko-guruma/03.jpg",
          "phase": "Throw",
          "source_time": 18
        },
        {
          "src": "cards/nage.yoko-guruma/04.jpg",
          "phase": "Landing",
          "source_time": 20
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Rueda lateral",
      "literal_es": "yoko (lado) + guruma (rueda)",
      "cue_es": "Agarra y gira, después déjate caer de lado y tira de uke sobre tu cuerpo en rueda, manteniendo el control de manga y solapa.",
      "key_points_es": [
        "Rompe el equilibrio de uke hacia delante y gira con solapa y manga bien ajustadas.",
        "Déjate caer de lado, no plano sobre la espalda, con la pierna cercana cruzando.",
        "Tira de uke sobre tu cuerpo en rueda, manteniéndolo pegado a tu pecho.",
        "Termina mirando a uke, con el agarre mantenido y la cadera libre para moverse."
      ],
      "mistakes_es": [
        "Sentarte antes de desequilibrar, con lo que uke rodea tu cuerpo.",
        "Caer plano sobre la espalda, que mata la rueda y deja que uke caiga sobre ti.",
        "Soltar en lo alto de la proyección y perder el control de la caída."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "nage.sumi-gaeshi",
      "japanese": "Sumi Gaeshi",
      "translation": "Corner reversal",
      "literal": "sumi (corner) + gaeshi (reversal)",
      "category": "nage",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Put your foot in uke's hip or inner thigh, sit back and pull uke over you, turning them into the corner.",
      "key_points": [
        "Place the sole of the foot in uke's hip or inner thigh, with the knee bent.",
        "Sit back and down under uke's centre instead of falling away from them.",
        "Pull the collar and sleeve together as you roll, turning uke into the corner.",
        "Keep the foot loaded and follow uke over, then come up into the pin."
      ],
      "mistakes": [
        "No foot placement, so there is nothing to lever uke over.",
        "Falling straight back and away, which pulls uke down on top of you.",
        "Releasing the grip early and letting uke land on their feet."
      ],
      "source": {
        "title": "隅返 / Sumi-gaeshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=5VhduA5xkbA",
        "start": 6
      },
      "hero": 2,
      "order": 138,
      "frames": [
        {
          "src": "cards/nage.sumi-gaeshi/01.jpg",
          "phase": "Grip",
          "source_time": 6
        },
        {
          "src": "cards/nage.sumi-gaeshi/02.jpg",
          "phase": "Foot placement",
          "source_time": 7
        },
        {
          "src": "cards/nage.sumi-gaeshi/03.jpg",
          "phase": "Throw",
          "source_time": 8
        },
        {
          "src": "cards/nage.sumi-gaeshi/04.jpg",
          "phase": "Landing",
          "source_time": 9
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Inversión de esquina",
      "literal_es": "sumi (esquina) + gaeshi (inversión)",
      "cue_es": "Coloca el pie en la cadera o el muslo interno de uke, siéntate atrás y tira de uke sobre ti, girándolo hacia la esquina.",
      "key_points_es": [
        "Coloca la planta del pie en la cadera o el muslo interno de uke, con la rodilla flexionada.",
        "Siéntate atrás y abajo, bajo el centro de uke, en vez de caer alejándote.",
        "Tira de solapa y manga a la vez mientras ruedas, girando a uke hacia la esquina.",
        "Mantén el pie cargado y acompaña a uke por encima; después sube al control."
      ],
      "mistakes_es": [
        "No colocar el pie, con lo que no hay palanca para girar a uke.",
        "Caer recto hacia atrás y lejos, que arrastra a uke encima de ti.",
        "Soltar el agarre pronto y dejar que uke aterrice de pie."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "nage.tani-otoshi",
      "japanese": "Tani Otoshi",
      "translation": "Valley drop",
      "literal": "tani (valley) + otoshi (drop)",
      "category": "nage",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Grip collar and sleeve, step behind uke's near leg, drop your hips low and pull uke backwards and across into the space behind them.",
      "key_points": [
        "Grip collar and sleeve and step behind uke's near leg with your near leg.",
        "Drop your hips low and sit down beside uke's leg, not across the knee.",
        "Pull uke backwards and across into the space behind them, not straight down.",
        "Keep your own base wide and your weight over your hips as uke falls."
      ],
      "mistakes": [
        "Blocking the knee with the leg instead of placing it behind as a barrier.",
        "Pulling straight down instead of across, so uke sits back on you.",
        "Falling on top of uke because your hips land on their leg."
      ],
      "source": {
        "title": "谷落 / Tani-otoshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=3b9Me3Fohpk",
        "start": 20
      },
      "hero": 2,
      "order": 139,
      "frames": [
        {
          "src": "cards/nage.tani-otoshi/01.jpg",
          "phase": "Grip",
          "source_time": 20
        },
        {
          "src": "cards/nage.tani-otoshi/02.jpg",
          "phase": "Step behind",
          "source_time": 28
        },
        {
          "src": "cards/nage.tani-otoshi/03.jpg",
          "phase": "Throw",
          "source_time": 34
        },
        {
          "src": "cards/nage.tani-otoshi/04.jpg",
          "phase": "Landing",
          "source_time": 36
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Caída del valle",
      "literal_es": "tani (valle) + otoshi (caída)",
      "cue_es": "Agarra solapa y manga, pasa la pierna por detrás de la pierna cercana de uke, baja la cadera y tira de uke hacia atrás y en diagonal al espacio libre.",
      "key_points_es": [
        "Agarra solapa y manga y pasa tu pierna cercana por detrás de la pierna de uke.",
        "Baja la cadera y siéntate al lado de la pierna de uke, no contra la rodilla.",
        "Tira de uke hacia atrás y en diagonal al espacio libre, no recto hacia abajo.",
        "Mantén tu base ancha y el peso sobre tus propias caderas mientras uke cae."
      ],
      "mistakes_es": [
        "Bloquear la rodilla con la pierna en vez de colocarla detrás como barrera.",
        "Tirar recto hacia abajo en vez de en diagonal, con lo que uke se sienta sobre ti.",
        "Caer encima de uke porque tu cadera aterriza sobre su pierna."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "nage.makikomi",
      "japanese": "Makikomi",
      "translation": "Wrapping throw",
      "literal": "makikomi (wrapping throw)",
      "category": "nage",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "A family of wrapping sacrifice throws. Grip the sleeve, turn in and wrap your arm around uke's body, then drop and roll them over the wrapped arm. Soto-makikomi is the reference shape.",
      "key_points": [
        "Grip the sleeve and turn in, then wrap your arm around uke's body before you drop.",
        "Keep uke tight against your side all the way down so the wrapped arm stays loaded.",
        "Drop onto your side, not on top of uke, and roll them over the wrapped arm.",
        "This card covers the family: soto, uchi and other makikomi share the same shape."
      ],
      "mistakes": [
        "Dropping without the wrap, which turns it into a plain sacrifice fall.",
        "Landing on uke's ribs with your whole weight instead of on your side.",
        "Letting the sleeve go as you turn, so uke can step clear."
      ],
      "source": {
        "title": "外巻込 / Soto-makikomi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=bWG9O1BVKtQ",
        "start": 6,
        "note": "Makikomi is a family of wrapping sacrifice throws. The reference shown is Soto-makikomi; RFEJYDA detail should be signed off by an instructor.",
        "status": "review"
      },
      "hero": 2,
      "order": 140,
      "frames": [
        {
          "src": "cards/nage.makikomi/01.jpg",
          "phase": "Grip",
          "source_time": 6
        },
        {
          "src": "cards/nage.makikomi/02.jpg",
          "phase": "Wrap",
          "source_time": 7
        },
        {
          "src": "cards/nage.makikomi/03.jpg",
          "phase": "Throw",
          "source_time": 7.5
        },
        {
          "src": "cards/nage.makikomi/04.jpg",
          "phase": "Landing",
          "source_time": 8
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Proyección envolvente",
      "literal_es": "makikomi (proyección envolvente)",
      "cue_es": "Una familia de proyecciones de sacrificio envolventes. Agarra la manga, gira y envuelve el cuerpo de uke con el brazo; después cae y gíralo sobre el brazo que envuelve. Soto-makikomi es la forma de referencia.",
      "key_points_es": [
        "Agarra la manga y gira, después envuelve el cuerpo de uke con el brazo antes de caer.",
        "Mantén a uke pegado a tu costado para que el brazo que envuelve siga cargado.",
        "Cae de lado, no sobre uke, y gíralo por encima del brazo que envuelve.",
        "Esta ficha cubre la familia: soto, uchi y otros makikomi comparten la misma forma."
      ],
      "mistakes_es": [
        "Caer sin envolver, con lo que se convierte en una caída de sacrificio simple.",
        "Aterrizar sobre las costillas de uke con todo el peso en vez de sobre tu costado.",
        "Soltar la manga al girar, con lo que uke puede salir."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "katame.gokyo",
      "japanese": "Gokyo",
      "translation": "Fifth teaching",
      "literal": "go (five) + kyo (teaching)",
      "category": "katame",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "The fifth wrist lock: grip uke's wrist, reverse the ikkyo roll, take the arm down and control the wrist with the thumb near the pulse point. It is an arm-stretch control, not the Gokyo throw sets.",
      "key_points": [
        "Resolve the homonym: this is the fifth wrist lock, not the Gokyo throw sets.",
        "Take uke's wrist with one hand and the forearm with the other, both close to you.",
        "Turn the wrist against the ikkyo line and press with the thumb near the pulse point.",
        "Apply slowly, keep the elbow controlled and release the moment uke taps."
      ],
      "mistakes": [
        "Forcing the wrist with the thumb instead of turning the whole forearm.",
        "Losing the forearm control, so uke bends the elbow and pulls free.",
        "Holding after the tap, which turns a control into an injury."
      ],
      "source": {
        "title": "How to Do Gokyo | Aikido Lessons",
        "channel": "Howcast",
        "url": "https://www.youtube.com/watch?v=b3MGSYIzUFw",
        "start": 44.5,
        "note": "Gokyo is the fifth wrist lock, an Aikido-shaped technique with no Kodokan equivalent. The clip shows the shape; RFEJYDA execution needs an instructor's sign-off.",
        "status": "review"
      },
      "hero": 3,
      "order": 141,
      "frames": [
        {
          "src": "cards/katame.gokyo/01.jpg",
          "phase": "Grip",
          "source_time": 44.5
        },
        {
          "src": "cards/katame.gokyo/02.jpg",
          "phase": "Control",
          "source_time": 47.5
        },
        {
          "src": "cards/katame.gokyo/03.jpg",
          "phase": "Lock",
          "source_time": 51.5
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Quinta enseñanza",
      "literal_es": "go (cinco) + kyo (enseñanza)",
      "cue_es": "La quinta luxación de muñeca: agarra la muñeca de uke, invierte el giro de ikkyo, baja el brazo y controla la muñeca con el pulgar cerca del pulso. Es un control de estiramiento del brazo, no los conjuntos de proyecciones Gokyo.",
      "key_points_es": [
        "Resuelve el homónimo: es la quinta luxación de muñeca, no los conjuntos de proyecciones Gokyo.",
        "Toma la muñeca de uke con una mano y el antebrazo con la otra, ambos cerca de ti.",
        "Gira la muñeca contra la línea de ikkyo y presiona con el pulgar cerca del pulso.",
        "Aplica despacio, controla el codo y suelta en el momento en que uke palmee."
      ],
      "mistakes_es": [
        "Forzar la muñeca con el pulgar en vez de girar todo el antebrazo.",
        "Perder el control del antebrazo, con lo que uke dobla el codo y se libera.",
        "Mantener después de la palmada, que convierte un control en una lesión."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "shime.tsukomi-jime",
      "japanese": "Tsukkomi Jime",
      "translation": "Thrust choke",
      "literal": "tsukkomi (thrust) + jime (choke)",
      "category": "shime",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "From the front or side, thrust the collar hand into uke's neck and close the other hand behind, then bring the elbows down and your weight forward.",
      "key_points": [
        "Thrust four fingers into the near collar with the knuckles in and the palm on the neck.",
        "Bring the other hand behind the neck or collar and close both elbows to your chest.",
        "Drive your weight forward through the chest and control uke's hips with your legs.",
        "Work the sides of the neck, never the windpipe, and release the instant uke taps."
      ],
      "mistakes": [
        "Squeezing the throat instead of the sides, which crushes the windpipe.",
        "Elbows flaring out, which spends the pressure on your own shoulders.",
        "No control of uke's hips, so they turn into you and relieve the choke."
      ],
      "source": {
        "title": "突込絞 / Tsukkomi-jime",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=dKKpnD3eLcY",
        "start": 10
      },
      "hero": 2,
      "order": 143,
      "frames": [
        {
          "src": "cards/shime.tsukomi-jime/01.jpg",
          "phase": "Grip",
          "source_time": 10
        },
        {
          "src": "cards/shime.tsukomi-jime/02.jpg",
          "phase": "Set",
          "source_time": 23
        },
        {
          "src": "cards/shime.tsukomi-jime/03.jpg",
          "phase": "Choke",
          "source_time": 38
        },
        {
          "src": "cards/shime.tsukomi-jime/04.jpg",
          "phase": "Release",
          "source_time": 54
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Estrangulación de empuje",
      "literal_es": "tsukkomi (empuje) + jime (estrangulación)",
      "cue_es": "Desde delante o de lado, mete la mano del cuello en el cuello de uke y cierra la otra mano por detrás; después baja los codos y lleva el peso adelante.",
      "key_points_es": [
        "Mete cuatro dedos en la solapa cercana con los nudillos dentro y la palma en el cuello.",
        "Lleva la otra mano detrás del cuello o a la solapa y cierra los dos codos al pecho.",
        "Empuja el peso adelante a través del pecho y controla la cadera de uke con las piernas.",
        "Trabaja los lados del cuello, nunca la tráquea, y suelta en el instante en que palmee."
      ],
      "mistakes_es": [
        "Apretar la garganta en vez de los lados, que aplasta la tráquea.",
        "Abrir los codos, con lo que la presión se gasta en tus propios hombros.",
        "Sin control de la cadera de uke, que gira hacia ti y alivia la estrangulación."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "shime",
      "examinedAt": [
        "dan2"
      ],
      "aliases": [
        "Tsukkomi Jime"
      ]
    },
    {
      "id": "katame.ashi-kansetsu-gatame",
      "japanese": "Ashi Kansetsu Gatame",
      "translation": "Leg-joint control",
      "literal": "ashi (leg) + kansetsu (joint) + gatame (control)",
      "category": "katame",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "A family of leg-joint controls: trap the leg, isolate the knee or ankle against your body, and apply pressure slowly. The reference clip shows a straight foot lock; the syllabus treats the whole family.",
      "key_points": [
        "Trap the leg first: pin the ankle or knee against your body before any pressure.",
        "Isolate one joint, knee or ankle, and keep it tight to your ribs or hip.",
        "Extend or twist slowly with your whole body, never with a jerk of the arms.",
        "Release completely the moment uke taps; this family locks knees and ankles."
      ],
      "mistakes": [
        "Jerking the ankle instead of loading it gradually.",
        "No control of the knee, so the lock lands on the ankle alone.",
        "Holding after the tap, which is how knees and ankles get damaged."
      ],
      "source": {
        "title": "Old-School Jujutsu Foot Lock || Ashi Hishigi",
        "channel": "Jukido Academy",
        "url": "https://www.youtube.com/watch?v=kRhT6xHuKgU",
        "start": 21,
        "note": "Ashi Kansetsu Gatame is a family of leg-joint controls. The clip shows an old-school jujutsu foot lock; the federation's examples need an instructor's sign-off.",
        "status": "review"
      },
      "hero": 3,
      "order": 142,
      "frames": [
        {
          "src": "cards/katame.ashi-kansetsu-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 21
        },
        {
          "src": "cards/katame.ashi-kansetsu-gatame/02.jpg",
          "phase": "Control",
          "source_time": 34
        },
        {
          "src": "cards/katame.ashi-kansetsu-gatame/03.jpg",
          "phase": "Lock",
          "source_time": 51
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Control de la articulación de la pierna",
      "literal_es": "ashi (pierna) + kansetsu (articulación) + gatame (control)",
      "cue_es": "Una familia de controles de la articulación de la pierna: atrapa la pierna, aísla la rodilla o el tobillo contra tu cuerpo y aplica presión despacio. El vídeo muestra una luxación recta de tobillo; el programa trata toda la familia.",
      "key_points_es": [
        "Atrapa la pierna primero: fija el tobillo o la rodilla contra tu cuerpo antes de presionar.",
        "Aísla una articulación, rodilla o tobillo, y mantenla pegada a tus costillas o cadera.",
        "Estira o gira despacio con todo el cuerpo, nunca con un tirón de brazos.",
        "Suelta del todo en el momento en que uke palmee; esta familia luxa rodillas y tobillos."
      ],
      "mistakes_es": [
        "Dar tirones al tobillo en vez de cargarlo poco a poco.",
        "Sin control de la rodilla, con lo que la luxación cae solo en el tobillo.",
        "Mantener después de la palmada, que es como se dañan rodillas y tobillos."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan2"
      ]
    },
    {
      "id": "kata.ude-ate-jitsu-no-kata",
      "japanese": "Ude Ate Jitsu no Kata",
      "translation": "Form of the arm strikes",
      "literal": "ude (arm) + ate (strike) + jitsu (art) + no (of) + kata (form)",
      "category": "kata",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "form",
      "cue": "Eight defences against arm strikes. Uke attacks with a hand strike; tori evades and throws. The tribunal asks for this form or Ashi Ate Jitsu no Kata.",
      "key_points": [
        "Eight steps, each one attack and one throw, at the same rhythm from first to last.",
        "Tori evades the strike first and only then enters for the throw; do not skip the evasion.",
        "Return with uke to guard between steps and reset the distance before the next attack.",
        "Practise under a qualified instructor; the throws are the atlas names linked on each step."
      ],
      "mistakes": [
        "Rushing the attack and losing the distance before tori has evaded.",
        "Throwing without off-balancing, so uke lands on their feet.",
        "Forgetting to reset the guard between steps and starting the next attack early."
      ],
      "source": {
        "title": "Ude Ate Jitsu No Kata",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=Zqx7NWmiQ1A",
        "start": 20
      },
      "hero": 4,
      "order": 144,
      "frames": [
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/01.jpg",
          "phase": "1 · Migi Oi Tsuki → Migi O Soto Otoshi",
          "phase_es": "1 · Migi Oi Tsuki → Migi O Soto Otoshi",
          "source_time": 20.6,
          "step": 1
        },
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/02.jpg",
          "phase": "2 · Migi Gyaku Tsuki → Migi O Uchi Gari",
          "phase_es": "2 · Migi Gyaku Tsuki → Migi O Uchi Gari",
          "source_time": 31.4,
          "step": 2
        },
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/03.jpg",
          "phase": "3 · Migi Mawashi Tsuki → Migi Tai Otoshi",
          "phase_es": "3 · Migi Mawashi Tsuki → Migi Tai Otoshi",
          "source_time": 43.0,
          "step": 3
        },
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/04.jpg",
          "phase": "4 · Hidari Mawashi Tsuki → Migi Harai Goshi",
          "phase_es": "4 · Hidari Mawashi Tsuki → Migi Harai Goshi",
          "source_time": 56.2,
          "step": 4
        },
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/05.jpg",
          "phase": "5 · Migi Tettsui Uchi → Migi Ushiro Kiri Otoshi",
          "phase_es": "5 · Migi Tettsui Uchi → Migi Ushiro Kiri Otoshi",
          "source_time": 67.6,
          "step": 5
        },
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/06.jpg",
          "phase": "6 · Migi Shuto Uchi → Migi Ippon Seoi Nage",
          "phase_es": "6 · Migi Shuto Uchi → Migi Ippon Seoi Nage",
          "source_time": 81.4,
          "step": 6
        },
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/07.jpg",
          "phase": "7 · Migi Uraken → Hidari Ko Soto Gari",
          "phase_es": "7 · Migi Uraken → Hidari Ko Soto Gari",
          "source_time": 95.55,
          "step": 7
        },
        {
          "src": "cards/kata.ude-ate-jitsu-no-kata/08.jpg",
          "phase": "8 · Migi Age Tsuki → Migi Koshi Guruma",
          "phase_es": "8 · Migi Age Tsuki → Migi Koshi Guruma",
          "source_time": 108.0,
          "step": 8
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Kata de los golpes de brazo",
      "literal_es": "ude (brazo) + ate (golpe) + jitsu (arte) + no (de) + kata (forma)",
      "cue_es": "Ocho defensas contra golpes de brazo. Uke ataca con un golpe de mano; tori esquiva y proyecta. El tribunal pide esta kata o Ashi Ate Jitsu no Kata.",
      "key_points_es": [
        "Ocho pasos, con un ataque y una proyección en cada uno, al mismo ritmo de principio a fin.",
        "Tori esquiva el golpe primero y solo después entra a proyectar; no te saltes la esquiva.",
        "Vuelve con uke a la guardia entre pasos y reajusta la distancia antes del siguiente ataque.",
        "Practica con un instructor cualificado; las proyecciones son los nombres del atlas enlazados."
      ],
      "mistakes_es": [
        "Correr el ataque y perder la distancia antes de que tori haya esquivado.",
        "Proyectar sin desequilibrar, con lo que uke aterriza de pie.",
        "Olvidar volver a la guardia entre pasos y empezar antes el siguiente ataque."
      ],
      "frames_ok": "review",
      "syllabusGroup": "kata",
      "examinedAt": [
        "dan2"
      ],
      "sequence": [
        {
          "n": 1,
          "attack": "Migi Oi Tsuki",
          "attack_es": "Migi Oi Tsuki",
          "defence": "Migi O Soto Otoshi",
          "defence_es": "Migi O Soto Otoshi",
          "techId": "nage.o-soto-otoshi"
        },
        {
          "n": 2,
          "attack": "Migi Gyaku Tsuki",
          "attack_es": "Migi Gyaku Tsuki",
          "defence": "Migi O Uchi Gari",
          "defence_es": "Migi O Uchi Gari",
          "techId": "nage.o-uchi-gari"
        },
        {
          "n": 3,
          "attack": "Migi Mawashi Tsuki (advancing)",
          "attack_es": "Migi Mawashi Tsuki (avanzando)",
          "defence": "Migi Tai Otoshi",
          "defence_es": "Migi Tai Otoshi",
          "techId": "nage.tai-otoshi"
        },
        {
          "n": 4,
          "attack": "Hidari Mawashi Tsuki (tsugi ashi)",
          "attack_es": "Hidari Mawashi Tsuki (tsugi ashi)",
          "defence": "Migi Harai Goshi",
          "defence_es": "Migi Harai Goshi",
          "techId": "nage.harai-goshi"
        },
        {
          "n": 5,
          "attack": "Migi Tettsui Uchi (advancing)",
          "attack_es": "Migi Tettsui Uchi (avanzando)",
          "defence": "Migi Ushiro Kiri Otoshi",
          "defence_es": "Migi Ushiro Kiri Otoshi",
          "techId": "nage.ushiro-kiri-otoshi"
        },
        {
          "n": 6,
          "attack": "Migi Shuto Uchi (advancing)",
          "attack_es": "Migi Shuto Uchi (avanzando)",
          "defence": "Migi Ippon Seoi Nage",
          "defence_es": "Migi Ippon Seoi Nage",
          "note": "Ippon Seoi Nage is a variant of the atlas Seoi Nage.",
          "note_es": "Ippon Seoi Nage es una variante del Seoi Nage del atlas.",
          "relatedTechId": "nage.seoi-nage"
        },
        {
          "n": 7,
          "attack": "Migi Uraken (advancing)",
          "attack_es": "Migi Uraken (avanzando)",
          "defence": "Hidari Ko Soto Gari",
          "defence_es": "Hidari Ko Soto Gari",
          "techId": "nage.ko-soto-gari"
        },
        {
          "n": 8,
          "attack": "Migi Age Tsuki (tsugi ashi)",
          "attack_es": "Migi Age Tsuki (tsugi ashi)",
          "defence": "Migi Koshi Guruma",
          "defence_es": "Migi Koshi Guruma",
          "techId": "nage.koshi-guruma"
        }
      ],
      "examChoiceGroup": "dan2-kata",
      "parts": []
    },
    {
      "id": "kata.ashi-ate-jitsu-no-kata",
      "japanese": "Ashi Ate Jitsu no Kata",
      "translation": "Form of the leg strikes",
      "literal": "ashi (leg) + ate (strike) + jitsu (art) + no (of) + kata (form)",
      "category": "kata",
      "grade": "2nd dan",
      "belt": "Black",
      "kind": "form",
      "cue": "Eight defences against leg strikes. Uke kicks; tori absorbs or evades and throws. The tribunal asks for this form or Ude Ate Jitsu no Kata.",
      "key_points": [
        "Eight steps, one kick and one throw each, at the same pace from start to finish.",
        "Absorb or evade the kick before you enter; catching it late puts you in the line.",
        "Enter after the kick is spent and use the listed throw, which may be an atlas variant.",
        "Practise under a qualified instructor and reset the distance after every step."
      ],
      "mistakes": [
        "Catching the kick too late, when the leg is already accelerating.",
        "Entering without the off-balance, so the throw has no kuzushi.",
        "Dropping the guard after the throw and before the next attack."
      ],
      "source": {
        "title": "Ashi Ate Jitsu No Kata",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=Sm_Kr7bWpkI",
        "start": 20
      },
      "hero": 4,
      "order": 145,
      "frames": [
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/01.jpg",
          "phase": "1 · Migi Oi Geri → Ushiro Morote Gari",
          "phase_es": "1 · Migi Oi Geri → Ushiro Morote Gari",
          "source_time": 20.7,
          "step": 1
        },
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/02.jpg",
          "phase": "2 · Hidari Mae Geri → Ko Soto Gake",
          "phase_es": "2 · Hidari Mae Geri → Ko Soto Gake",
          "source_time": 34.8,
          "step": 2
        },
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/03.jpg",
          "phase": "3 · Migi Mawashi Geri → Migi O Uchi Gari",
          "phase_es": "3 · Migi Mawashi Geri → Migi O Uchi Gari",
          "source_time": 45.9,
          "step": 3
        },
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/04.jpg",
          "phase": "4 · Hidari Mae Mawashi Geri → Migi Uchi Mata",
          "phase_es": "4 · Hidari Mae Mawashi Geri → Migi Uchi Mata",
          "source_time": 60.2,
          "step": 4
        },
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/05.jpg",
          "phase": "5 · Migi Yoko Geri → Ushiro Kiri Otoshi",
          "phase_es": "5 · Migi Yoko Geri → Ushiro Kiri Otoshi",
          "source_time": 72.7,
          "step": 5
        },
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/06.jpg",
          "phase": "6 · Hidari Mae Yoko Geri → Hidari Ko Soto Gari",
          "phase_es": "6 · Hidari Mae Yoko Geri → Hidari Ko Soto Gari",
          "source_time": 87.2,
          "step": 6
        },
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/07.jpg",
          "phase": "7 · Migi Mae Ura Mawashi Geri → Migi Ushiro Goshi",
          "phase_es": "7 · Migi Mae Ura Mawashi Geri → Migi Ushiro Goshi",
          "source_time": 102.4,
          "step": 7
        },
        {
          "src": "cards/kata.ashi-ate-jitsu-no-kata/08.jpg",
          "phase": "8 · Migi Ushiro Geri → Ushiro Hidari O Uchi Gari",
          "phase_es": "8 · Migi Ushiro Geri → Ushiro Hidari O Uchi Gari",
          "source_time": 115.6,
          "step": 8
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan2",
      "translation_es": "Kata de los golpes de pierna",
      "literal_es": "ashi (pierna) + ate (golpe) + jitsu (arte) + no (de) + kata (forma)",
      "cue_es": "Ocho defensas contra golpes de pierna. Uke patea; tori absorbe o esquiva y proyecta. El tribunal pide esta kata o Ude Ate Jitsu no Kata.",
      "key_points_es": [
        "Ocho pasos, una patada y una proyección en cada uno, al mismo ritmo de principio a fin.",
        "Absorbe o esquiva la patada antes de entrar; atraparla tarde te deja en la línea.",
        "Entra cuando la patada ya se ha gastado y usa la proyección indicada, quizá una variante.",
        "Practica con un instructor cualificado y reajusta la distancia después de cada paso."
      ],
      "mistakes_es": [
        "Atrapar la patada demasiado tarde, cuando la pierna ya acelera.",
        "Entrar sin desequilibrar, con lo que la proyección no tiene kuzushi.",
        "Bajar la guardia después de la proyección y antes del siguiente ataque."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "kata",
      "examinedAt": [
        "dan2"
      ],
      "sequence": [
        {
          "n": 1,
          "attack": "Migi Oi Geri",
          "attack_es": "Migi Oi Geri",
          "defence": "Ushiro Morote Gari",
          "defence_es": "Ushiro Morote Gari",
          "note": "Morote Gari variant.",
          "note_es": "Variante de Morote Gari.",
          "relatedTechId": "nage.morote-gari"
        },
        {
          "n": 2,
          "attack": "Hidari Mae Geri",
          "attack_es": "Hidari Mae Geri",
          "defence": "Ko Soto Gake (from outside)",
          "defence_es": "Ko Soto Gake (por fuera)",
          "techId": "nage.ko-soto-gake"
        },
        {
          "n": 3,
          "attack": "Migi Mawashi Geri",
          "attack_es": "Migi Mawashi Geri",
          "defence": "Migi O Uchi Gari",
          "defence_es": "Migi O Uchi Gari",
          "techId": "nage.o-uchi-gari"
        },
        {
          "n": 4,
          "attack": "Hidari Mae Mawashi Geri",
          "attack_es": "Hidari Mae Mawashi Geri",
          "defence": "Migi Uchi Mata",
          "defence_es": "Migi Uchi Mata",
          "techId": "nage.uchi-mata"
        },
        {
          "n": 5,
          "attack": "Migi Yoko Geri",
          "attack_es": "Migi Yoko Geri",
          "defence": "Ushiro Kiri Otoshi",
          "defence_es": "Ushiro Kiri Otoshi",
          "techId": "nage.ushiro-kiri-otoshi"
        },
        {
          "n": 6,
          "attack": "Hidari Mae Yoko Geri",
          "attack_es": "Hidari Mae Yoko Geri",
          "defence": "Hidari Ko Soto Gari",
          "defence_es": "Hidari Ko Soto Gari",
          "techId": "nage.ko-soto-gari"
        },
        {
          "n": 7,
          "attack": "Migi Mae Ura Mawashi Geri",
          "attack_es": "Migi Mae Ura Mawashi Geri",
          "defence": "Migi Ushiro Goshi",
          "defence_es": "Migi Ushiro Goshi",
          "techId": "nage.ushiro-goshi"
        },
        {
          "n": 8,
          "attack": "Migi Ushiro Geri",
          "attack_es": "Migi Ushiro Geri",
          "defence": "Ushiro Hidari O Uchi Gari",
          "defence_es": "Ushiro Hidari O Uchi Gari",
          "note": "O Uchi Gari from behind.",
          "note_es": "O Uchi Gari desde detrás.",
          "relatedTechId": "nage.o-uchi-gari"
        }
      ],
      "examChoiceGroup": "dan2-kata",
      "parts": []
    },
    {
      "id": "atemi.morote-tsuki",
      "japanese": "Morote Tsuki",
      "translation": "Two-hand thrust",
      "literal": "morote (both hands) + tsuki (thrust)",
      "category": "atemi",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Step in and thrust both hands into uke's centre line, driving from the legs and hips and keeping the guard up.",
      "key_points": [
        "Step in and drive both hands into uke's centre line at the same moment.",
        "Turn the hips and push from the back leg so the hands travel with the body.",
        "Keep the chin down, the elbows soft and the guard up around the shoulders.",
        "Recover both hands to the guard on the same line before the next action."
      ],
      "mistakes": [
        "Leaning forward and losing balance as the hands go out.",
        "Separating the hands in time, so the strike arrives as two pushes.",
        "Dropping the guard and leaving the head open after the thrust."
      ],
      "source": {
        "title": "MOROTE TSUKI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=gQ18Ig-gjjY",
        "start": 7
      },
      "hero": 2,
      "order": 146,
      "frames": [
        {
          "src": "cards/atemi.morote-tsuki/01.jpg",
          "phase": "Guard",
          "source_time": 7
        },
        {
          "src": "cards/atemi.morote-tsuki/02.jpg",
          "phase": "Action",
          "source_time": 15
        },
        {
          "src": "cards/atemi.morote-tsuki/03.jpg",
          "phase": "Return",
          "source_time": 23
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Golpe con las dos manos",
      "literal_es": "morote (ambas manos) + tsuki (golpe)",
      "cue_es": "Entra y empuja con las dos manos a la línea central de uke, impulsando con piernas y cadera y manteniendo la guardia.",
      "key_points_es": [
        "Entra y lleva las dos manos a la línea central de uke en el mismo momento.",
        "Gira la cadera y empuja desde la pierna trasera para que las manos viajen con el cuerpo.",
        "Mantén la barbilla baja, los codos flexibles y la guardia arriba con los hombros.",
        "Recupera las dos manos a la guardia por la misma línea antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Echarte adelante y perder el equilibrio cuando salen las manos.",
        "Separar las manos en el tiempo, con lo que el golpe llega como dos empujes.",
        "Bajar la guardia y dejar la cabeza abierta tras el golpe."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan3"
      ],
      "aliases": [
        "Morote-Tsuk"
      ]
    },
    {
      "id": "atemi.mae-tobi-geri",
      "japanese": "Mae Tobi Geri",
      "translation": "Jumping front kick",
      "literal": "mae (front) + tobi (jump) + geri (kick)",
      "category": "atemi",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Step and jump, drive the front kick with the ball of the foot while airborne, then land in guard with the hands up.",
      "key_points": [
        "Take a short step and jump from the back leg, driving the knee up first.",
        "Snap the kick with the ball of the foot while airborne, toes pulled back.",
        "Keep both hands in guard and your chin down throughout the jump and the landing.",
        "Land on the balls of both feet with the knees bent and stay ready to move."
      ],
      "mistakes": [
        "Jumping too high and losing sight of the target.",
        "Kicking with the toes instead of the ball of the foot.",
        "Landing flat-footed and off balance, with the guard down."
      ],
      "source": {
        "title": "7. Curso técnico de Jiu-Jitsu, 2016: Atemis",
        "channel": "Juan Mayoral Jiu-Jitsu",
        "url": "https://www.youtube.com/watch?v=iQbF06gYrDs",
        "start": 13
      },
      "hero": 2,
      "order": 147,
      "frames": [
        {
          "src": "cards/atemi.mae-tobi-geri/01.jpg",
          "phase": "Guard",
          "source_time": 13
        },
        {
          "src": "cards/atemi.mae-tobi-geri/02.jpg",
          "phase": "Jump",
          "source_time": 24
        },
        {
          "src": "cards/atemi.mae-tobi-geri/03.jpg",
          "phase": "Kick",
          "source_time": 31
        },
        {
          "src": "cards/atemi.mae-tobi-geri/04.jpg",
          "phase": "Landing",
          "source_time": 40
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Patada frontal saltando",
      "literal_es": "mae (delante) + tobi (salto) + geri (patada)",
      "cue_es": "Da un paso y salta, lanza la patada frontal con la base de los dedos en el aire y aterriza en guardia con las manos arriba.",
      "key_points_es": [
        "Da un paso corto y salta desde la pierna trasera, subiendo primero la rodilla.",
        "Lanza la patada con la base de los dedos en el aire, con los dedos recogidos.",
        "Mantén las dos manos en guardia y la barbilla baja durante todo el salto.",
        "Aterriza sobre la base de los dos pies con las rodillas flexionadas, listo para moverte."
      ],
      "mistakes_es": [
        "Saltar demasiado alto y perder de vista el objetivo.",
        "Patear con los dedos en vez de con la base del pie.",
        "Aterrizar con el pie plano y desequilibrado, con la guardia baja."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "atemi.ushiro-ura-mawashi-geri",
      "japanese": "Ushiro Ura Mawashi Geri",
      "translation": "Spinning back hook kick",
      "literal": "ushiro (behind) + ura (reverse) + mawashi (round) + geri (kick)",
      "category": "atemi",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Turn your back, look over the shoulder to find the target, then whip the heel in a hooking arc and recover facing uke.",
      "key_points": [
        "Turn your back and look over the shoulder to fix the target before the leg travels.",
        "Chamber the knee, then whip the heel in a hooking arc past the target and back across it.",
        "Keep the support knee soft and both hands up while you spin to find the target.",
        "Recover facing uke with the kicking foot under your body and the hands high."
      ],
      "mistakes": [
        "Kicking blind, with the head turned away from the target.",
        "Straightening the support leg, which throws your weight off the arc.",
        "Spinning past the target and finishing with your back to uke."
      ],
      "source": {
        "title": "Ura Mawashi Geri • Basic Dexterity / Flow Drill",
        "channel": "Jukido Academy",
        "url": "https://www.youtube.com/watch?v=w8J8FQTGocw",
        "start": 133.5,
        "note": "Jukido Jujitsu spinning hook kick. The frames come from the flow drill at 2:13, where the actual kick is visible; the spin and the exact ushiro/ura angle still need an instructor's review.",
        "status": "review"
      },
      "hero": 3,
      "order": 148,
      "frames": [
        {
          "src": "cards/atemi.ushiro-ura-mawashi-geri/01.jpg",
          "phase": "Guard",
          "source_time": 133.5
        },
        {
          "src": "cards/atemi.ushiro-ura-mawashi-geri/02.jpg",
          "phase": "Turn",
          "source_time": 135
        },
        {
          "src": "cards/atemi.ushiro-ura-mawashi-geri/03.jpg",
          "phase": "Kick",
          "source_time": 137.5
        },
        {
          "src": "cards/atemi.ushiro-ura-mawashi-geri/04.jpg",
          "phase": "Return",
          "source_time": 141
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Patada giratoria inversa",
      "literal_es": "ushiro (detrás) + ura (revés) + mawashi (giro) + geri (patada)",
      "cue_es": "Gira la espalda, mira por encima del hombro para encontrar el objetivo, lanza el talón en un arco de gancho y recupérate mirando a uke.",
      "key_points_es": [
        "Gira la espalda y mira por encima del hombro para fijar el objetivo antes de mover la pierna.",
        "Recoge la rodilla y lanza el talón en un arco de gancho que pasa el objetivo y vuelve sobre él.",
        "Mantén la rodilla de apoyo flexible y la guardia arriba mientras giras.",
        "Recupérate mirando a uke, con el pie bajo el cuerpo y las manos altas."
      ],
      "mistakes_es": [
        "Patear a ciegas, con la cabeza girada lejos del objetivo.",
        "Estirar la pierna de apoyo, que lanza tu peso fuera del arco.",
        "Girar más allá del objetivo y acabar de espaldas a uke."
      ],
      "frames_ok": "review",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "uke.tetsui-uke",
      "japanese": "Tetsui Uke",
      "translation": "Hammer-fist block",
      "literal": "tetsui (hammer fist) + uke (block)",
      "category": "uke",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Receive the attack with the bottom of the fist, forearm vertical, and turn the wrist just enough to deflect it away from the centre line.",
      "key_points": [
        "Meet the attack with the bottom of the fist, forearm vertical and elbow close to the ribs.",
        "Turn the wrist just enough to deflect the line past your centre, not to stop it dead.",
        "Keep the other hand in guard and your weight centred over both feet.",
        "Return the fist to the guard along the same line once the attack is past."
      ],
      "mistakes": [
        "Blocking with the knuckles instead of the bottom of the fist.",
        "Elbow wide and disconnected, which leaves the block without a frame.",
        "Leaning into the block and losing the base behind it."
      ],
      "source": {
        "title": "Gokyo de Jiu-Jitsu CINTURON NEGRO - 3º DAN, 2001",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=w-UjveiBuzM",
        "start": 209
      },
      "hero": 2,
      "order": 149,
      "frames": [
        {
          "src": "cards/uke.tetsui-uke/01.jpg",
          "phase": "Attack",
          "source_time": 209
        },
        {
          "src": "cards/uke.tetsui-uke/02.jpg",
          "phase": "Block",
          "source_time": 215
        },
        {
          "src": "cards/uke.tetsui-uke/03.jpg",
          "phase": "Return",
          "source_time": 221
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Bloqueo con puño martillo",
      "literal_es": "tetsui (puño martillo) + uke (bloqueo)",
      "cue_es": "Recibe el ataque con la base del puño, antebrazo vertical, y gira la muñeca lo justo para desviarlo de la línea central.",
      "key_points_es": [
        "Recibe el ataque con la base del puño, el antebrazo vertical y el codo cerca de las costillas.",
        "Gira la muñeca lo justo para desviar la línea fuera de tu centro, no para pararla en seco.",
        "Mantén la otra mano en guardia y el peso centrado sobre los dos pies.",
        "Vuelve con el puño a la guardia por la misma línea cuando el ataque ha pasado."
      ],
      "mistakes_es": [
        "Bloquear con los nudillos en vez de con la base del puño.",
        "Codo abierto y desconectado, que deja el bloqueo sin estructura.",
        "Echarte sobre el bloqueo y perder la base que lo sostiene."
      ],
      "frames_ok": "review",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan3"
      ],
      "aliases": [
        "Tettsui Uke"
      ]
    },
    {
      "id": "uke.otoshi-uke",
      "japanese": "Otoshi Uke",
      "translation": "Dropping block",
      "literal": "otoshi (drop) + uke (block)",
      "category": "uke",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Drop the forearm and fist downwards across the attack, letting your body sink so the block lands with weight, not with the arm alone.",
      "key_points": [
        "Drop the forearm and fist diagonally across the attack, leading with the forearm edge.",
        "Sink your body with the arm so the block lands with weight, not with the arm alone.",
        "Keep the other hand in guard and your chin tucked behind the blocking arm.",
        "Return to guard along the same line and reset your stance behind the block."
      ],
      "mistakes": [
        "Blocking with a straight arm, which has no structure behind it.",
        "Dropping the other hand and opening the guard as you sink.",
        "Bending at the waist instead of sinking with the knees."
      ],
      "source": {
        "title": "Karate Moves | OTOSHI UKE - DROPPING BLOCK",
        "channel": "NATIONAL KARATE KOBUDO FEDERATION",
        "url": "https://www.youtube.com/watch?v=ubNQHd7cadQ",
        "start": 7.6
      },
      "hero": 2,
      "order": 150,
      "frames": [
        {
          "src": "cards/uke.otoshi-uke/01.jpg",
          "phase": "Raise",
          "source_time": 7.6
        },
        {
          "src": "cards/uke.otoshi-uke/02.jpg",
          "phase": "Drop",
          "source_time": 9.4
        },
        {
          "src": "cards/uke.otoshi-uke/03.jpg",
          "phase": "Recover",
          "source_time": 11.5
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Bloqueo descendente",
      "literal_es": "otoshi (caída) + uke (bloqueo)",
      "cue_es": "Baja el antebrazo y el puño en diagonal sobre el ataque, hundiendo el cuerpo para que el bloqueo llegue con peso, no solo con el brazo.",
      "key_points_es": [
        "Baja el antebrazo y el puño en diagonal sobre el ataque, guiando con el canto del antebrazo.",
        "Hunde el cuerpo con el brazo para que el bloqueo llegue con peso, no solo con el brazo.",
        "Mantén la otra mano en guardia y la barbilla recogida tras el brazo que bloquea.",
        "Vuelve a la guardia por la misma línea y reajusta la postura detrás del bloqueo."
      ],
      "mistakes_es": [
        "Bloquear con el brazo recto, que no tiene estructura detrás.",
        "Bajar la otra mano y abrir la guardia al hundirte.",
        "Doblar la cintura en vez de hundirte con las rodillas."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "nage.seoi-otoshi",
      "japanese": "Seoi Otoshi",
      "translation": "Shoulder drop",
      "literal": "seoi (shoulder) + otoshi (drop)",
      "category": "nage",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Turn in and drop low under uke's centre, pulling the sleeve and collar over your shoulder without lifting them.",
      "key_points": [
        "Turn in and drop your hips below uke's centre; this throw drops, it does not lift.",
        "Keep uke's arm tight across your shoulder with the sleeve grip pulling down.",
        "Turn your head to the free side so uke's body clears your neck on the way down.",
        "Guide uke down in front of you and keep the sleeve until the landing."
      ],
      "mistakes": [
        "Trying to lift with the back instead of dropping under uke's centre.",
        "Losing the sleeve grip on the turn, so uke steps away.",
        "Turning too far and putting your back square to uke's chest."
      ],
      "source": {
        "title": "背負落 / Seoi-otoshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=vu1TMVNnq34",
        "start": 11
      },
      "hero": 2,
      "order": 151,
      "frames": [
        {
          "src": "cards/nage.seoi-otoshi/01.jpg",
          "phase": "Grip",
          "source_time": 11
        },
        {
          "src": "cards/nage.seoi-otoshi/02.jpg",
          "phase": "Entry",
          "source_time": 24
        },
        {
          "src": "cards/nage.seoi-otoshi/03.jpg",
          "phase": "Throw",
          "source_time": 39
        },
        {
          "src": "cards/nage.seoi-otoshi/04.jpg",
          "phase": "Landing",
          "source_time": 58
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Caída por el hombro",
      "literal_es": "seoi (hombro) + otoshi (caída)",
      "cue_es": "Gira y baja bajo el centro de uke, tirando de manga y solapa sobre tu hombro sin levantarlo.",
      "key_points_es": [
        "Gira y baja la cadera por debajo del centro de uke; esta proyección baja, no levanta.",
        "Mantén el brazo de uke pegado a tu hombro con la manga tirando hacia abajo.",
        "Gira la cabeza al lado libre para que el cuerpo de uke pase por tu cuello.",
        "Guía a uke al suelo delante de ti y mantén la manga hasta el aterrizaje."
      ],
      "mistakes_es": [
        "Intentar levantar con la espalda en vez de bajar bajo el centro de uke.",
        "Soltar la manga al girar, con lo que uke se aparta.",
        "Girar demasiado y poner la espalda de frente al pecho de uke."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "nage.kuchiki-taoshi",
      "japanese": "Kuchiki Taoshi",
      "translation": "Dead-tree drop",
      "literal": "kuchiki (dead tree) + taoshi (topple)",
      "category": "nage",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Grip the trouser leg and collar, pull uke's balance forward, scoop the leg and topple them straight down.",
      "key_points": [
        "Grip the trouser leg at the knee and the collar, and pull uke's balance forward.",
        "Scoop the leg with your forearm as you drop your hips, not with a kick.",
        "Topple uke straight down over the trapped leg, keeping the leg controlled.",
        "Follow uke to the mat and settle your weight before releasing the leg."
      ],
      "mistakes": [
        "Pulling up instead of forward, which leaves uke standing.",
        "Kicking the leg instead of scooping it, so uke steps out.",
        "Falling on top of uke with your full weight."
      ],
      "source": {
        "title": "朽木倒 / Kuchiki-taoshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=ZNL47q1aJNY",
        "start": 9
      },
      "hero": 2,
      "order": 152,
      "frames": [
        {
          "src": "cards/nage.kuchiki-taoshi/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/nage.kuchiki-taoshi/02.jpg",
          "phase": "Pull",
          "source_time": 21
        },
        {
          "src": "cards/nage.kuchiki-taoshi/03.jpg",
          "phase": "Drop",
          "source_time": 35
        },
        {
          "src": "cards/nage.kuchiki-taoshi/04.jpg",
          "phase": "Landing",
          "source_time": 52
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Caída del árbol seco",
      "literal_es": "kuchiki (árbol seco) + taoshi (derribo)",
      "cue_es": "Agarra el pantalón y la solapa, tira del equilibrio de uke hacia delante, recoge la pierna y derríbalo recto.",
      "key_points_es": [
        "Agarra el pantalón a la altura de la rodilla y la solapa, y tira del equilibrio de uke.",
        "Recoge la pierna con el antebrazo mientras bajas la cadera, no con una patada.",
        "Derriba a uke recto sobre la pierna atrapada, manteniendo el control de la pierna.",
        "Acompaña a uke al tatami y asienta tu peso antes de soltar la pierna."
      ],
      "mistakes_es": [
        "Tirar hacia arriba en vez de adelante, con lo que uke sigue de pie.",
        "Patear la pierna en vez de recogerla, con lo que uke sale.",
        "Caer encima de uke con todo tu peso."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "nage.ashi-guruma",
      "japanese": "Ashi Guruma",
      "translation": "Leg wheel",
      "literal": "ashi (leg) + guruma (wheel)",
      "category": "nage",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Turn in, wrap your leg around uke's legs and wheel them over your hip while the hands turn the collar and sleeve.",
      "key_points": [
        "Turn in and wrap your near leg around uke's legs before the hips start to turn.",
        "Keep uke close with the collar and sleeve so they cannot step out of the wrap.",
        "Wheel uke over your hip with the whole body; the leg blocks, it does not kick.",
        "Keep the grip through the landing and settle uke flat on the mat beside you."
      ],
      "mistakes": [
        "Kicking the leg instead of wrapping it around uke's legs.",
        "Turning without kuzushi, so uke keeps their feet and stands you up.",
        "Letting uke step out of the wrap before the wheel starts."
      ],
      "source": {
        "title": "足車 / Ashi-guruma",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=ROeayhvom9U",
        "start": 8
      },
      "hero": 2,
      "order": 153,
      "frames": [
        {
          "src": "cards/nage.ashi-guruma/01.jpg",
          "phase": "Grip",
          "source_time": 8
        },
        {
          "src": "cards/nage.ashi-guruma/02.jpg",
          "phase": "Wrap",
          "source_time": 18
        },
        {
          "src": "cards/nage.ashi-guruma/03.jpg",
          "phase": "Throw",
          "source_time": 31
        },
        {
          "src": "cards/nage.ashi-guruma/04.jpg",
          "phase": "Landing",
          "source_time": 44
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Rueda de pierna",
      "literal_es": "ashi (pierna) + guruma (rueda)",
      "cue_es": "Gira, envuelve las piernas de uke con tu pierna y gíralo sobre tu cadera mientras las manos giran solapa y manga.",
      "key_points_es": [
        "Gira y envuelve las piernas de uke con tu pierna cercana antes de que giren las caderas.",
        "Mantén a uke cerca con solapa y manga para que no pueda salir del envoltorio.",
        "Gira a uke sobre tu cadera con todo el cuerpo; la pierna bloquea, no patea.",
        "Mantén el agarre durante la caída y deja a uke plano en el tatami junto a ti."
      ],
      "mistakes_es": [
        "Patear la pierna en vez de envolver con ella las piernas de uke.",
        "Girar sin kuzushi, con lo que uke conserva los pies y te levanta.",
        "Dejar que uke salga del envoltorio antes de que empiece la rueda."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "nage.utsuri-goshi",
      "japanese": "Utsuri Goshi",
      "translation": "Changing hip throw",
      "literal": "utsuri (change) + goshi (hip)",
      "category": "nage",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "When uke blocks your first hip, switch your hip to the other side and throw from the new position without losing the grip.",
      "key_points": [
        "Feel the block on the first hip before you change sides.",
        "Switch the hip under uke while the hands keep the collar and sleeve loaded.",
        "Keep uke's weight on your hips through the change; do not let them settle.",
        "Finish with the same hip rotation and control the landing."
      ],
      "mistakes": [
        "Switching too late, when uke has already settled their weight on the first hip.",
        "Releasing the grip as you change sides, which lets uke step away.",
        "Losing your balance during the change and pulling uke over on top of you."
      ],
      "source": {
        "title": "移腰 / Utsuri-goshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=4pQd_bEnlf0",
        "start": 9
      },
      "hero": 2,
      "order": 154,
      "frames": [
        {
          "src": "cards/nage.utsuri-goshi/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/nage.utsuri-goshi/02.jpg",
          "phase": "First hip",
          "source_time": 19
        },
        {
          "src": "cards/nage.utsuri-goshi/03.jpg",
          "phase": "Change",
          "source_time": 31
        },
        {
          "src": "cards/nage.utsuri-goshi/04.jpg",
          "phase": "Throw",
          "source_time": 45
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Proyección de cadera cambiada",
      "literal_es": "utsuri (cambio) + goshi (cadera)",
      "cue_es": "Cuando uke bloquea tu primera cadera, cambia la cadera al otro lado y proyecta desde la nueva posición sin soltar el agarre.",
      "key_points_es": [
        "Siente el bloqueo en la primera cadera antes de cambiar de lado.",
        "Cambia la cadera debajo de uke mientras las manos mantienen solapa y manga cargadas.",
        "Mantén el peso de uke sobre tus caderas durante el cambio; no lo dejes asentarse.",
        "Remata con el mismo giro de cadera y controla la caída."
      ],
      "mistakes_es": [
        "Cambiar demasiado tarde, cuando uke ya ha asentado el peso en la primera cadera.",
        "Soltar el agarre al cambiar de lado, con lo que uke se aparta.",
        "Perder el equilibrio durante el cambio y arrastrar a uke encima de ti."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "nage.kaiten-nage",
      "japanese": "Kaiten Nage",
      "translation": "Rotating throw",
      "literal": "kaiten (rotation) + nage (throw)",
      "category": "nage",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Control the arm and turn uke's body over in a rotation, using the grip and your own turn rather than strength.",
      "key_points": [
        "Control the arm at the wrist and elbow before your body starts to turn.",
        "Turn under uke's centre and let your whole body rotate the arm, not your hands.",
        "Keep the grip through the rotation and uke's arm close to your chest.",
        "Guide uke down in the direction of the turn and stay balanced on your feet."
      ],
      "mistakes": [
        "Pulling with the arm alone instead of turning the body under uke.",
        "Turning away from uke, which opens the space instead of closing it.",
        "Releasing at the top of the rotation and letting uke fall."
      ],
      "source": {
        "title": "KAITEN NAGE",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=Ok4WReOCk60",
        "start": 14.5
      },
      "hero": 3,
      "order": 155,
      "frames": [
        {
          "src": "cards/nage.kaiten-nage/01.jpg",
          "phase": "Grip",
          "source_time": 15
        },
        {
          "src": "cards/nage.kaiten-nage/02.jpg",
          "phase": "Turn",
          "source_time": 15.8
        },
        {
          "src": "cards/nage.kaiten-nage/03.jpg",
          "phase": "Throw",
          "source_time": 16.1
        },
        {
          "src": "cards/nage.kaiten-nage/04.jpg",
          "phase": "Landing",
          "source_time": 16.65
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Proyección giratoria",
      "literal_es": "kaiten (rotación) + nage (proyección)",
      "cue_es": "Controla el brazo y gira el cuerpo de uke en rotación, usando el agarre y tu propio giro en vez de la fuerza.",
      "key_points_es": [
        "Controla el brazo en la muñeca y el codo antes de que tu cuerpo empiece a girar.",
        "Gira bajo el centro de uke y deja que todo tu cuerpo rote el brazo, no las manos.",
        "Mantén el agarre durante la rotación y el brazo de uke cerca de tu pecho.",
        "Guía a uke en la dirección del giro y mantente de pie, sin seguirlo al suelo."
      ],
      "mistakes_es": [
        "Tirar solo con el brazo en vez de girar el cuerpo bajo uke.",
        "Girar alejándote de uke, que abre el espacio en vez de cerrarlo.",
        "Soltar en lo alto de la rotación y dejar caer a uke."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "nage.kani-basami",
      "japanese": "Kani Basami",
      "translation": "Crab scissors",
      "literal": "kani (crab) + basami (scissors)",
      "category": "nage",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Jump or step in and scissor the legs around uke's body to take them down. High injury risk: controlled dojo practice only, never on a hard surface.",
      "key_points": [
        "This is a high-risk throw: practise it only under supervision and never on a hard surface.",
        "Scissor around uke's body at hip level, never across the knee or the shin.",
        "Control uke's fall with the hands on the collar and sleeve as they go over.",
        "Release the legs as soon as uke lands and move straight up into the pin."
      ],
      "mistakes": [
        "Scissoring the knee, which is how this throw breaks legs.",
        "Landing on uke's leg with your body weight.",
        "Trying it at speed before the shape is safe and supervised."
      ],
      "source": {
        "title": "KANI BASAMI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=Q1ZcbZpHQfE",
        "start": 7
      },
      "hero": 2,
      "order": 156,
      "frames": [
        {
          "src": "cards/nage.kani-basami/01.jpg",
          "phase": "Grip",
          "source_time": 7
        },
        {
          "src": "cards/nage.kani-basami/02.jpg",
          "phase": "Scissor",
          "source_time": 14
        },
        {
          "src": "cards/nage.kani-basami/03.jpg",
          "phase": "Throw",
          "source_time": 23
        },
        {
          "src": "cards/nage.kani-basami/04.jpg",
          "phase": "Landing",
          "source_time": 33
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Tijera de cangrejo",
      "literal_es": "kani (cangrejo) + basami (tijeras)",
      "cue_es": "Salta o entra y tijera las piernas alrededor del cuerpo de uke para derribarlo. Alto riesgo de lesión: solo en el dojo y con control, nunca en superficie dura.",
      "key_points_es": [
        "Es una proyección de alto riesgo: practícala solo bajo supervisión y nunca en superficie dura.",
        "Tijera alrededor del cuerpo de uke a la altura de la cadera, nunca sobre la rodilla.",
        "Controla la caída de uke con las manos en la solapa y la manga mientras gira.",
        "Suelta las piernas en cuanto uke aterrice y sube directo al control encima."
      ],
      "mistakes_es": [
        "Tijerar la rodilla, que es como esta proyección rompe piernas.",
        "Aterrizar sobre la pierna de uke con el peso del cuerpo.",
        "Probarlo a velocidad antes de que la forma sea segura y esté supervisada."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "katame.ashi-gatame",
      "japanese": "Ashi Gatame",
      "translation": "Leg arm-lock",
      "literal": "ashi (leg) + gatame (control)",
      "category": "katame",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Trap uke's arm with your leg, keep the elbow isolated and extend it slowly. This is the Kodokan ude-hishigi-ashi-gatame, not the osaekomi pin.",
      "key_points": [
        "Trap uke's arm between your legs and pinch the knee before you extend anything.",
        "Keep the elbow against your leg and the wrist controlled with both hands.",
        "Extend the elbow slowly with your hips and thighs, not with a jerk of the arms.",
        "Release on the first tap; the elbow is a hinge and does not bend backwards."
      ],
      "mistakes": [
        "Jerking the elbow instead of extending it with the hips.",
        "Losing the leg trap, so uke pulls the arm free.",
        "Holding after the tap, which damages the joint."
      ],
      "source": {
        "title": "腕挫脚固 / Ude-hishigi-ashi-gatame",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=ClY7g_pX-4s",
        "start": 9
      },
      "hero": 2,
      "order": 157,
      "frames": [
        {
          "src": "cards/katame.ashi-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/katame.ashi-gatame/02.jpg",
          "phase": "Trap",
          "source_time": 21
        },
        {
          "src": "cards/katame.ashi-gatame/03.jpg",
          "phase": "Lock",
          "source_time": 34
        },
        {
          "src": "cards/katame.ashi-gatame/04.jpg",
          "phase": "Release",
          "source_time": 50
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Luxación de brazo con la pierna",
      "literal_es": "ashi (pierna) + gatame (control)",
      "cue_es": "Atrapa el brazo de uke con la pierna, aísla el codo y estíralo despacio. Es el ude-hishigi-ashi-gatame del Kodokan, no la inmovilización ashi-gatame.",
      "key_points_es": [
        "Atrapa el brazo de uke entre tus piernas y cierra la rodilla antes de estirar nada.",
        "Mantén el codo contra tu pierna y la muñeca controlada con las dos manos.",
        "Estira el codo despacio con cadera y muslos, no con un tirón de brazos.",
        "Suelta con la primera palmada; el codo es una bisagra y no dobla hacia atrás."
      ],
      "mistakes_es": [
        "Dar tirones al codo en vez de estirarlo con la cadera.",
        "Perder la trampa de la pierna, con lo que uke saca el brazo.",
        "Mantener después de la palmada, que daña la articulación."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "katame.yubi-kansetsu",
      "japanese": "Yubi Kansetsu",
      "translation": "Finger lock",
      "literal": "yubi (finger) + kansetsu (joint)",
      "category": "katame",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Isolate one finger, control the hand and bend or twist the joint slowly. It is a small joint: a little pressure goes a long way.",
      "key_points": [
        "Isolate one finger at a time and control the whole hand before you bend anything.",
        "Bend or twist the joint along its natural line, slowly and with two fingers.",
        "Keep the pressure light: a finger joint takes very little force to lock.",
        "Release the moment uke taps; never test how far the finger joint will go."
      ],
      "mistakes": [
        "Bending several fingers at once, so the load spreads and one joint jams.",
        "Jerking the joint instead of loading it slowly.",
        "Losing the hand control, so uke twists out and the finger takes the force."
      ],
      "source": {
        "title": "Kata Guruma & Yubi Kansetsu • Jujitsu Self Defense",
        "channel": "Jukido Academy",
        "url": "https://www.youtube.com/watch?v=hrZh3k2fiPU",
        "start": 58
      },
      "hero": 2,
      "order": 158,
      "frames": [
        {
          "src": "cards/katame.yubi-kansetsu/01.jpg",
          "phase": "Grip",
          "source_time": 58
        },
        {
          "src": "cards/katame.yubi-kansetsu/02.jpg",
          "phase": "Isolate",
          "source_time": 68
        },
        {
          "src": "cards/katame.yubi-kansetsu/03.jpg",
          "phase": "Lock",
          "source_time": 80
        },
        {
          "src": "cards/katame.yubi-kansetsu/04.jpg",
          "phase": "Release",
          "source_time": 93
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Luxación de dedo",
      "literal_es": "yubi (dedo) + kansetsu (articulación)",
      "cue_es": "Aísla un dedo, controla la mano y dobla o gira la articulación despacio. Es una articulación pequeña: poca presión basta.",
      "key_points_es": [
        "Aísla un dedo cada vez y controla toda la mano antes de doblar nada.",
        "Dobla o gira la articulación en su línea natural, despacio y con dos dedos.",
        "Mantén la presión ligera: una articulación pequeña necesita muy poca fuerza.",
        "Suelta en el momento en que uke palmee; nunca pruebes hasta dónde llega el dedo."
      ],
      "mistakes_es": [
        "Doblar varios dedos a la vez, con lo que una articulación se bloquea.",
        "Dar tirones a la articulación en vez de cargarla despacio.",
        "Perder el control de la mano, con lo que uke gira y el dedo se lleva la fuerza."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "katame.kubi-kansetsu",
      "japanese": "Kubi Kansetsu",
      "translation": "Neck lock",
      "literal": "kubi (neck) + kansetsu (joint)",
      "category": "katame",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Control the neck and apply slow pressure. The neck is the highest-risk joint in the programme: no cranking, no jerking, and release on the first signal.",
      "key_points": [
        "Control the head and neck with both hands before any pressure is applied.",
        "Apply slow pressure only, with no cranking, twisting or sudden changes.",
        "Watch uke's hands and face at all times for the tap or any sign of pain.",
        "Release completely on the first signal; the neck is the highest-risk joint here."
      ],
      "mistakes": [
        "Applying pressure before control, so the neck takes a sudden load.",
        "Cranking or twisting the neck to force a reaction.",
        "Holding after the tap, which risks the spinal cord."
      ],
      "source": {
        "title": "7 Kansetsu-waza - Kubi-hishigi",
        "channel": "FMT Budo",
        "url": "https://www.youtube.com/watch?v=WC-8iykvkWo",
        "start": 21,
        "note": "Kubi Kansetsu is a federation/Aikido-shaped neck control with no Kodokan equivalent. The clip shows a jujutsu neck lock from a wide angle; an instructor must sign off the RFEJYDA detail.",
        "status": "review"
      },
      "hero": 2,
      "order": 159,
      "frames": [
        {
          "src": "cards/katame.kubi-kansetsu/01.jpg",
          "phase": "Grip",
          "source_time": 21
        },
        {
          "src": "cards/katame.kubi-kansetsu/02.jpg",
          "phase": "Control",
          "source_time": 22.8
        },
        {
          "src": "cards/katame.kubi-kansetsu/03.jpg",
          "phase": "Lock",
          "source_time": 24.6
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Luxación de cuello",
      "literal_es": "kubi (cuello) + kansetsu (articulación)",
      "cue_es": "Controla el cuello y aplica presión despacio. El cuello es la articulación de mayor riesgo del programa: sin tirones, sin giros bruscos y suelta a la primera señal.",
      "key_points_es": [
        "Controla la cabeza y el cuello con las dos manos antes de aplicar presión.",
        "Aplica solo presión lenta, sin giros, tirones ni cambios bruscos de dirección.",
        "Vigila las manos y la cara de uke para ver la palmada o cualquier señal de dolor.",
        "Suelta del todo a la primera señal; el cuello es la articulación de mayor riesgo."
      ],
      "mistakes_es": [
        "Presionar antes de controlar, con lo que el cuello recibe una carga súbita.",
        "Girar o forzar el cuello para provocar una reacción.",
        "Mantener después de la palmada, que arriesga la médula."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan3"
      ]
    },
    {
      "id": "kata.tambo-jitsu-no-kata",
      "japanese": "Tambo Jitsu no Kata",
      "translation": "Form of the short stick",
      "literal": "tambo (short stick) + jitsu (art) + no (of) + kata (form)",
      "category": "kata",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "form",
      "cue": "Eight defences with a short wooden stick. Uke grabs or attacks; tori controls the arm and, where the form asks, ends with a throw. The tribunal asks for this form or Tanto Jitsu no Kata.",
      "key_points": [
        "Wooden replica only; every strike and lock is simulated with a qualified instructor.",
        "Grip the stick lightly and control the arm that holds it, not the stick itself.",
        "Step 2 has a follow-up sequence; keep its rhythm instead of rushing the second part.",
        "Finish each defence under control and return to guard before the next attack."
      ],
      "mistakes": [
        "Gripping the stick so tight that your forearm locks and you lose the arm control.",
        "Chasing the stick instead of controlling the arm that holds it.",
        "Rushing the follow-up in step 2 and losing the rhythm of the form."
      ],
      "source": {
        "title": "Tambo Jitsu No Kata",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=6hvYH5GT11c",
        "start": 16
      },
      "hero": 7,
      "order": 160,
      "frames": [
        {
          "src": "cards/kata.tambo-jitsu-no-kata/01.jpg",
          "phase": "1 · Grip right wrist → Nikyo with tambo",
          "phase_es": "1 · Agarre de muñeca derecha → Nikyo con tambo",
          "source_time": 17.0,
          "step": 1
        },
        {
          "src": "cards/kata.tambo-jitsu-no-kata/02.jpg",
          "phase": "2 · Migi Oi Tsuki → Migi Shuto Uke with tambo",
          "phase_es": "2 · Migi Oi Tsuki → Migi Shuto Uke con tambo",
          "source_time": 27.0,
          "step": 2
        },
        {
          "src": "cards/kata.tambo-jitsu-no-kata/03.jpg",
          "phase": "3 · Attack from above → Sankyo",
          "phase_es": "3 · Ataque desde arriba → Sankyo",
          "source_time": 42.25,
          "step": 3
        },
        {
          "src": "cards/kata.tambo-jitsu-no-kata/04.jpg",
          "phase": "4 · Attack from above → Migi Ippon Seoi Nage",
          "phase_es": "4 · Ataque desde arriba → Migi Ippon Seoi Nage",
          "source_time": 54.25,
          "step": 4
        },
        {
          "src": "cards/kata.tambo-jitsu-no-kata/05.jpg",
          "phase": "5 · Oblique attack → Shiho Nage",
          "phase_es": "5 · Ataque oblicuo → Shiho Nage",
          "source_time": 67.25,
          "step": 5
        },
        {
          "src": "cards/kata.tambo-jitsu-no-kata/06.jpg",
          "phase": "6 · Oblique attack → Hidari Kata Ude Kansetsu, Migi Koshi Nage",
          "phase_es": "6 · Ataque oblicuo → Hidari Kata Ude Kansetsu, Migi Koshi Nage",
          "source_time": 81.5,
          "step": 6
        },
        {
          "src": "cards/kata.tambo-jitsu-no-kata/07.jpg",
          "phase": "7 · Zig-zag attack → Morote Uke, Migi O Soto Otoshi",
          "phase_es": "7 · Ataque en zigzag → Morote Uke, Migi O Soto Otoshi",
          "source_time": 96.75,
          "step": 7
        },
        {
          "src": "cards/kata.tambo-jitsu-no-kata/08.jpg",
          "phase": "8 · Reverse attack → Waki Gatame, Migi Kote Gaeshi",
          "phase_es": "8 · Ataque inverso → Waki Gatame, Migi Kote Gaeshi",
          "source_time": 108.5,
          "step": 8
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Kata del bastón corto",
      "literal_es": "tambo (bastón corto) + jitsu (arte) + no (de) + kata (forma)",
      "cue_es": "Ocho defensas con un bastón corto de madera. Uke agarra o ataca; tori controla el brazo y, cuando la kata lo pide, termina con proyección. El tribunal pide esta kata o Tanto Jitsu no Kata.",
      "key_points_es": [
        "Solo réplica de madera; cada golpe y luxación es simulado con un instructor cualificado.",
        "Agarra el bastón con suavidad y controla el brazo que lo sostiene, no el bastón.",
        "El paso 2 tiene una secuencia posterior; mantén su ritmo en vez de correr la segunda parte.",
        "Termina cada defensa con control y vuelve a la guardia antes del siguiente ataque."
      ],
      "mistakes_es": [
        "Agarra el bastón tan fuerte que el antebrazo se bloquea y pierdes el control.",
        "Ir a por el bastón en vez de controlar el brazo que lo sostiene.",
        "Correr la secuencia posterior del paso 2 y perder el ritmo de la forma."
      ],
      "frames_ok": "review",
      "syllabusGroup": "kata",
      "examinedAt": [
        "dan3"
      ],
      "sequence": [
        {
          "n": 1,
          "attack": "Grip of the right hand / right wrist",
          "attack_es": "Agarre de la mano derecha / muñeca derecha",
          "defence": "Nikyo with tambo",
          "defence_es": "Nikyo con tambo"
        },
        {
          "n": 2,
          "attack": "Migi Oi Tsuki",
          "attack_es": "Migi Oi Tsuki",
          "defence": "Migi Shuto Uke with tambo",
          "defence_es": "Migi Shuto Uke con tambo",
          "note": "Follow-up in the official text: mawashi geri, yoko geri to the knee, nami juji jime with tambo from behind.",
          "note_es": "Continuación en el texto oficial: mawashi geri, yoko geri a la rodilla y nami juji jime con tambo por detrás."
        },
        {
          "n": 3,
          "attack": "Downward attack from above",
          "attack_es": "Ataque descendente desde arriba",
          "defence": "Sankyo",
          "defence_es": "Sankyo"
        },
        {
          "n": 4,
          "attack": "Downward attack from above",
          "attack_es": "Ataque descendente desde arriba",
          "defence": "Migi Ippon Seoi Nage",
          "defence_es": "Migi Ippon Seoi Nage",
          "relatedTechId": "nage.seoi-nage"
        },
        {
          "n": 5,
          "attack": "Oblique attack",
          "attack_es": "Ataque oblicuo",
          "defence": "Shiho Nage",
          "defence_es": "Shiho Nage",
          "techId": "nage.shiho-nage"
        },
        {
          "n": 6,
          "attack": "Oblique attack",
          "attack_es": "Ataque oblicuo",
          "defence": "Hidari Kata Ude Kansetsu, Migi Koshi Nage",
          "defence_es": "Hidari Kata Ude Kansetsu, Migi Koshi Nage",
          "relatedTechId": "nage.koshi-nage"
        },
        {
          "n": 7,
          "attack": "Zig-zag attack",
          "attack_es": "Ataque en zigzag",
          "defence": "Morote Uke, Migi O Soto Otoshi",
          "defence_es": "Morote Uke, Migi O Soto Otoshi",
          "techId": "nage.o-soto-otoshi"
        },
        {
          "n": 8,
          "attack": "Reverse attack",
          "attack_es": "Ataque inverso",
          "defence": "Waki Gatame, Migi Kote Gaeshi",
          "defence_es": "Waki Gatame, Migi Kote Gaeshi",
          "techId": "katame.waki-gatame"
        }
      ],
      "examChoiceGroup": "dan3-kata",
      "parts": []
    },
    {
      "id": "kata.tanto-jitsu-no-kata",
      "japanese": "Tanto Jitsu no Kata",
      "translation": "Form of the knife",
      "literal": "tanto (knife) + jitsu (art) + no (of) + kata (form)",
      "category": "kata",
      "grade": "3rd dan",
      "belt": "Black",
      "kind": "form",
      "cue": "Eight knife defences, practised with a wooden replica and a qualified instructor. Tori controls the blade arm and finishes with a lock or a throw. The tribunal asks for this form or Tambo Jitsu no Kata.",
      "key_points": [
        "Wooden replica only, with a qualified instructor: never a live blade, even a dull one.",
        "Control the blade arm at the wrist and elbow; do not reach for the knife.",
        "Step 4 uses the fifth wrist lock, Gokyo, applied slowly and released on the tap.",
        "Move off the line of the blade before you take the arm, and reset after each defence."
      ],
      "mistakes": [
        "Reaching for the blade instead of controlling the arm that holds it.",
        "Losing the arm control halfway, so the replica ends up pointing at you.",
        "Practising without an instructor or with anything other than a wooden replica."
      ],
      "source": {
        "title": "Tanto Jitsu No Kata",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=c3XZV5-bxrg",
        "start": 18
      },
      "hero": 2,
      "order": 161,
      "frames": [
        {
          "src": "cards/kata.tanto-jitsu-no-kata/01.jpg",
          "phase": "1 · Collar grip, blade at left neck → Waki Gatame",
          "phase_es": "1 · Agarre de solapa, hoja al cuello izquierdo → Waki Gatame",
          "source_time": 19.0,
          "step": 1
        },
        {
          "src": "cards/kata.tanto-jitsu-no-kata/02.jpg",
          "phase": "2 · Grip, blade forward at right side → Migi Harai Goshi",
          "phase_es": "2 · Agarre, hoja adelante al costado derecho → Migi Harai Goshi",
          "source_time": 33.5,
          "step": 2
        },
        {
          "src": "cards/kata.tanto-jitsu-no-kata/03.jpg",
          "phase": "3 · Circular attack → Ude Gatame",
          "phase_es": "3 · Ataque circular → Ude Gatame",
          "source_time": 47.5,
          "step": 3
        },
        {
          "src": "cards/kata.tanto-jitsu-no-kata/04.jpg",
          "phase": "4 · Circular attack → Hidari Gokyo",
          "phase_es": "4 · Ataque circular → Hidari Gokyo",
          "source_time": 62.8,
          "step": 4
        },
        {
          "src": "cards/kata.tanto-jitsu-no-kata/05.jpg",
          "phase": "5 · Downward attack → Migi Ippon Seoi Nage",
          "phase_es": "5 · Ataque descendente → Migi Ippon Seoi Nage",
          "source_time": 76.5,
          "step": 5
        },
        {
          "src": "cards/kata.tanto-jitsu-no-kata/06.jpg",
          "phase": "6 · Downward attack → Migi O Soto Otoshi",
          "phase_es": "6 · Ataque descendente → Migi O Soto Otoshi",
          "source_time": 91.5,
          "step": 6
        },
        {
          "src": "cards/kata.tanto-jitsu-no-kata/07.jpg",
          "phase": "7 · Upward attack → Ude Garami",
          "phase_es": "7 · Ataque ascendente → Ude Garami",
          "source_time": 106.5,
          "step": 7
        },
        {
          "src": "cards/kata.tanto-jitsu-no-kata/08.jpg",
          "phase": "8 · Zig-zag attack → Morote Uke, Mune Gatame, Ko Soto Gari",
          "phase_es": "8 · Ataque en zigzag → Morote Uke, Mune Gatame, Ko Soto Gari",
          "source_time": 122.5,
          "step": 8
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan3",
      "translation_es": "Kata del cuchillo",
      "literal_es": "tanto (cuchillo) + jitsu (arte) + no (de) + kata (forma)",
      "cue_es": "Ocho defensas contra cuchillo, practicadas con réplica de madera y un instructor cualificado. Tori controla el brazo del arma y termina con luxación o proyección. El tribunal pide esta kata o Tambo Jitsu no Kata.",
      "key_points_es": [
        "Solo réplica de madera y con un instructor cualificado: nunca una hoja real, ni sin filo.",
        "Controla el brazo del arma en muñeca y codo; no vayas a por el cuchillo.",
        "El paso 4 usa la quinta luxación de muñeca, Gokyo, aplicada despacio y soltada con la palmada.",
        "Sal de la línea de la hoja antes de tomar el brazo y reajusta tras cada defensa."
      ],
      "mistakes_es": [
        "Ir a por la hoja en vez de controlar el brazo que la sostiene.",
        "Perder el control del brazo a medio camino, con la réplica apuntándote.",
        "Practicar sin instructor o con algo que no sea una réplica de madera."
      ],
      "frames_ok": "review",
      "syllabusGroup": "kata",
      "examinedAt": [
        "dan3"
      ],
      "sequence": [
        {
          "n": 1,
          "attack": "Collar grip, blade at the left neck",
          "attack_es": "Agarre de solapa, hoja al cuello izquierdo",
          "defence": "Waki Gatame",
          "defence_es": "Waki Gatame",
          "techId": "katame.waki-gatame"
        },
        {
          "n": 2,
          "attack": "Grip, blade forward at the right side",
          "attack_es": "Agarre, hoja adelante al costado derecho",
          "defence": "Migi Harai Goshi",
          "defence_es": "Migi Harai Goshi",
          "techId": "nage.harai-goshi"
        },
        {
          "n": 3,
          "attack": "Circular attack, blade forward",
          "attack_es": "Ataque circular, hoja adelante",
          "defence": "Ude Gatame",
          "defence_es": "Ude Gatame",
          "techId": "katame.ude-gatame"
        },
        {
          "n": 4,
          "attack": "Circular attack, blade forward",
          "attack_es": "Ataque circular, hoja adelante",
          "defence": "Hidari Gokyo",
          "defence_es": "Hidari Gokyo",
          "note": "Gokyo is the fifth wrist lock.",
          "note_es": "Gokyo es la quinta luxación de muñeca.",
          "techId": "katame.gokyo"
        },
        {
          "n": 5,
          "attack": "Downward attack, blade forward",
          "attack_es": "Ataque descendente, hoja adelante",
          "defence": "Migi Ippon Seoi Nage",
          "defence_es": "Migi Ippon Seoi Nage",
          "relatedTechId": "nage.seoi-nage"
        },
        {
          "n": 6,
          "attack": "Downward attack, blade forward",
          "attack_es": "Ataque descendente, hoja adelante",
          "defence": "Migi O Soto Otoshi",
          "defence_es": "Migi O Soto Otoshi",
          "techId": "nage.o-soto-otoshi"
        },
        {
          "n": 7,
          "attack": "Upward attack, blade forward",
          "attack_es": "Ataque ascendente, hoja adelante",
          "defence": "Ude Garami",
          "defence_es": "Ude Garami",
          "techId": "katame.ude-garami"
        },
        {
          "n": 8,
          "attack": "Zig-zag attack, blade back",
          "attack_es": "Ataque en zigzag, hoja atrás",
          "defence": "Morote Uke, Mune Gatame, Ko Soto Gari",
          "defence_es": "Morote Uke, Mune Gatame, Ko Soto Gari",
          "techId": "nage.ko-soto-gari"
        }
      ],
      "examChoiceGroup": "dan3-kata",
      "parts": []
    },
    {
      "id": "atemi.yoko-fumikomi",
      "japanese": "Yoko Fumikomi",
      "translation": "Side stomp kick",
      "literal": "yoko (side) + fumikomi (stomp)",
      "category": "atemi",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Lift the knee to the side, drive the foot down and across into uke's knee or body like a stomp, and recover the guard.",
      "key_points": [
        "Lift the knee to the side at hip height before the foot travels down.",
        "Strike with the edge or the sole of the foot, toes pulled back and ankle firm.",
        "Drive the foot down and across into uke's knee or thigh, not out to the side.",
        "Recover the leg to guard with both hands up before you commit to the next action."
      ],
      "mistakes": [
        "Stomping with the toes instead of the sole or the edge.",
        "Leaning away from the target, which takes the weight out of the stomp.",
        "Dropping the guard as the leg comes down."
      ],
      "source": {
        "title": "Gokyo de Jiu-Jitsu CINTURON NEGRO - 4º DAN, 2001",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=Usg1-vyKZ_Y",
        "start": 91
      },
      "hero": 2,
      "order": 162,
      "frames": [
        {
          "src": "cards/atemi.yoko-fumikomi/01.jpg",
          "phase": "Guard",
          "source_time": 91
        },
        {
          "src": "cards/atemi.yoko-fumikomi/02.jpg",
          "phase": "Kick",
          "source_time": 95
        },
        {
          "src": "cards/atemi.yoko-fumikomi/03.jpg",
          "phase": "Throw",
          "source_time": 98
        },
        {
          "src": "cards/atemi.yoko-fumikomi/04.jpg",
          "phase": "Landing",
          "source_time": 101
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Patada lateral de pisotón",
      "literal_es": "yoko (lado) + fumikomi (pisotón)",
      "cue_es": "Sube la rodilla al lado, lleva el pie abajo y en diagonal a la rodilla o el cuerpo de uke como un pisotón, y recupera la guardia.",
      "key_points_es": [
        "Sube la rodilla al lado a la altura de la cadera antes de que el pie baje.",
        "Golpea con el canto o la planta del pie, con los dedos recogidos y el tobillo firme.",
        "Lleva el pie abajo y en diagonal a la rodilla o el muslo de uke, no hacia fuera.",
        "Recupera la pierna a la guardia con las manos arriba antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Pisotear con los dedos en vez de con la planta o el canto.",
        "Inclinarte lejos del objetivo, que quita el peso al pisotón.",
        "Bajar la guardia cuando la pierna cae."
      ],
      "frames_ok": "review",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "atemi.yoko-fumikiri",
      "japanese": "Yoko Fumikiri",
      "translation": "Side cutting kick",
      "literal": "yoko (side) + fumikiri (cutting kick)",
      "category": "atemi",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Whip the leg across from the side with the edge of the foot, cutting through the target, then recover the guard.",
      "key_points": [
        "Turn the hip over first; the leg follows the hip, not the other way round.",
        "Strike with the outer edge of the foot, toes pulled back and ankle locked.",
        "Keep the support leg slightly bent and the guard up while the kick travels.",
        "Cut through the target and recover the leg to stance without dropping the hands."
      ],
      "mistakes": [
        "Kicking with the toes instead of the outer edge of the foot.",
        "Straightening the support leg, so the cut loses its base.",
        "Swinging past the target and finishing with your back turned."
      ],
      "source": {
        "title": "Gokyo de Jiu-Jitsu CINTURON NEGRO - 4º DAN, 2001",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=Usg1-vyKZ_Y",
        "start": 106
      },
      "hero": 2,
      "order": 163,
      "frames": [
        {
          "src": "cards/atemi.yoko-fumikiri/01.jpg",
          "phase": "Guard",
          "source_time": 106
        },
        {
          "src": "cards/atemi.yoko-fumikiri/02.jpg",
          "phase": "Kick",
          "source_time": 110
        },
        {
          "src": "cards/atemi.yoko-fumikiri/03.jpg",
          "phase": "Throw",
          "source_time": 114
        },
        {
          "src": "cards/atemi.yoko-fumikiri/04.jpg",
          "phase": "Return",
          "source_time": 118
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Patada lateral de corte",
      "literal_es": "yoko (lado) + fumikiri (patada de corte)",
      "cue_es": "Lanza la pierna en diagonal desde el lado con el borde del pie, cortando el objetivo, y recupera la guardia.",
      "key_points_es": [
        "Gira la cadera primero: la pierna sigue a la cadera, no al revés.",
        "Golpea con el canto exterior del pie, con los dedos recogidos y el tobillo firme.",
        "Mantén la pierna de apoyo ligeramente flexionada y la guardia arriba mientras la patada viaja.",
        "Corta el objetivo y recupera la pierna a la posición sin bajar las manos."
      ],
      "mistakes_es": [
        "Patear con los dedos en vez de con el canto exterior del pie.",
        "Estirar la pierna de apoyo, con lo que el corte pierde la base.",
        "Balancear más allá del objetivo y acabar de espaldas."
      ],
      "frames_ok": "review",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "uke.kakiwake-uke",
      "japanese": "Kakiwake Uke",
      "translation": "Wedge block",
      "literal": "kakiwake (to wedge apart) + uke (block)",
      "category": "uke",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Open both arms from the centre like a wedge, splitting the attack and creating space to counter.",
      "key_points": [
        "Start both hands at the centre line, in front of your chest, elbows bent.",
        "Open the arms outward like a wedge to split the attack, not downward.",
        "Keep both elbows connected to your ribs so the wedge keeps its structure.",
        "Counter from the gap you have opened before the arms come back to guard."
      ],
      "mistakes": [
        "Pushing with straight arms, which gives uke a lever.",
        "Opening too wide, so the arms leave your centre undefended.",
        "Losing the counter window by opening and closing with no purpose."
      ],
      "source": {
        "title": "KAKIWAKE UKE",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=Qk5TGs6D2QY",
        "start": 5
      },
      "hero": 2,
      "order": 164,
      "frames": [
        {
          "src": "cards/uke.kakiwake-uke/01.jpg",
          "phase": "Attack",
          "source_time": 5
        },
        {
          "src": "cards/uke.kakiwake-uke/02.jpg",
          "phase": "Block",
          "source_time": 11
        },
        {
          "src": "cards/uke.kakiwake-uke/03.jpg",
          "phase": "Return",
          "source_time": 19
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Bloqueo de cuña",
      "literal_es": "kakiwake (abrir en cuña) + uke (bloqueo)",
      "cue_es": "Abre los dos brazos desde el centro como una cuña, separando el ataque y creando espacio para contraatacar.",
      "key_points_es": [
        "Empieza con las dos manos en la línea central, delante del pecho y codos flexionados.",
        "Abre los brazos hacia fuera como una cuña para partir el ataque, no hacia abajo.",
        "Mantén los codos conectados a las costillas para que la cuña tenga estructura.",
        "Contraataca desde el hueco que has abierto antes de volver a la guardia."
      ],
      "mistakes_es": [
        "Empujar con los brazos rectos, que le da una palanca a uke.",
        "Abrir demasiado, con lo que los brazos dejan tu centro sin defender.",
        "Perder la ventana de contraataque al abrir y cerrar sin propósito."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "uke.sukui-uke",
      "japanese": "Sukui Uke",
      "translation": "Scooping block",
      "literal": "sukui (scoop) + uke (block)",
      "category": "uke",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Scoop upward and under the attack with the palm or forearm, lifting it out of line rather than stopping it.",
      "key_points": [
        "Scoop upward and under the attack with the palm or the whole forearm.",
        "Use the whole arm and the body, not just the hand, to lift the attack.",
        "Lift the attack out of line and to the side instead of stopping it head-on.",
        "Return the arm to guard on the same path once the attack has gone past."
      ],
      "mistakes": [
        "Blocking with the hand only, which lets the attack bend the wrist.",
        "Scooping too late, when the attack is already past your centre.",
        "Dropping the other hand and opening the guard as you scoop."
      ],
      "source": {
        "title": "Sukui Uke - Kyushin Ryu Jujitsu",
        "channel": "Kyushin Ryu School of Jujitsu",
        "url": "https://www.youtube.com/watch?v=b9ZLHJ84Qww",
        "start": 5
      },
      "hero": 2,
      "order": 165,
      "frames": [
        {
          "src": "cards/uke.sukui-uke/01.jpg",
          "phase": "Attack",
          "source_time": 5
        },
        {
          "src": "cards/uke.sukui-uke/02.jpg",
          "phase": "Block",
          "source_time": 12
        },
        {
          "src": "cards/uke.sukui-uke/03.jpg",
          "phase": "Return",
          "source_time": 22
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Bloqueo de recogida",
      "literal_es": "sukui (cuchara) + uke (bloqueo)",
      "cue_es": "Recoge hacia arriba y por debajo del ataque con la palma o el antebrazo, levantándolo de la línea en vez de pararlo.",
      "key_points_es": [
        "Recoge hacia arriba y por debajo del ataque con la palma o todo el antebrazo.",
        "Usa todo el brazo y el cuerpo, no solo la mano, para levantar el ataque.",
        "Levanta el ataque fuera de la línea y hacia un lado en vez de pararlo de frente.",
        "Vuelve con el brazo a la guardia por el mismo camino cuando el ataque ha pasado."
      ],
      "mistakes_es": [
        "Bloquear solo con la mano, con lo que el ataque dobla la muñeca.",
        "Recoger demasiado tarde, cuando el ataque ya pasó tu centro.",
        "Bajar la otra mano y abrir la guardia al recoger."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "nage.o-soto-guruma",
      "japanese": "O Soto Guruma",
      "translation": "Major outer wheel",
      "literal": "o (major) + soto (outside) + guruma (wheel)",
      "category": "nage",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Grip collar and sleeve, break uke's balance to their back corner, place your right leg behind both of their legs and wheel them back over it.",
      "key_points": [
        "Break uke's balance backwards and to their back corner, not forward.",
        "Stay facing uke throughout: there is no turn-in and no hip entry in this throw.",
        "Place your right leg behind both of uke's legs as the axle of the wheel.",
        "Wheel uke back over the blocking leg and control the landing with the grips."
      ],
      "mistakes": [
        "Turning your back as in Ashi Guruma, which changes the throw.",
        "Reaping only the near leg, which is O Soto Gari.",
        "Kicking the blocking leg instead of wheeling uke over it.",
        "Losing the collar grip, so uke can step back off the leg."
      ],
      "source": {
        "title": "大外車 / O-soto-guruma",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=92KbCm6pQeI",
        "start": 9
      },
      "hero": 2,
      "order": 166,
      "frames": [
        {
          "src": "cards/nage.o-soto-guruma/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/nage.o-soto-guruma/02.jpg",
          "phase": "Wrap",
          "source_time": 20
        },
        {
          "src": "cards/nage.o-soto-guruma/03.jpg",
          "phase": "Throw",
          "source_time": 33
        },
        {
          "src": "cards/nage.o-soto-guruma/04.jpg",
          "phase": "Landing",
          "source_time": 48
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Gran rueda exterior",
      "literal_es": "o (grande) + soto (exterior) + guruma (rueda)",
      "cue_es": "Agarra solapa y manga, rompe el equilibrio de uke hacia atrás, coloca la pierna derecha detrás de las dos piernas de uke y gíralo hacia atrás sobre ella.",
      "key_points_es": [
        "Rompe el equilibrio de uke hacia atrás y a su esquina trasera, no hacia delante.",
        "Sigue mirando a uke en todo momento: en esta proyección no hay giro de espaldas.",
        "Coloca la pierna derecha detrás de las dos piernas de uke como eje de la rueda.",
        "Gira a uke hacia atrás sobre la pierna de bloqueo y controla la caída con los agarres."
      ],
      "mistakes_es": [
        "Girar la espalda como en Ashi Guruma, que cambia la proyección.",
        "Segar solo la pierna cercana, que es O Soto Gari.",
        "Patear la pierna de bloqueo en lugar de girar a uke sobre ella.",
        "Soltar la solapa, con lo que uke puede echar el pie atrás."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "nage.kibishu-gaeshi",
      "japanese": "Kibisu Gaeshi",
      "translation": "Heel reversal",
      "literal": "kibisu (heel) + gaeshi (reversal)",
      "category": "nage",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Grab uke's heel or ankle from the side and turn it over, using their own step to take them down.",
      "key_points": [
        "Catch uke's heel or ankle from the side as the foot lifts to take the step.",
        "Turn the heel over and across, using uke's own step for the off-balance.",
        "Keep your base wide and your weight over your own hips as you turn the heel.",
        "Follow uke all the way down and settle the pin before you release the ankle."
      ],
      "mistakes": [
        "Grabbing too high on the leg, where uke can shake the grip off.",
        "Pulling instead of turning the heel, so uke keeps their balance.",
        "Losing balance forward because your weight follows the turn."
      ],
      "source": {
        "title": "踵返 / Kibisu-gaeshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=tJylJYfBliA",
        "start": 9
      },
      "hero": 2,
      "order": 167,
      "frames": [
        {
          "src": "cards/nage.kibishu-gaeshi/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/nage.kibishu-gaeshi/02.jpg",
          "phase": "Catch heel",
          "source_time": 21
        },
        {
          "src": "cards/nage.kibishu-gaeshi/03.jpg",
          "phase": "Turn",
          "source_time": 36
        },
        {
          "src": "cards/nage.kibishu-gaeshi/04.jpg",
          "phase": "Landing",
          "source_time": 51
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Inversión del talón",
      "literal_es": "kibisu (talón) + gaeshi (inversión)",
      "cue_es": "Agarra el talón o el tobillo de uke de lado y gíralo, usando su propio paso para derribarlo.",
      "key_points_es": [
        "Atrapa el talón o el tobillo de uke de lado cuando el pie se levanta para dar el paso.",
        "Gira el talón hacia dentro y de través, usando el propio paso de uke para desequilibrarlo.",
        "Mantén la base ancha y el peso sobre tus propias caderas mientras giras el talón.",
        "Acompaña a uke al suelo y asienta el control antes de soltar el tobillo."
      ],
      "mistakes_es": [
        "Agarrar demasiado arriba en la pierna, donde uke puede sacudir el agarre.",
        "Tirar en vez de girar el talón, con lo que uke conserva el equilibrio.",
        "Perder el equilibrio adelante porque tu peso sigue el giro."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan4"
      ],
      "aliases": [
        "Kibisu Gaeshi"
      ]
    },
    {
      "id": "nage.tawara-gaeshi",
      "japanese": "Tawara Gaeshi",
      "translation": "Rice-bale reversal",
      "literal": "tawara (rice bale) + gaeshi (reversal)",
      "category": "nage",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "From a body lock, sit down and roll backwards, pulling uke over you like a rice bale, then turn into the pin.",
      "key_points": [
        "Take a body lock with both arms and pull uke tight against your chest.",
        "Sit down under uke's centre and roll backwards, keeping the lock closed.",
        "Pull uke over you like a rice bale, with their weight rolling over your chest.",
        "Turn into the pin as uke lands and keep your hips underneath theirs."
      ],
      "mistakes": [
        "Falling straight back instead of sitting under uke's centre.",
        "Losing the body lock on the roll, so uke lands on their feet.",
        "Landing on uke with your weight instead of rolling them over."
      ],
      "source": {
        "title": "俵返 / Tawara-gaeshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=TmTWgrmViZc",
        "start": 9
      },
      "hero": 2,
      "order": 168,
      "frames": [
        {
          "src": "cards/nage.tawara-gaeshi/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/nage.tawara-gaeshi/02.jpg",
          "phase": "Sit",
          "source_time": 20
        },
        {
          "src": "cards/nage.tawara-gaeshi/03.jpg",
          "phase": "Roll",
          "source_time": 33
        },
        {
          "src": "cards/nage.tawara-gaeshi/04.jpg",
          "phase": "Landing",
          "source_time": 50
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Inversión del fardo de arroz",
      "literal_es": "tawara (fardo de arroz) + gaeshi (inversión)",
      "cue_es": "Desde un abrazo, siéntate y rueda hacia atrás, tirando de uke sobre ti como un fardo de arroz, y gira al control.",
      "key_points_es": [
        "Toma un abrazo con los dos brazos y pega a uke bien contra tu pecho.",
        "Siéntate bajo el centro de uke y rueda hacia atrás sin abrir el abrazo.",
        "Tira de uke sobre ti como un fardo de arroz, con su peso rodando por tu pecho.",
        "Gira al control cuando uke aterrice y mantén tu cadera bajo la suya."
      ],
      "mistakes_es": [
        "Caer recto hacia atrás en vez de sentarte bajo el centro de uke.",
        "Soltar el abrazo durante la rueda, con lo que uke aterriza de pie.",
        "Caer sobre uke con tu peso en vez de girarlo por encima."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "nage.ude-kime-nage",
      "japanese": "Ude Kime Nage",
      "translation": "Arm-locking throw",
      "literal": "ude (arm) + kime (decision / lock) + nage (throw)",
      "category": "nage",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Control the arm, lock the elbow and project uke over the locked arm, keeping the pressure slow and the grip secure.",
      "key_points": [
        "Control uke's wrist and elbow and pin the arm to your chest before the lock.",
        "Turn the elbow against its natural line and let the lock carry uke into the throw.",
        "Apply the pressure slowly and keep the wrist pinned through the projection.",
        "Release on the first tap and follow uke down; never crank to finish."
      ],
      "mistakes": [
        "Jerking the elbow instead of turning it slowly against the line.",
        "Losing the wrist control halfway through the projection.",
        "Forcing the throw with the arms when the lock is already set."
      ],
      "source": {
        "title": "Mushin ryu Ju jitsu: Katate dori, Ude kime nage",
        "channel": "Dojo Online, apprendre le ju jitsu",
        "url": "https://www.youtube.com/watch?v=q1Qrdsewj08",
        "start": 96,
        "note": "Mushin ryu Ju Jitsu demonstration. The three frames are one repetition (grip, throw, landing) around 1:36, clear of the site banner further on. The throw is Aikido-shaped; the RFEJYDA execution needs an instructor's sign-off.",
        "status": "review"
      },
      "hero": 2,
      "order": 169,
      "frames": [
        {
          "src": "cards/nage.ude-kime-nage/01.jpg",
          "phase": "Grip",
          "source_time": 96
        },
        {
          "src": "cards/nage.ude-kime-nage/02.jpg",
          "phase": "Throw",
          "source_time": 100
        },
        {
          "src": "cards/nage.ude-kime-nage/03.jpg",
          "phase": "Finish",
          "source_time": 102.5
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Proyección con luxación de brazo",
      "literal_es": "ude (brazo) + kime (decisión / luxación) + nage (proyección)",
      "cue_es": "Controla el brazo, bloquea el codo y proyecta a uke sobre el brazo bloqueado, manteniendo la presión despacio y el agarre seguro.",
      "key_points_es": [
        "Controla la muñeca y el codo de uke y fija el brazo contra tu pecho antes de la luxación.",
        "Gira el codo contra su línea natural y deja que la luxación lleve a uke a la proyección.",
        "Aplica la presión despacio y mantén la muñeca fijada durante toda la proyección.",
        "Suelta con la primera palmada y acompaña a uke al suelo; nunca fuerces para rematar."
      ],
      "mistakes_es": [
        "Dar tirones al codo en vez de girarlo despacio contra la línea.",
        "Perder el control de la muñeca a mitad de la proyección.",
        "Forzar la proyección con los brazos cuando la luxación ya está puesta."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "nage.juji-garami",
      "japanese": "Juji Garami",
      "translation": "Cross entanglement",
      "literal": "juji (cross) + garami (entanglement)",
      "category": "nage",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Trap uke's arm across the body and entangle it, turning them over the crossed arm. It is not the Kodokan Juji Gatame already in the atlas.",
      "key_points": [
        "Cross uke's arm over your chest and trap it with your head or shoulder.",
        "Entangle the arm with both hands so the shoulder is locked, not the elbow.",
        "Turn uke over the crossed arm with your body; do not crank the shoulder.",
        "Release on the tap; this is a shoulder entanglement, not the juji gatame armbar."
      ],
      "mistakes": [
        "Confusing it with Juji Gatame, which attacks the elbow from the other side.",
        "Cranking the shoulder instead of turning uke over the crossed arm.",
        "Losing the cross, so uke pulls the arm back to their chest."
      ],
      "source": {
        "title": "JUJI GARAMI",
        "channel": "MARIA MERINO FERNÁNDEZ",
        "url": "https://www.youtube.com/watch?v=f5f_aiL2w3c",
        "start": 6
      },
      "hero": 2,
      "order": 170,
      "frames": [
        {
          "src": "cards/nage.juji-garami/01.jpg",
          "phase": "Grip",
          "source_time": 6
        },
        {
          "src": "cards/nage.juji-garami/02.jpg",
          "phase": "Cross",
          "source_time": 13
        },
        {
          "src": "cards/nage.juji-garami/03.jpg",
          "phase": "Turn",
          "source_time": 21
        },
        {
          "src": "cards/nage.juji-garami/04.jpg",
          "phase": "Control",
          "source_time": 29
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Enredo en cruz",
      "literal_es": "juji (cruz) + garami (enredo)",
      "cue_es": "Atrapa el brazo de uke cruzado sobre el cuerpo y enrédalo, girándolo sobre el brazo cruzado. No es el Juji Gatame del Kodokan que ya está en el atlas.",
      "key_points_es": [
        "Cruza el brazo de uke sobre tu pecho y atrápalo con la cabeza o el hombro.",
        "Enreda el brazo con las dos manos para cargar el hombro y no el codo.",
        "Gira a uke sobre el brazo cruzado con el cuerpo; no fuerces el hombro.",
        "Suelta con la palmada; esto no es la luxación de brazo juji gatame del Kodokan."
      ],
      "mistakes_es": [
        "Confundirlo con Juji Gatame, que ataca el codo desde el otro lado.",
        "Forzar el hombro en vez de girar a uke sobre el brazo cruzado.",
        "Perder la cruz, con lo que uke devuelve el brazo a su pecho."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "shime.sode-guruma-jime",
      "japanese": "Sode Guruma Jime",
      "translation": "Sleeve wheel choke",
      "literal": "sode (sleeve) + guruma (wheel) + jime (choke)",
      "category": "shime",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Feed uke's sleeve across the neck, grip it with the other hand and spin behind, closing the sleeve like a wheel.",
      "key_points": [
        "Feed uke's sleeve across the side of the neck, palm up, with the edge on the artery.",
        "Grip the sleeve with the other hand behind uke's neck and spin behind them.",
        "Close the elbows to your chest and let your back and hips tighten the sleeve.",
        "Release the instant uke taps and keep the sleeve off the windpipe at all times."
      ],
      "mistakes": [
        "Sleeve over the windpipe instead of the sides of the neck.",
        "No spin behind uke, so the sleeve never closes.",
        "Loose elbows, which leave the sleeve slack and the choke ineffective."
      ],
      "source": {
        "title": "袖車絞 / Sode-guruma-jime",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=E3nvQzClcAU",
        "start": 9
      },
      "hero": 2,
      "order": 171,
      "frames": [
        {
          "src": "cards/shime.sode-guruma-jime/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/shime.sode-guruma-jime/02.jpg",
          "phase": "Feed sleeve",
          "source_time": 22
        },
        {
          "src": "cards/shime.sode-guruma-jime/03.jpg",
          "phase": "Choke",
          "source_time": 38
        },
        {
          "src": "cards/shime.sode-guruma-jime/04.jpg",
          "phase": "Release",
          "source_time": 58
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Estrangulación de rueda con manga",
      "literal_es": "sode (manga) + guruma (rueda) + jime (estrangulación)",
      "cue_es": "Pasa la manga de uke por el cuello, agárrala con la otra mano y gira por detrás, cerrando la manga como una rueda.",
      "key_points_es": [
        "Pasa la manga de uke por el lado del cuello, con la palma arriba y el borde en la arteria.",
        "Agarra la manga con la otra mano detrás del cuello de uke y gira por detrás.",
        "Cierra los codos al pecho y deja que espalda y cadera aprieten la manga.",
        "Suelta en el instante en que uke palmee; mantén la manga fuera de la tráquea."
      ],
      "mistakes_es": [
        "Manga sobre la tráquea en vez de a los lados del cuello.",
        "Sin girar por detrás de uke, con lo que la manga nunca cierra.",
        "Codos sueltos, que dejan la manga floja y la estrangulación sin efecto."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "shime",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "shime.ryote-jime",
      "japanese": "Ryote Jime",
      "translation": "Two-hand choke",
      "literal": "ryote (both hands) + jime (choke)",
      "category": "shime",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "From the front, take both collars with the hands and close the choke by bringing the elbows down and the weight forward.",
      "key_points": [
        "Take both collars with the hands, four fingers inside and the palms facing you.",
        "Bring both elbows down to your ribs and drive your weight forward through the chest.",
        "Keep uke's hips controlled with your legs so they cannot turn into you.",
        "Release on the tap and never press the windpipe; work both sides of the neck."
      ],
      "mistakes": [
        "Pressing the windpipe instead of closing the sides of the neck.",
        "Elbows wide, which spends the pressure on your own shoulders.",
        "No control of uke's hips, so they turn in and relieve the choke."
      ],
      "source": {
        "title": "Ryote Jime || Two Hand Choke",
        "channel": "The Judo Way of Life",
        "url": "https://www.youtube.com/watch?v=0a1Q4Vp37QA",
        "start": 8
      },
      "hero": 2,
      "order": 172,
      "frames": [
        {
          "src": "cards/shime.ryote-jime/01.jpg",
          "phase": "Grip",
          "source_time": 8
        },
        {
          "src": "cards/shime.ryote-jime/02.jpg",
          "phase": "Set",
          "source_time": 20
        },
        {
          "src": "cards/shime.ryote-jime/03.jpg",
          "phase": "Choke",
          "source_time": 35
        },
        {
          "src": "cards/shime.ryote-jime/04.jpg",
          "phase": "Release",
          "source_time": 55
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Estrangulación con las dos manos",
      "literal_es": "ryote (ambas manos) + jime (estrangulación)",
      "cue_es": "Desde delante, toma las dos solapas con las manos y cierra la estrangulación bajando los codos y llevando el peso adelante.",
      "key_points_es": [
        "Toma las dos solapas con las manos, cuatro dedos dentro y las palmas hacia ti.",
        "Baja los dos codos a las costillas y lleva el peso adelante a través del pecho.",
        "Controla la cadera de uke con las piernas para que no gire hacia ti.",
        "Suelta con la palmada y nunca presiones la tráquea; trabaja los dos lados del cuello."
      ],
      "mistakes_es": [
        "Presionar la tráquea en vez de cerrar los lados del cuello.",
        "Codos abiertos, con lo que la presión se gasta en tus hombros.",
        "Sin control de la cadera de uke, que gira y alivia la estrangulación."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "shime",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "shime.sankaku-jime",
      "japanese": "Sankaku Jime",
      "translation": "Triangle choke",
      "literal": "sankaku (triangle) + jime (choke)",
      "category": "shime",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Lock one leg over the other around uke's neck and one arm, close the triangle and tighten with the hips.",
      "key_points": [
        "Lock one leg over the other around uke's neck with one arm inside the triangle.",
        "Cross the ankles behind the knee and squeeze the knees together, not the feet.",
        "Tighten with the hips and pull uke's head down, keeping the trapped arm across.",
        "Release on the tap; check the neck is between the legs, not the windpipe alone."
      ],
      "mistakes": [
        "Both arms inside the triangle, which leaves no neck to squeeze.",
        "A loose ankle lock, so the triangle opens under pressure.",
        "Pulling with the legs only and leaving the hips flat."
      ],
      "source": {
        "title": "三角絞 / Sankaku-jime",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=lq1CUBRAm7s",
        "start": 9
      },
      "hero": 2,
      "order": 173,
      "frames": [
        {
          "src": "cards/shime.sankaku-jime/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/shime.sankaku-jime/02.jpg",
          "phase": "Triangle",
          "source_time": 22
        },
        {
          "src": "cards/shime.sankaku-jime/03.jpg",
          "phase": "Choke",
          "source_time": 36
        },
        {
          "src": "cards/shime.sankaku-jime/04.jpg",
          "phase": "Release",
          "source_time": 50
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Estrangulación en triángulo",
      "literal_es": "sankaku (triángulo) + jime (estrangulación)",
      "cue_es": "Cierra una pierna sobre la otra alrededor del cuello y un brazo de uke, cierra el triángulo y aprieta con la cadera.",
      "key_points_es": [
        "Cierra una pierna sobre la otra alrededor del cuello de uke, con un brazo dentro.",
        "Cruza los tobillos detrás de la rodilla y aprieta las rodillas entre sí, no los pies.",
        "Aprieta con la cadera y baja la cabeza de uke, manteniendo el brazo atrapado cruzado.",
        "Suelta con la palmada; comprueba que el cuello está entre las piernas, no solo la tráquea."
      ],
      "mistakes_es": [
        "Los dos brazos dentro del triángulo, con lo que no queda cuello que apretar.",
        "Tobillo mal cerrado, con lo que el triángulo se abre bajo presión.",
        "Tirar solo con las piernas y dejar la cadera plana."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "shime",
      "examinedAt": [
        "dan4"
      ]
    },
    {
      "id": "kata.ne-jitsu-no-kata",
      "japanese": "Ne Jitsu no Kata",
      "translation": "Form of ground work",
      "literal": "ne (ground) + jitsu (art) + no (of) + kata (form)",
      "category": "kata",
      "grade": "4th dan",
      "belt": "Black",
      "kind": "form",
      "cue": "The fourth-dan ground form. The 2022 PDF names it but does not enumerate its steps, so the sequence below is transcribed from the credited RFEJYDA demonstration by María Merino and Francisco Javier García.",
      "key_points": [
        "Ground work: turns, pins, locks and chokes, linked without a pause between them.",
        "The sequence is a transcription of the credited demonstration, not a PDF list.",
        "Practise with a qualified instructor and keep every lock and choke controlled.",
        "Release on the first tap and reset your position before the next turn."
      ],
      "mistakes": [
        "Treating the transcription as the only official order of the form.",
        "Rushing the turns, so the pins and locks land without control.",
        "Holding a lock or choke after the tap."
      ],
      "source": {
        "title": "Ne Jitsu No Kata",
        "channel": "Jiu-Jitsu (España)",
        "url": "https://www.youtube.com/watch?v=EpmofTnAXxE",
        "start": 30
      },
      "hero": 1,
      "order": 174,
      "frames": [
        {
          "src": "cards/kata.ne-jitsu-no-kata/01.jpg",
          "phase": "1 · Uke face down → Tori takes the back",
          "phase_es": "1 · Uke boca abajo → Tori toma la espalda",
          "source_time": 34,
          "step": 1
        },
        {
          "src": "cards/kata.ne-jitsu-no-kata/02.jpg",
          "phase": "2 · Uke turns → Tori follows the arm",
          "phase_es": "2 · Uke gira → Tori le sigue el brazo",
          "source_time": 118,
          "step": 2
        },
        {
          "src": "cards/kata.ne-jitsu-no-kata/03.jpg",
          "phase": "3 · Uke defends → Tori switches to the choke",
          "phase_es": "3 · Uke defiende → Tori cambia a la estrangulación",
          "source_time": 120,
          "step": 3
        },
        {
          "src": "cards/kata.ne-jitsu-no-kata/04.jpg",
          "phase": "4 · Uke rolls → Tori takes the pin",
          "phase_es": "4 · Uke rueda → Tori toma la inmovilización",
          "source_time": 164,
          "step": 4
        },
        {
          "src": "cards/kata.ne-jitsu-no-kata/05.jpg",
          "phase": "5 · Uke bridges → Tori changes the pin",
          "phase_es": "5 · Uke hace puente → Tori cambia la inmovilización",
          "source_time": 168,
          "step": 5
        },
        {
          "src": "cards/kata.ne-jitsu-no-kata/06.jpg",
          "phase": "6 · Uke sits up → Tori takes the back",
          "phase_es": "6 · Uke se incorpora → Tori toma la espalda",
          "source_time": 206,
          "step": 6
        },
        {
          "src": "cards/kata.ne-jitsu-no-kata/07.jpg",
          "phase": "7 · Uke stands → Tori turns them down",
          "phase_es": "7 · Uke se pone de pie → Tori lo derriba",
          "source_time": 224,
          "step": 7
        },
        {
          "src": "cards/kata.ne-jitsu-no-kata/08.jpg",
          "phase": "8 · Uke face down → Tori closes the control",
          "phase_es": "8 · Uke boca abajo → Tori cierra el control",
          "source_time": 230,
          "step": 8
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan4",
      "translation_es": "Kata de trabajo en el suelo",
      "literal_es": "ne (suelo) + jitsu (arte) + no (de) + kata (forma)",
      "cue_es": "La kata de suelo del cuarto dan. El PDF de 2022 la nombra pero no enumera sus pasos, así que la secuencia siguiente está transcrita de la demostración acreditada de la RFEJYDA por María Merino y Francisco Javier García.",
      "key_points_es": [
        "Trabajo de suelo: giros, controles, luxaciones y estrangulaciones, enlazados sin pausa.",
        "La secuencia es una transcripción de la demostración acreditada, no una lista del PDF.",
        "Practica con un instructor cualificado y mantén controladas todas las luxaciones.",
        "Suelta con la primera palmada y reajusta la posición antes del siguiente giro."
      ],
      "mistakes_es": [
        "Tomar la transcripción como el único orden oficial de la forma.",
        "Correr los giros, con lo que controles y luxaciones llegan sin dominio.",
        "Mantener una luxación o estrangulación después de la palmada."
      ],
      "frames_ok": "review",
      "syllabusGroup": "kata",
      "examinedAt": [
        "dan4"
      ],
      "sequence": [
        {
          "n": 1,
          "attack": "Uke face down",
          "attack_es": "Uke boca abajo",
          "defence": "Tori takes the back and controls the collar",
          "defence_es": "Tori toma la espalda y controla la solapa"
        },
        {
          "n": 2,
          "attack": "Uke turns to the side",
          "attack_es": "Uke gira de lado",
          "defence": "Tori follows and takes the arm",
          "defence_es": "Tori le sigue y le toma el brazo"
        },
        {
          "n": 3,
          "attack": "Uke defends the arm",
          "attack_es": "Uke defiende el brazo",
          "defence": "Tori switches to the choke",
          "defence_es": "Tori cambia a la estrangulación"
        },
        {
          "n": 4,
          "attack": "Uke rolls away",
          "attack_es": "Uke rueda para escapar",
          "defence": "Tori takes the pin",
          "defence_es": "Tori toma la inmovilización"
        },
        {
          "n": 5,
          "attack": "Uke bridges",
          "attack_es": "Uke hace puente",
          "defence": "Tori changes the pin",
          "defence_es": "Tori cambia la inmovilización"
        },
        {
          "n": 6,
          "attack": "Uke sits up",
          "attack_es": "Uke se incorpora",
          "defence": "Tori takes the back again",
          "defence_es": "Tori vuelve a tomar la espalda"
        },
        {
          "n": 7,
          "attack": "Uke stands",
          "attack_es": "Uke se pone de pie",
          "defence": "Tori takes the leg and turns them down",
          "defence_es": "Tori le toma la pierna y lo derriba"
        },
        {
          "n": 8,
          "attack": "Uke face down again",
          "attack_es": "Uke boca abajo de nuevo",
          "defence": "Tori closes the final control",
          "defence_es": "Tori cierra el control final"
        }
      ],
      "parts": []
    },
    {
      "id": "atemi.yama-tsuki",
      "japanese": "Yama Tsuki",
      "translation": "Mountain thrust",
      "literal": "yama (mountain) + tsuki (thrust)",
      "category": "atemi",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "A two-level thrust: one hand high, one hand low, shaped like a mountain, driven into uke's centre inside free work.",
      "key_points": [
        "Shape the strike like a mountain: one hand high at the face, one low at the ribs.",
        "Drive both hands from the legs and hips so they land at the same moment.",
        "Keep the chin down and the shoulders over your centre as you step in.",
        "Recover both hands to guard on the same line before the next action."
      ],
      "mistakes": [
        "Separating the hands in time, so the high and low strikes arrive one after the other.",
        "Leaning the torso in and putting your weight past your feet.",
        "Dropping the guard as the hands extend."
      ],
      "source": {
        "title": "Yama Tsuki - Mountain Punch",
        "channel": "Blind Sensei",
        "url": "https://www.youtube.com/watch?v=pBwGNKzYJcg",
        "start": 34
      },
      "hero": 2,
      "order": 175,
      "frames": [
        {
          "src": "cards/atemi.yama-tsuki/01.jpg",
          "phase": "Chamber",
          "source_time": 34
        },
        {
          "src": "cards/atemi.yama-tsuki/02.jpg",
          "phase": "Thrust",
          "source_time": 36.8
        },
        {
          "src": "cards/atemi.yama-tsuki/03.jpg",
          "phase": "Recover",
          "source_time": 39.2
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Golpe de montaña",
      "literal_es": "yama (montaña) + tsuki (golpe)",
      "cue_es": "Un empuje a dos niveles: una mano arriba y otra abajo, en forma de montaña, clavado en el centro de uke dentro del trabajo libre.",
      "key_points_es": [
        "Forma el golpe como una montaña: una mano alta a la cara y otra baja a las costillas.",
        "Impulsa las dos manos desde piernas y cadera para que lleguen al mismo tiempo.",
        "Mantén la barbilla baja y los hombros alineados sobre tu centro al entrar.",
        "Recupera las dos manos a la guardia por la misma línea antes de la siguiente acción."
      ],
      "mistakes_es": [
        "Separar las manos en el tiempo, con lo que los golpes alto y bajo llegan uno tras otro.",
        "Echar el torso adelante y pasar el peso más allá de los pies.",
        "Bajar la guardia cuando las manos se extienden."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "atemi",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "uke.kakete",
      "japanese": "Kakete",
      "translation": "Hooking reception",
      "literal": "kakete (hooking hand)",
      "category": "uke",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Hook the attacking arm or leg with the hand and redirect it, rather than meeting it head-on.",
      "key_points": [
        "Hook the attacking arm or leg with the hand and draw it across your centre.",
        "Keep the elbow close to your ribs so the hook has a frame behind it.",
        "Redirect the attack to one side instead of meeting it head-on with force.",
        "Return the hand to guard and reset your stance after the redirection."
      ],
      "mistakes": [
        "Reaching for the attack with a straight arm, which lets uke grab it.",
        "Losing the hook halfway, so the attack continues through your centre.",
        "Keeping a straight arm and no elbow frame behind the hook."
      ],
      "source": {
        "title": "04 - Examenes Judo y Jiu-Jitsu Julio 2017 - Manolo Ruiz 5º Dan",
        "channel": "Juan Mayoral Jiu-Jitsu",
        "url": "https://www.youtube.com/watch?v=rsJ1KIFCjOo",
        "start": 212
      },
      "hero": 2,
      "order": 176,
      "frames": [
        {
          "src": "cards/uke.kakete/01.jpg",
          "phase": "Attack",
          "source_time": 212
        },
        {
          "src": "cards/uke.kakete/02.jpg",
          "phase": "Hook",
          "source_time": 226
        },
        {
          "src": "cards/uke.kakete/03.jpg",
          "phase": "Return",
          "source_time": 238
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Recepción con gancho",
      "literal_es": "kakete (mano que engancha)",
      "cue_es": "Engancha el brazo o la pierna que ataca con la mano y redirígelo, en vez de recibirlo de frente.",
      "key_points_es": [
        "Engancha el brazo o la pierna que ataca con la mano y llévalo a través de tu centro.",
        "Mantén el codo cerca de las costillas para que el gancho tenga estructura detrás.",
        "Redirige el ataque hacia un lado en vez de recibirlo de frente con fuerza.",
        "Vuelve con la mano a la guardia y reajusta la postura tras la redirección."
      ],
      "mistakes_es": [
        "Ir a por el ataque con el brazo recto, que permite a uke agarrarlo.",
        "Perder el gancho a medio camino, con lo que el ataque sigue por tu centro.",
        "Mantener el brazo recto y sin estructura de codo detrás del gancho."
      ],
      "frames_ok": "review",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "uke.kuzure-ashi-bo-uke",
      "japanese": "Kuzure Ashibo Uke",
      "translation": "Modified leg-staff block",
      "literal": "kuzure (modified) + ashi (leg) + bo (staff) + uke (block)",
      "category": "uke",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "The modified version of Ashi Bo Uke: the shin is the bar, but the angle and the receiving line change. Compare it with the kyu Ashi Bo Uke.",
      "key_points": [
        "Keep the shin as the bar of the block, with the knee bent and the foot flexed.",
        "Change the angle of the shin to the receiving line; only the angle is modified.",
        "Keep the standing leg strong and the hands in guard as the shin takes the attack.",
        "Return the leg to your stance and recover the guard once the block is done."
      ],
      "mistakes": [
        "Using the knee instead of the shin as the blocking bar.",
        "Losing the base on the standing leg as the shin lifts.",
        "Confusing it with the kyu Ashi Bo Uke and blocking on the same line."
      ],
      "source": {
        "title": "04 - Examenes Judo y Jiu-Jitsu Julio 2017 - Manolo Ruiz 5º Dan",
        "channel": "Juan Mayoral Jiu-Jitsu",
        "url": "https://www.youtube.com/watch?v=rsJ1KIFCjOo",
        "start": 246
      },
      "hero": 2,
      "order": 177,
      "frames": [
        {
          "src": "cards/uke.kuzure-ashi-bo-uke/01.jpg",
          "phase": "Attack",
          "source_time": 246
        },
        {
          "src": "cards/uke.kuzure-ashi-bo-uke/02.jpg",
          "phase": "Block",
          "source_time": 258
        },
        {
          "src": "cards/uke.kuzure-ashi-bo-uke/03.jpg",
          "phase": "Return",
          "source_time": 268
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Bloqueo modificado de pierna y barra",
      "literal_es": "kuzure (modificado) + ashi (pierna) + bo (barra) + uke (bloqueo)",
      "cue_es": "La versión modificada de Ashi Bo Uke: la espinilla es la barra, pero cambian el ángulo y la línea de recepción. Compárala con el Ashi Bo Uke de kyu.",
      "key_points_es": [
        "Mantén la espinilla como barra del bloqueo, con la rodilla flexionada y el pie flexado.",
        "Cambia el ángulo de la espinilla a la línea de recepción; solo se modifica el ángulo.",
        "Mantén firme la pierna de apoyo y las manos en guardia mientras la espinilla recibe.",
        "Devuelve la pierna a la postura y recupera la guardia tras el bloqueo."
      ],
      "mistakes_es": [
        "Usar la rodilla en vez de la espinilla como barra de bloqueo.",
        "Perder la base de la pierna de apoyo al levantar la espinilla.",
        "Confundirlo con el Ashi Bo Uke de kyu y bloquear en la misma línea."
      ],
      "frames_ok": "review",
      "syllabusGroup": "uke",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "nage.yama-arashi",
      "japanese": "Yama Arashi",
      "translation": "Mountain storm",
      "literal": "yama (mountain) + arashi (storm)",
      "category": "nage",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "High collar and sleeve grip, pull uke onto the toes and sweep both legs from under them like a storm.",
      "key_points": [
        "Take a high collar and sleeve grip and pull uke up onto their toes.",
        "Turn in and sweep both of uke's legs from under them with your near leg.",
        "Keep uke close to your body and your knees bent all through the sweep.",
        "Control the landing with the grips and stay balanced over your own feet."
      ],
      "mistakes": [
        "Sweeping one leg only, which leaves uke standing on the other.",
        "Pulling down instead of up, so uke's weight never leaves the mat.",
        "Losing the high grip on the turn, which kills the sweep."
      ],
      "source": {
        "title": "山嵐 / Yama-arashi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=MGlyKmSuzdc",
        "start": 10
      },
      "hero": 2,
      "order": 178,
      "frames": [
        {
          "src": "cards/nage.yama-arashi/01.jpg",
          "phase": "Grip",
          "source_time": 10
        },
        {
          "src": "cards/nage.yama-arashi/02.jpg",
          "phase": "Pull",
          "source_time": 23
        },
        {
          "src": "cards/nage.yama-arashi/03.jpg",
          "phase": "Sweep",
          "source_time": 39
        },
        {
          "src": "cards/nage.yama-arashi/04.jpg",
          "phase": "Landing",
          "source_time": 60
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Tormenta de montaña",
      "literal_es": "yama (montaña) + arashi (tormenta)",
      "cue_es": "Agarre alto de solapa y manga, tira de uke sobre las puntas de los pies y barre ambas piernas bajo él como una tormenta.",
      "key_points_es": [
        "Agarra alto solapa y manga y tira de uke hacia arriba, sobre las puntas de los pies.",
        "Gira y barre las dos piernas de uke con tu pierna cercana a ras de tatami.",
        "Mantén a uke cerca de tu cuerpo y las rodillas flexionadas durante el barrido.",
        "Controla la caída con los agarres y mantén el equilibrio sobre tus pies."
      ],
      "mistakes_es": [
        "Barrer solo una pierna, con lo que uke se queda de pie sobre la otra.",
        "Tirar hacia abajo en vez de hacia arriba, con lo que el peso no deja el tatami.",
        "Soltar el agarre alto al girar, que mata el barrido."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "nage.daki-wakare",
      "japanese": "Daki Wakare",
      "translation": "Embrace separation",
      "literal": "daki (embrace) + wakare (separation)",
      "category": "nage",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "From a bear hug, lift uke and throw them away from you, separating the embrace as they land.",
      "key_points": [
        "From the bear hug, break uke's grip on your arms before you start the lift.",
        "Lift with the legs and hips, pulling uke up and tight into your chest.",
        "Throw uke away from you, not straight down, so their body clears yours.",
        "Control the landing with the grip you keep and step back to your guard."
      ],
      "mistakes": [
        "Lifting with the back instead of the legs and hips.",
        "Throwing straight down, so uke lands on your feet.",
        "Losing the grip too early and letting uke land on their head."
      ],
      "source": {
        "title": "抱分 / Daki-wakare",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=Hr0cOMGBDYo",
        "start": 9
      },
      "hero": 2,
      "order": 179,
      "frames": [
        {
          "src": "cards/nage.daki-wakare/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/nage.daki-wakare/02.jpg",
          "phase": "Lift",
          "source_time": 21
        },
        {
          "src": "cards/nage.daki-wakare/03.jpg",
          "phase": "Throw",
          "source_time": 37
        },
        {
          "src": "cards/nage.daki-wakare/04.jpg",
          "phase": "Landing",
          "source_time": 58
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Separación del abrazo",
      "literal_es": "daki (abrazo) + wakare (separación)",
      "cue_es": "Desde un abrazo, levanta a uke y proyéctalo lejos, separando el abrazo al aterrizar.",
      "key_points_es": [
        "Desde el abrazo, rompe el agarre de uke en tus brazos antes de levantar.",
        "Levanta con piernas y cadera, atrayendo a uke arriba y contra tu pecho.",
        "Proyecta a uke lejos de ti, no recto hacia abajo, para que su cuerpo pase el tuyo.",
        "Controla la caída con el agarre que conservas y retrocede a la guardia."
      ],
      "mistakes_es": [
        "Levantar con la espalda en vez de con piernas y cadera.",
        "Proyectar recto hacia abajo, con lo que uke cae sobre tus pies.",
        "Soltar demasiado pronto y dejar que uke caiga sobre la cabeza."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "nage.hikikomi-gaeshi",
      "japanese": "Hikikomi Gaeshi",
      "translation": "Pulling-in reversal",
      "literal": "hikikomi (pull in) + gaeshi (reversal)",
      "category": "nage",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Pull uke down and into you, sit back and roll them over as they follow, turning the pull into a reversal.",
      "key_points": [
        "Pull uke's weight down and onto you with the collar and sleeve before you sit.",
        "Sit back and down under uke's centre while you keep both grips tight.",
        "Roll backwards and turn uke over you as they follow the pull down.",
        "Come up into the pin and keep control of uke's hips through the landing."
      ],
      "mistakes": [
        "Sitting before the pull, so uke stays upright and steps away.",
        "Falling straight back instead of rolling under uke's centre.",
        "Letting uke post a hand and stop the reversal."
      ],
      "source": {
        "title": "引込返 / Hikikomi-gaeshi",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=92zUYWBp5N8",
        "start": 9
      },
      "hero": 2,
      "order": 180,
      "frames": [
        {
          "src": "cards/nage.hikikomi-gaeshi/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/nage.hikikomi-gaeshi/02.jpg",
          "phase": "Pull",
          "source_time": 20
        },
        {
          "src": "cards/nage.hikikomi-gaeshi/03.jpg",
          "phase": "Roll",
          "source_time": 33
        },
        {
          "src": "cards/nage.hikikomi-gaeshi/04.jpg",
          "phase": "Landing",
          "source_time": 48
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Inversión de atracción",
      "literal_es": "hikikomi (atraer) + gaeshi (inversión)",
      "cue_es": "Tira de uke hacia abajo y hacia ti, siéntate atrás y gíralo cuando te siga, convirtiendo el tirón en inversión.",
      "key_points_es": [
        "Tira del peso de uke hacia abajo y hacia ti con solapa y manga antes de sentarte.",
        "Siéntate atrás y abajo bajo el centro de uke, manteniendo los agarres firmes.",
        "Rueda hacia atrás y gira a uke por encima de ti cuando sigue el tirón.",
        "Sube al control y mantén el dominio de la cadera de uke en el aterrizaje."
      ],
      "mistakes_es": [
        "Sentarte antes de tirar, con lo que uke sigue erguido y se aparta.",
        "Caer recto hacia atrás en vez de rodar bajo el centro de uke.",
        "Dejar que uke apoye una mano y frene la inversión."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "nage",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "katame.te-gatame",
      "japanese": "Te Gatame",
      "translation": "Hand lock",
      "literal": "te (hand) + gatame (control)",
      "category": "katame",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Control the hand and wrist, isolate the joint and bend it slowly against its natural line.",
      "key_points": [
        "Control the forearm and wrist with both hands before you bend the hand.",
        "Bend the hand against its natural line, slowly, with the wrist isolated.",
        "Use your body weight, not a jerk, to load the small joints of the hand.",
        "Release on the tap; the hand is fragile and takes very little pressure."
      ],
      "mistakes": [
        "Jerking the wrist instead of loading it with body weight.",
        "No forearm control, so uke pulls the hand free.",
        "Holding after the tap, which damages the small joints."
      ],
      "source": {
        "title": "腕挫手固 / Ude-hishigi-te-gatame",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=6DnvhY0tQVM",
        "start": 9
      },
      "hero": 2,
      "order": 181,
      "frames": [
        {
          "src": "cards/katame.te-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/katame.te-gatame/02.jpg",
          "phase": "Control",
          "source_time": 21
        },
        {
          "src": "cards/katame.te-gatame/03.jpg",
          "phase": "Lock",
          "source_time": 36
        },
        {
          "src": "cards/katame.te-gatame/04.jpg",
          "phase": "Release",
          "source_time": 52
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Luxación de mano",
      "literal_es": "te (mano) + gatame (control)",
      "cue_es": "Controla la mano y la muñeca, aísla la articulación y délobala despacio contra su línea natural.",
      "key_points_es": [
        "Controla el antebrazo y la muñeca con las dos manos antes de doblar la mano.",
        "Dobla la mano contra su línea natural, despacio y con la muñeca aislada.",
        "Usa el peso del cuerpo, no un tirón, para cargar las articulaciones de la mano.",
        "Suelta con la palmada; la mano es frágil y aguanta muy poca presión."
      ],
      "mistakes_es": [
        "Dar tirones a la muñeca en vez de cargarla con el peso del cuerpo.",
        "Sin control del antebrazo, con lo que uke saca la mano.",
        "Mantener después de la palmada, que daña las articulaciones pequeñas."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "katame.sankaku-gatame",
      "japanese": "Sankaku Gatame",
      "translation": "Triangle lock",
      "literal": "sankaku (triangle) + gatame (control)",
      "category": "katame",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "technique",
      "cue": "Triangle the arm and body, isolate the shoulder or elbow and control it with slow pressure.",
      "key_points": [
        "Triangle uke's arm and your body so the elbow or shoulder is isolated.",
        "Keep uke's shoulder controlled with your legs before you add pressure.",
        "Apply slow pressure with the hips and legs, not with a crank of the arms.",
        "Release on the tap; check which joint you are loading before you push."
      ],
      "mistakes": [
        "Cranking the shoulder instead of loading it with the legs.",
        "Losing the triangle, so uke pulls the arm out.",
        "Holding after the tap, which risks the shoulder joint."
      ],
      "source": {
        "title": "腕挫三角固 / Ude-hishigi-sankaku-gatame",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=WefAmW4azhk",
        "start": 9
      },
      "hero": 2,
      "order": 182,
      "frames": [
        {
          "src": "cards/katame.sankaku-gatame/01.jpg",
          "phase": "Grip",
          "source_time": 9
        },
        {
          "src": "cards/katame.sankaku-gatame/02.jpg",
          "phase": "Triangle",
          "source_time": 23
        },
        {
          "src": "cards/katame.sankaku-gatame/03.jpg",
          "phase": "Lock",
          "source_time": 41
        },
        {
          "src": "cards/katame.sankaku-gatame/04.jpg",
          "phase": "Release",
          "source_time": 61
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Luxación en triángulo",
      "literal_es": "sankaku (triángulo) + gatame (control)",
      "cue_es": "Forma un triángulo con el brazo y el cuerpo, aísla el hombro o el codo y contrólalo con presión lenta.",
      "key_points_es": [
        "Forma un triángulo con el brazo de uke y tu cuerpo para aislar el codo o el hombro.",
        "Controla el hombro de uke con las piernas antes de añadir cualquier presión.",
        "Aplica presión lenta con cadera y piernas, no con un tirón de brazos.",
        "Suelta con la palmada; comprueba qué articulación cargas antes de empujar."
      ],
      "mistakes_es": [
        "Forzar el hombro en vez de cargarlo con las piernas.",
        "Perder el triángulo, con lo que uke saca el brazo.",
        "Mantener después de la palmada, que arriesga la articulación del hombro."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "katame",
      "examinedAt": [
        "dan5"
      ]
    },
    {
      "id": "kata.kime-no-kata",
      "japanese": "Kime no Kata",
      "translation": "Form of decision",
      "literal": "kime (decision) + no (of) + kata (form)",
      "category": "kata",
      "grade": "5th dan",
      "belt": "Black",
      "kind": "form",
      "cue": "The complete Kodokan Kime no Kata: eight idori and twelve tachiai, required entire at 5th dan. It is not a choice and not a selection.",
      "key_points": [
        "Eight kneeling techniques and twelve standing ones, performed entire and in order.",
        "It is required complete at 5th dan, so there is no selection and no substitution.",
        "Includes dagger and sword attacks, always with wooden replicas and an instructor.",
        "Keep the etiquette and the distance between steps; the form is judged as a whole."
      ],
      "mistakes": [
        "Treating it as a selection and leaving steps out.",
        "Skipping the weapon steps because the replica feels awkward.",
        "Rushing the etiquette and the spacing between techniques."
      ],
      "source": {
        "title": "Kime-no-Kata (English ver.)",
        "channel": "KODOKAN",
        "url": "https://www.youtube.com/watch?v=1-YAOozPQNU",
        "start": 985,
        "noEmbed": true
      },
      "hero": 2,
      "order": 183,
      "frames": [
        {
          "src": "cards/kata.kime-no-kata/01.jpg",
          "phase": "1 · Ryote-dori (idori) → Kick to the stomach, waki-gatame on the left elbow",
          "phase_es": "1 · Ryote-dori (idori) → Patada al estómago y waki-gatame al codo izquierdo",
          "source_time": 985,
          "step": 1
        },
        {
          "src": "cards/kata.kime-no-kata/02.jpg",
          "phase": "3 · Suri-age (idori) → Kick to the abdomen, take uke down, hiza-gatame on the elbow",
          "phase_es": "3 · Suri-age (idori) → Patada al abdomen, derribo y hiza-gatame al codo",
          "source_time": 1075,
          "step": 3
        },
        {
          "src": "cards/kata.kime-no-kata/03.jpg",
          "phase": "5 · Ushiro-dori (idori) → Free the arms, seoi-nage, ushiro-kesa-gatame, strike to the groin",
          "phase_es": "5 · Ushiro-dori (idori) → Libra los brazos, seoi-nage, ushiro-kesa-gatame y golpe a la ingle",
          "source_time": 1165,
          "step": 5
        },
        {
          "src": "cards/kata.kime-no-kata/04.jpg",
          "phase": "7 · Kiri-komi (idori) → Capture the wrist, turn away, waki-gatame on the elbow",
          "phase_es": "7 · Kiri-komi (idori) → Atrapa la muñeca, gira y aplica waki-gatame al codo",
          "source_time": 1255,
          "step": 7
        },
        {
          "src": "cards/kata.kime-no-kata/05.jpg",
          "phase": "9 · Ryote-dori (tachiai) → Free the hands, kick to the groin, waki-gatame on the left elbow",
          "phase_es": "9 · Ryote-dori (tachiai) → Libra las manos, patada a la ingle y waki-gatame al codo izquierdo",
          "source_time": 1340,
          "step": 9
        },
        {
          "src": "cards/kata.kime-no-kata/06.jpg",
          "phase": "10 · Sode-tori (tachiai) → Turn uke, kick the knee, o-soto-gari",
          "phase_es": "10 · Sode-tori (tachiai) → Gira a uke, patada a la rodilla y o-soto-gari",
          "source_time": 1420,
          "step": 10
        },
        {
          "src": "cards/kata.kime-no-kata/07.jpg",
          "phase": "12 · Tsuki-age (tachiai) → Catch the wrist, turn in, waki-gatame on the right elbow",
          "phase_es": "12 · Tsuki-age (tachiai) → Atrapa la muñeca, gira y aplica waki-gatame al codo derecho",
          "source_time": 1510,
          "step": 12
        },
        {
          "src": "cards/kata.kime-no-kata/08.jpg",
          "phase": "14 · Yoko-uchi (tachiai) → Duck under the blow, okuri-eri-jime from behind",
          "phase_es": "14 · Yoko-uchi (tachiai) → Esquiva agachándose y aplica okuri-eri-jime por detrás",
          "source_time": 1600,
          "step": 14
        },
        {
          "src": "cards/kata.kime-no-kata/09.jpg",
          "phase": "16 · Ushiro-dori (tachiai) → Free the arms, seoi-nage, te-gatana to the brow",
          "phase_es": "16 · Ushiro-dori (tachiai) → Libra los brazos, seoi-nage y te-gatana a la frente",
          "source_time": 1700,
          "step": 16
        },
        {
          "src": "cards/kata.kime-no-kata/10.jpg",
          "phase": "18 · Kiri-komi (tachiai) → Seize the wrist, turn away, waki-gatame on the elbow",
          "phase_es": "18 · Kiri-komi (tachiai) → Sujeta la muñeca, gira y aplica waki-gatame al codo",
          "source_time": 1810,
          "step": 18
        },
        {
          "src": "cards/kata.kime-no-kata/11.jpg",
          "phase": "19 · Nuki-kake (tachiai) → Block the draw, step behind, kataha-jime",
          "phase_es": "19 · Nuki-kake (tachiai) → Bloquea el desenvaine, pasa por detrás y aplica kataha-jime",
          "source_time": 1920,
          "step": 19
        },
        {
          "src": "cards/kata.kime-no-kata/12.jpg",
          "phase": "20 · Kiri-oroshi (tachiai) → Step aside, seize the wrist, hara-gatame on the elbow",
          "phase_es": "20 · Kiri-oroshi (tachiai) → Da un paso lateral, sujeta la muñeca y aplica hara-gatame al codo",
          "source_time": 2020,
          "step": 20
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan5",
      "translation_es": "Kata de la decisión",
      "literal_es": "kime (decisión) + no (de) + kata (forma)",
      "cue_es": "La Kodokan Kime no Kata completa: ocho idori y doce tachiai, obligatoria entera en 5º dan. No es una elección ni una selección.",
      "key_points_es": [
        "Ocho técnicas de rodillas y doce de pie, ejecutadas enteras y en orden.",
        "Se pide completa en 5º dan, así que no hay selección ni sustitución.",
        "Incluye ataques de daga y espada, siempre con réplicas de madera y un instructor.",
        "Cuida el protocolo y la distancia entre pasos; la forma se juzga entera."
      ],
      "mistakes_es": [
        "Tratarla como una selección y dejar pasos fuera.",
        "Saltarse los pasos con arma porque la réplica resulta incómoda.",
        "Correr el protocolo y las distancias entre técnicas."
      ],
      "frames_ok": "review",
      "syllabusGroup": "kata",
      "examinedAt": [
        "dan5"
      ],
      "sequence": [
        {
          "n": 1,
          "attack": "Ryote-dori (idori)",
          "attack_es": "Ryote-dori (idori)",
          "defence": "Kick to the stomach, waki-gatame on the left elbow",
          "defence_es": "Patada al estómago y waki-gatame al codo izquierdo"
        },
        {
          "n": 2,
          "attack": "Tsukkake (idori)",
          "attack_es": "Tsukkake (idori)",
          "defence": "Strike between the eyebrows, hara-gatame on the right elbow",
          "defence_es": "Golpe entre las cejas y hara-gatame al codo derecho"
        },
        {
          "n": 3,
          "attack": "Suri-age (idori)",
          "attack_es": "Suri-age (idori)",
          "defence": "Kick to the abdomen, take uke down, hiza-gatame on the elbow",
          "defence_es": "Patada al abdomen, derribo y hiza-gatame al codo"
        },
        {
          "n": 4,
          "attack": "Yoko-uchi (idori)",
          "attack_es": "Yoko-uchi (idori)",
          "defence": "Duck under the blow, kata-gatame, elbow strike to the abdomen",
          "defence_es": "Esquiva agachándose, kata-gatame y golpe de codo al abdomen"
        },
        {
          "n": 5,
          "attack": "Ushiro-dori (idori)",
          "attack_es": "Ushiro-dori (idori)",
          "defence": "Free the arms, seoi-nage, ushiro-kesa-gatame, strike to the groin",
          "defence_es": "Libra los brazos, seoi-nage, ushiro-kesa-gatame y golpe a la ingle"
        },
        {
          "n": 6,
          "attack": "Tsukkomi (idori)",
          "attack_es": "Tsukkomi (idori)",
          "defence": "Evade the dagger, strike the brow, hara-gatame on the elbow",
          "defence_es": "Esquiva la daga, golpe a la frente y hara-gatame al codo"
        },
        {
          "n": 7,
          "attack": "Kiri-komi (idori)",
          "attack_es": "Kiri-komi (idori)",
          "defence": "Capture the wrist, turn away, waki-gatame on the elbow",
          "defence_es": "Atrapa la muñeca, gira y aplica waki-gatame al codo"
        },
        {
          "n": 8,
          "attack": "Yoko-tsuki (idori)",
          "attack_es": "Yoko-tsuki (idori)",
          "defence": "Evade the thrust, strike the brow, hara-gatame on the elbow",
          "defence_es": "Esquiva la estocada, golpe a la frente y hara-gatame al codo"
        },
        {
          "n": 9,
          "attack": "Ryote-dori (tachiai)",
          "attack_es": "Ryote-dori (tachiai)",
          "defence": "Free the hands, kick to the groin, waki-gatame on the left elbow",
          "defence_es": "Libra las manos, patada a la ingle y waki-gatame al codo izquierdo"
        },
        {
          "n": 10,
          "attack": "Sode-tori (tachiai)",
          "attack_es": "Sode-tori (tachiai)",
          "defence": "Turn uke, kick the knee, o-soto-gari",
          "defence_es": "Gira a uke, patada a la rodilla y o-soto-gari"
        },
        {
          "n": 11,
          "attack": "Tsukkake (tachiai)",
          "attack_es": "Tsukkake (tachiai)",
          "defence": "Evade, slip behind, hadaka-jime",
          "defence_es": "Esquiva, pasa por detrás y aplica hadaka-jime"
        },
        {
          "n": 12,
          "attack": "Tsuki-age (tachiai)",
          "attack_es": "Tsuki-age (tachiai)",
          "defence": "Catch the wrist, turn in, waki-gatame on the right elbow",
          "defence_es": "Atrapa la muñeca, gira y aplica waki-gatame al codo derecho"
        },
        {
          "n": 13,
          "attack": "Suri-age (tachiai)",
          "attack_es": "Suri-age (tachiai)",
          "defence": "Evade, strike the abdomen, uki-goshi",
          "defence_es": "Esquiva, golpe al abdomen y uki-goshi"
        },
        {
          "n": 14,
          "attack": "Yoko-uchi (tachiai)",
          "attack_es": "Yoko-uchi (tachiai)",
          "defence": "Duck under the blow, okuri-eri-jime from behind",
          "defence_es": "Esquiva agachándose y aplica okuri-eri-jime por detrás"
        },
        {
          "n": 15,
          "attack": "Ke-age (tachiai)",
          "attack_es": "Ke-age (tachiai)",
          "defence": "Catch the kicking ankle, counter-kick to the groin",
          "defence_es": "Atrapa el tobillo y contraataca con patada a la ingle"
        },
        {
          "n": 16,
          "attack": "Ushiro-dori (tachiai)",
          "attack_es": "Ushiro-dori (tachiai)",
          "defence": "Free the arms, seoi-nage, te-gatana to the brow",
          "defence_es": "Libra los brazos, seoi-nage y te-gatana a la frente"
        },
        {
          "n": 17,
          "attack": "Tsukkomi (tachiai)",
          "attack_es": "Tsukkomi (tachiai)",
          "defence": "Evade the dagger, strike the brow, hara-gatame on the elbow",
          "defence_es": "Esquiva la daga, golpe a la frente y hara-gatame al codo"
        },
        {
          "n": 18,
          "attack": "Kiri-komi (tachiai)",
          "attack_es": "Kiri-komi (tachiai)",
          "defence": "Seize the wrist, turn away, waki-gatame on the elbow",
          "defence_es": "Sujeta la muñeca, gira y aplica waki-gatame al codo"
        },
        {
          "n": 19,
          "attack": "Nuki-kake (tachiai)",
          "attack_es": "Nuki-kake (tachiai)",
          "defence": "Block the draw, step behind, kataha-jime",
          "defence_es": "Bloquea el desenvaine, pasa por detrás y aplica kataha-jime"
        },
        {
          "n": 20,
          "attack": "Kiri-oroshi (tachiai)",
          "attack_es": "Kiri-oroshi (tachiai)",
          "defence": "Step aside, seize the wrist, hara-gatame on the elbow",
          "defence_es": "Da un paso lateral, sujeta la muñeca y aplica hara-gatame al codo"
        }
      ],
      "parts": []
    },
    {
      "id": "kata.kodokan-goshin-jutsu-no-kata",
      "japanese": "Kodokan Goshin Jutsu no Kata",
      "translation": "Kodokan form of self-defence",
      "literal": "Kodokan (the Kodokan) + goshin (self-defence) + jutsu (art) + no (of) + kata (form)",
      "category": "kata",
      "grade": "6th dan",
      "belt": "Red and white",
      "kind": "form",
      "cue": "The complete Kodokan Goshin Jutsu no Kata: twelve unarmed techniques and nine weapon techniques, required entire at 6th dan. There are no new names at this grade.",
      "key_points": [
        "Twelve unarmed, nine weapon techniques.",
        "Required complete.",
        "Weapons are wooden replicas only.",
        "The grade has no new name cards."
      ],
      "mistakes": [
        "Treating the grade as a name list.",
        "Skipping the weapon section.",
        "Practising without an instructor."
      ],
      "source": {
        "title": "Kodokan Goshin jutsu - Kangeiko Kodokan 2024",
        "channel": "Secrets de Judokas",
        "url": "https://www.youtube.com/watch?v=2QGJ2d46HRE",
        "start": 50
      },
      "hero": 18,
      "order": 184,
      "frames": [
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/01.jpg",
          "phase": "1 · Ryote-dori → Free the arm, te-gatana to the temple, kote-hineri",
          "phase_es": "1 · Ryote-dori → Libra el brazo, te-gatana a la sien y kote-hineri",
          "source_time": 53,
          "step": 1
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/02.jpg",
          "phase": "2 · Hidari-eri-dori → Open the lapel, poke the eyes, kote-hineri, ude-gatame",
          "phase_es": "2 · Hidari-eri-dori → Abre la solapa, golpea los ojos, kote-hineri y ude-gatame",
          "source_time": 66,
          "step": 2
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/03.jpg",
          "phase": "3 · Migi-eri-dori → Uppercut to the chin, kote-gaeshi throw",
          "phase_es": "3 · Migi-eri-dori → Gancho al mentón y proyección con kote-gaeshi",
          "source_time": 84,
          "step": 3
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/04.jpg",
          "phase": "4 · Kataude-dori → Kick the knee, turn out, waki-gatame on the elbow",
          "phase_es": "4 · Kataude-dori → Patada a la rodilla, gira y waki-gatame al codo",
          "source_time": 96,
          "step": 4
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/05.jpg",
          "phase": "5 · Ushiro-eri-dori → Pivot free, punch the plexus, ude-gatame on the elbow",
          "phase_es": "5 · Ushiro-eri-dori → Gira para librarte, puñetazo al plexo y ude-gatame al codo",
          "source_time": 116,
          "step": 5
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/06.jpg",
          "phase": "6 · Ushiro-jime → Tuck the chin, slip under the arm, ude-gatame take down",
          "phase_es": "6 · Ushiro-jime → Mete el mentón, escapa bajo el brazo y derriba con ude-gatame",
          "source_time": 124,
          "step": 6
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/07.jpg",
          "phase": "7 · Kakae-dori → Heel to the instep, break the grip, throw by the elbow",
          "phase_es": "7 · Kakae-dori → Tacón al empeine, rompe el agarre y proyecta por el codo",
          "source_time": 147,
          "step": 7
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/08.jpg",
          "phase": "8 · Naname-uchi → Evade, uppercut to the chin, o-soto-otoshi",
          "phase_es": "8 · Naname-uchi → Esquiva, gancho al mentón y o-soto-otoshi",
          "source_time": 162,
          "step": 8
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/09.jpg",
          "phase": "9 · Ago-tsuki → Parry the uppercut, twist the wrist, throw to the left",
          "phase_es": "9 · Ago-tsuki → Desvía el gancho, gira la muñeca y proyecta a la izquierda",
          "source_time": 174,
          "step": 9
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/10.jpg",
          "phase": "10 · Ganmen-tsuki → Slip behind, strike the side, hadaka-jime",
          "phase_es": "10 · Ganmen-tsuki → Pasa por detrás, golpe al costado y hadaka-jime",
          "source_time": 192,
          "step": 10
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/11.jpg",
          "phase": "11 · Mae-geri → Catch the foot, lift and push uke down",
          "phase_es": "11 · Mae-geri → Atrapa el pie, levántalo y empuja a uke al suelo",
          "source_time": 204,
          "step": 11
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/12.jpg",
          "phase": "12 · Yoko-geri → Parry the kick, step behind, pull uke down",
          "phase_es": "12 · Yoko-geri → Desvía la patada, pasa por detrás y derriba tirando",
          "source_time": 222,
          "step": 12
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/13.jpg",
          "phase": "13 · Tsukkake → Control the elbow, strike the eyes, ude-gatame",
          "phase_es": "13 · Tsukkake → Controla el codo, golpe a los ojos y ude-gatame",
          "source_time": 241,
          "step": 13
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/14.jpg",
          "phase": "14 · Choku-tsuki → Evade, uppercut to the chin, waki-gatame on the elbow",
          "phase_es": "14 · Choku-tsuki → Esquiva, gancho al mentón y waki-gatame al codo",
          "source_time": 258,
          "step": 14
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/15.jpg",
          "phase": "15 · Naname-tsuki → Evade, kote-gaeshi throw, ude-gatame, disarm",
          "phase_es": "15 · Naname-tsuki → Esquiva, proyección con kote-gaeshi, ude-gatame y desarme",
          "source_time": 291,
          "step": 15
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/16.jpg",
          "phase": "16 · Furi-age → Close in, push the chin, o-soto-gari",
          "phase_es": "16 · Furi-age → Acércate, empuja el mentón y aplica o-soto-gari",
          "source_time": 315,
          "step": 16
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/17.jpg",
          "phase": "17 · Furi-oroshi → Evade, strike the face, seize the staff, throw back",
          "phase_es": "17 · Furi-oroshi → Esquiva, golpea la cara, sujeta el bastón y proyecta hacia atrás",
          "source_time": 342,
          "step": 17
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/18.jpg",
          "phase": "18 · Morote-tsuki → Sweep the staff aside, control the elbow, throw",
          "phase_es": "18 · Morote-tsuki → Desvía el bastón, controla el codo y proyecta",
          "source_time": 360,
          "step": 18
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/19.jpg",
          "phase": "19 · Shomen-zuke → Turn the hips, seize the barrel and wrist, disarm",
          "phase_es": "19 · Shomen-zuke → Gira la cadera, sujeta el cañón y la muñeca y desarma",
          "source_time": 384,
          "step": 19
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/20.jpg",
          "phase": "20 · Koshi-gamae → Turn the hips, seize the barrel, disarm, strike the face",
          "phase_es": "20 · Koshi-gamae → Gira la cadera, sujeta el cañón, desarma y golpea la cara",
          "source_time": 414,
          "step": 20
        },
        {
          "src": "cards/kata.kodokan-goshin-jutsu-no-kata/21.jpg",
          "phase": "21 · Haimen-zuke → Duck and pivot, seize the barrel, kote-gaeshi throw",
          "phase_es": "21 · Haimen-zuke → Agáchate y gira, sujeta el cañón y proyecta con kote-gaeshi",
          "source_time": 435,
          "step": 21
        }
      ],
      "views": 0,
      "common": 0,
      "grade_id": "dan6",
      "translation_es": "Kata de autodefensa del Kodokan",
      "literal_es": "Kodokan (el Kodokan) + goshin (autodefensa) + jutsu (arte) + no (de) + kata (forma)",
      "cue_es": "La Kodokan Goshin Jutsu no Kata completa: doce técnicas sin armas y nueve con armas, obligatoria entera en 6º dan. No hay nombres nuevos en este grado.",
      "key_points_es": [
        "Doce sin armas, nueve con armas.",
        "Se pide completa.",
        "Las armas son solo réplicas de madera.",
        "El grado no tiene fichas de nombres nuevos."
      ],
      "mistakes_es": [
        "Tratar el grado como una lista de nombres.",
        "Saltarse la sección de armas.",
        "Practicar sin instructor."
      ],
      "frames_ok": "ok",
      "syllabusGroup": "kata",
      "examinedAt": [
        "dan6"
      ],
      "sequence": [
        {
          "n": 1,
          "attack": "Ryote-dori",
          "attack_es": "Ryote-dori",
          "defence": "Free the arm, te-gatana to the temple, kote-hineri",
          "defence_es": "Libra el brazo, te-gatana a la sien y kote-hineri"
        },
        {
          "n": 2,
          "attack": "Hidari-eri-dori",
          "attack_es": "Hidari-eri-dori",
          "defence": "Open the lapel, poke the eyes, kote-hineri, ude-gatame",
          "defence_es": "Abre la solapa, golpe a los ojos, kote-hineri y ude-gatame"
        },
        {
          "n": 3,
          "attack": "Migi-eri-dori",
          "attack_es": "Migi-eri-dori",
          "defence": "Uppercut to the chin, kote-gaeshi throw",
          "defence_es": "Gancho al mentón y proyección con kote-gaeshi"
        },
        {
          "n": 4,
          "attack": "Kataude-dori",
          "attack_es": "Kataude-dori",
          "defence": "Kick the knee, turn out, waki-gatame on the elbow",
          "defence_es": "Patada a la rodilla, gira y aplica waki-gatame al codo"
        },
        {
          "n": 5,
          "attack": "Ushiro-eri-dori",
          "attack_es": "Ushiro-eri-dori",
          "defence": "Pivot free, punch the plexus, ude-gatame on the elbow",
          "defence_es": "Gira para librarte, puñetazo al plexo y ude-gatame al codo"
        },
        {
          "n": 6,
          "attack": "Ushiro-jime",
          "attack_es": "Ushiro-jime",
          "defence": "Tuck the chin, slip under the arm, ude-gatame take down",
          "defence_es": "Baja el mentón, pasa bajo el brazo y derriba con ude-gatame"
        },
        {
          "n": 7,
          "attack": "Kakae-dori",
          "attack_es": "Kakae-dori",
          "defence": "Heel to the instep, break the grip, throw by the elbow",
          "defence_es": "Tacón al empeine, rompe el agarre y proyecta por el codo"
        },
        {
          "n": 8,
          "attack": "Naname-uchi",
          "attack_es": "Naname-uchi",
          "defence": "Evade, uppercut to the chin, o-soto-otoshi",
          "defence_es": "Esquiva, gancho al mentón y o-soto-otoshi"
        },
        {
          "n": 9,
          "attack": "Ago-tsuki",
          "attack_es": "Ago-tsuki",
          "defence": "Parry the uppercut, twist the wrist, throw to the left",
          "defence_es": "Desvía el gancho, gira la muñeca y proyecta a la izquierda"
        },
        {
          "n": 10,
          "attack": "Ganmen-tsuki",
          "attack_es": "Ganmen-tsuki",
          "defence": "Slip behind, strike the side, hadaka-jime",
          "defence_es": "Pasa por detrás, golpe al costado y hadaka-jime"
        },
        {
          "n": 11,
          "attack": "Mae-geri",
          "attack_es": "Mae-geri",
          "defence": "Catch the foot, lift and push uke down",
          "defence_es": "Atrapa el pie, levántalo y derriba a uke"
        },
        {
          "n": 12,
          "attack": "Yoko-geri",
          "attack_es": "Yoko-geri",
          "defence": "Parry the kick, step behind, pull uke down",
          "defence_es": "Desvía la patada, pasa por detrás y derriba tirando"
        },
        {
          "n": 13,
          "attack": "Tsukkake",
          "attack_es": "Tsukkake",
          "defence": "Control the elbow, strike the eyes, ude-gatame",
          "defence_es": "Controla el codo, golpe a los ojos y ude-gatame"
        },
        {
          "n": 14,
          "attack": "Choku-tsuki",
          "attack_es": "Choku-tsuki",
          "defence": "Evade, uppercut to the chin, waki-gatame on the elbow",
          "defence_es": "Esquiva, gancho al mentón y waki-gatame al codo"
        },
        {
          "n": 15,
          "attack": "Naname-tsuki",
          "attack_es": "Naname-tsuki",
          "defence": "Evade, kote-gaeshi throw, ude-gatame, disarm",
          "defence_es": "Esquiva, proyección con kote-gaeshi, ude-gatame y desarme"
        },
        {
          "n": 16,
          "attack": "Furi-age",
          "attack_es": "Furi-age",
          "defence": "Close in, push the chin, o-soto-gari",
          "defence_es": "Acércate, empuja el mentón y aplica o-soto-gari"
        },
        {
          "n": 17,
          "attack": "Furi-oroshi",
          "attack_es": "Furi-oroshi",
          "defence": "Evade, strike the face, seize the staff, throw back",
          "defence_es": "Esquiva, golpe a la cara, sujeta el bastón y proyecta atrás"
        },
        {
          "n": 18,
          "attack": "Morote-tsuki",
          "attack_es": "Morote-tsuki",
          "defence": "Sweep the staff aside, control the elbow, throw",
          "defence_es": "Desvía el bastón, controla el codo y proyecta"
        },
        {
          "n": 19,
          "attack": "Shomen-zuke",
          "attack_es": "Shomen-zuke",
          "defence": "Turn the hips, seize the barrel and wrist, disarm",
          "defence_es": "Gira la cadera, sujeta el cañón y la muñeca, desarma"
        },
        {
          "n": 20,
          "attack": "Koshi-gamae",
          "attack_es": "Koshi-gamae",
          "defence": "Turn the hips, seize the barrel, disarm, strike the face",
          "defence_es": "Gira la cadera, sujeta el cañón, desarma y golpea la cara"
        },
        {
          "n": 21,
          "attack": "Haimen-zuke",
          "attack_es": "Haimen-zuke",
          "defence": "Duck and pivot, seize the barrel, kote-gaeshi throw",
          "defence_es": "Agáchate y gira, sujeta el cañón y proyecta con kote-gaeshi"
        }
      ],
      "parts": []
    }
  ],
  "glossary": [
    {
      "term": "Waza",
      "reading": "技",
      "group": "basics",
      "meaning": "Technique.",
      "note": "The suffix in atemi waza, nage waza, katame waza and many technique names.",
      "meaning_es": "Técnica.",
      "note_es": "Sufijo en atemi waza, nage waza, katame waza y muchos nombres de técnicas."
    },
    {
      "term": "Tori",
      "reading": "取り",
      "group": "basics",
      "meaning": "The person who performs the technique.",
      "note": "In paired practice, tori is the one attacking, throwing or pinning.",
      "meaning_es": "La persona que realiza la técnica.",
      "note_es": "En la práctica por parejas, tori ataca, proyecta o inmoviliza."
    },
    {
      "term": "Uke",
      "reading": "受け",
      "group": "basics",
      "meaning": "The person who receives the technique; also the verb 'to receive'.",
      "note": "In uke waza it means a block or deflection — soto uke, uchi uke, gedan barai — while the plain verb is 'to receive'.",
      "meaning_es": "La persona que recibe la técnica.",
      "note_es": "En uke waza significa bloqueo o desvío —soto uke, uchi uke, gedan barai—, mientras que como verbo simple es «recibir»."
    },
    {
      "term": "Kata",
      "reading": "型",
      "group": "basics",
      "meaning": "A pre-arranged form; also, by the same sound, one side or the shoulder.",
      "note": "Three words share this sound: 型 a form, as in Tsuki Jitsu no Kata; 片 one side, as in kata ha jime; 肩 the shoulder, as in kata gatame.",
      "meaning_es": "Una forma preestablecida; también, con el mismo sonido, un lado o el hombro.",
      "note_es": "Tres palabras comparten este sonido: 型 forma, como en Tsuki Jitsu no Kata; 片 un lado, como en kata ha jime; 肩 el hombro, como en kata gatame."
    },
    {
      "term": "Kihon",
      "reading": "基本",
      "group": "basics",
      "meaning": "Basics, fundamentals.",
      "note": "Stances, posture, movement, grips and breakfalls.",
      "meaning_es": "Fundamentos.",
      "note_es": "Posiciones, postura, desplazamientos, agarres y caídas."
    },
    {
      "term": "Kyu",
      "reading": "級",
      "group": "basics",
      "meaning": "A grade below black belt.",
      "note": "This syllabus counts down from 5th kyu (yellow) to 1st kyu (brown).",
      "meaning_es": "Grado por debajo del cinturón negro.",
      "note_es": "Este programa va de 5º kyu (amarillo) a 1º kyu (marrón)."
    },
    {
      "term": "Dan",
      "reading": "段",
      "group": "basics",
      "meaning": "A black-belt grade.",
      "note": "1st dan is the first black belt; the dan grades continue upward.",
      "meaning_es": "Grado de cinturón negro.",
      "note_es": "El 1er dan es el primer cinturón negro; los grados dan continúan hacia arriba."
    },
    {
      "term": "Dojo",
      "reading": "道場",
      "group": "basics",
      "meaning": "Training hall.",
      "note": "The place where practice happens, and the group that trains there; the opening and closing rei belong to it.",
      "meaning_es": "Sala de entrenamiento.",
      "note_es": "El lugar donde se practica y el grupo que entrena allí; el rei de apertura y cierre forma parte de él."
    },
    {
      "term": "Sensei",
      "reading": "先生",
      "group": "basics",
      "meaning": "Teacher.",
      "note": "Used for the instructor, the person who corrects the technique and sets the pace; in address it comes after the name.",
      "meaning_es": "Profesor.",
      "note_es": "Se usa para el instructor, la persona que corrige la técnica y marca el ritmo; al dirigirte a él, va después del nombre."
    },
    {
      "term": "Rei",
      "reading": "礼",
      "group": "basics",
      "meaning": "Bow.",
      "note": "A mark of respect at the start and end of practice.",
      "meaning_es": "Saludo.",
      "note_es": "Muestra de respeto al inicio y al final de la práctica."
    },
    {
      "term": "Shisei",
      "reading": "姿勢",
      "group": "basics",
      "meaning": "Posture.",
      "note": "Natural standing, defensive standing, and the formal stances.",
      "meaning_es": "Postura.",
      "note_es": "De pie natural, de pie defensivo y las posiciones formales."
    },
    {
      "term": "Shintai",
      "reading": "身体",
      "group": "basics",
      "meaning": "Body movement.",
      "note": "Stepping, turning and pivoting. Shintai Jitsu no Kata drills the footwork that every technique inherits, so the feet move before the hands commit.",
      "meaning_es": "Movimiento del cuerpo.",
      "note_es": "Paso, giro y pivote. Shintai Jitsu no Kata entrena el juego de pies que hereda toda técnica, así que los pies se mueven antes de que las manos entren en acción."
    },
    {
      "term": "Kumikata",
      "reading": "組み方",
      "group": "basics",
      "meaning": "Gripping method.",
      "note": "How tori and uke take hold of the gi: lapel at chest height, sleeve just below the elbow. The grip you take decides which techniques are open to you.",
      "meaning_es": "Forma de agarrar.",
      "note_es": "Cómo tori y uke se agarran el gi: solapa a la altura del pecho y manga justo debajo del codo. El agarre que tomas decide qué técnicas tienes abiertas."
    },
    {
      "term": "Ukemi",
      "reading": "受け身",
      "group": "basics",
      "meaning": "Breakfall.",
      "note": "The safe way to land after a throw; it is the receiving side of a technique, not the block of uke waza.",
      "meaning_es": "Caída.",
      "note_es": "La forma segura de caer después de una proyección; es el lado que recibe la técnica, no el bloqueo de uke waza."
    },
    {
      "term": "Kuzushi",
      "reading": "崩し",
      "group": "basics",
      "meaning": "Off-balancing.",
      "note": "Breaking uke's posture before the throw. It is the first of kuzushi, tsukuri and kake: without the off-balance, the entry has nothing to turn.",
      "meaning_es": "Desequilibrio.",
      "note_es": "Romper la postura de uke antes de la proyección. Es la primera fase de kuzushi, tsukuri y kake: sin el desequilibrio, la entrada no tiene nada que girar."
    },
    {
      "term": "Tsukuri",
      "reading": "作り",
      "group": "basics",
      "meaning": "Set-up, entry.",
      "note": "Turning in and fitting your body to uke. It follows kuzushi in the throw and only works once uke's weight has left their base.",
      "meaning_es": "Preparación.",
      "note_es": "Entrar y encajar el cuerpo para la proyección. Sigue al kuzushi y solo funciona cuando el peso de uke ya salió de su base."
    },
    {
      "term": "Kake",
      "reading": "掛け",
      "group": "basics",
      "meaning": "Execution.",
      "note": "The final action that completes the throw, after kuzushi and tsukuri. In a name it is the reap, hip turn or drop itself, not the set-up that led there.",
      "meaning_es": "Ejecución.",
      "note_es": "La acción final que completa la proyección, después de kuzushi y tsukuri. En un nombre es la siega, el giro de cadera o la caída, no la preparación previa."
    },
    {
      "term": "No",
      "reading": "の",
      "group": "basics",
      "meaning": "Linking particle (genitive): joins two nouns as “A of B”.",
      "note": "Grammar, not vocabulary. Tsuki Jitsu no Kata is “the form of the striking art”. It never carries meaning on its own.",
      "meaning_es": "Partícula de enlace (genitivo): une dos sustantivos como “A de B”.",
      "note_es": "Es gramática, no vocabulario. Tsuki Jitsu no Kata es «la forma del arte de golpear». Por sí sola no significa nada."
    },
    {
      "term": "Ichi",
      "reading": "一",
      "group": "name-parts",
      "meaning": "One.",
      "note": "First of the ordinal series ikkyo, nikyo, sankyo.",
      "meaning_es": "Uno.",
      "note_es": "Primero de la serie ordinal ikkyo, nikyo, sankyo."
    },
    {
      "term": "Ni",
      "reading": "二",
      "group": "name-parts",
      "meaning": "Two.",
      "note": "Second of the ordinal series: nikyo, the second teaching.",
      "meaning_es": "Dos.",
      "note_es": "Segundo de la serie ordinal: nikyo, la segunda enseñanza."
    },
    {
      "term": "San",
      "reading": "三",
      "group": "name-parts",
      "meaning": "Three.",
      "note": "Third of the ordinal series: sankyo, the third teaching.",
      "meaning_es": "Tres.",
      "note_es": "Tercero de la serie ordinal: sankyo, la tercera enseñanza."
    },
    {
      "term": "Kyo",
      "reading": "教",
      "group": "name-parts",
      "meaning": "Teaching, instruction.",
      "note": "Ends the ordinal series ikkyo, nikyo, sankyo — first, second and third teaching.",
      "meaning_es": "Enseñanza, instrucción.",
      "note_es": "Cierra la serie ordinal ikkyo, nikyo, sankyo: primera, segunda y tercera enseñanza."
    },
    {
      "term": "Gyaku",
      "reading": "逆",
      "group": "name-parts",
      "meaning": "Reverse, opposite, inverted.",
      "note": "Gyaku Tsuki is a reverse punch: the opposite hand to the leading foot.",
      "meaning_es": "Inverso, contrario.",
      "note_es": "Gyaku Tsuki es un puñetazo inverso: la mano contraria al pie adelantado."
    },
    {
      "term": "Oi",
      "reading": "追",
      "group": "name-parts",
      "meaning": "Chasing, following up.",
      "note": "A technique delivered while stepping forward, as in Oi Tsuki and Oi Geri.",
      "meaning_es": "Perseguidor, de avance.",
      "note_es": "Técnica que se ejecuta avanzando, como Oi Tsuki y Oi Geri."
    },
    {
      "term": "Ura",
      "reading": "裏",
      "group": "name-parts",
      "meaning": "Back, reverse, hidden side.",
      "note": "The reverse or far side of a technique, as in Ura Tsuki and Ura Mawashi Geri.",
      "meaning_es": "Reverso, lado oculto.",
      "note_es": "El lado inverso o lejano de una técnica, como en Ura Tsuki y Ura Mawashi Geri."
    },
    {
      "term": "Gedan",
      "reading": "下段",
      "group": "name-parts",
      "meaning": "Lower level.",
      "note": "Gedan Barai sweeps at the lower level, below the belt.",
      "meaning_es": "Nivel bajo.",
      "note_es": "Gedan Barai barre a nivel bajo, por debajo del cinturón."
    },
    {
      "term": "Jodan",
      "reading": "上段",
      "group": "name-parts",
      "meaning": "Upper level.",
      "note": "Jodan Uke blocks at the upper level, around the head.",
      "meaning_es": "Nivel alto.",
      "note_es": "Jodan Uke bloquea a nivel alto, a la altura de la cabeza."
    },
    {
      "term": "Nagashi",
      "reading": "流",
      "group": "name-parts",
      "meaning": "Flowing, redirecting.",
      "note": "Nagashi Uke does not stop a strike, it redirects it past you.",
      "meaning_es": "Fluido, que redirige.",
      "note_es": "Nagashi Uke no detiene el golpe, lo desvía a un lado."
    },
    {
      "term": "Morote",
      "reading": "諸手",
      "group": "name-parts",
      "meaning": "Both hands, two-handed.",
      "note": "Morote Uke supports one forearm with the other hand.",
      "meaning_es": "Ambas manos, a dos manos.",
      "note_es": "Morote Uke refuerza un antebrazo con la otra mano."
    },
    {
      "term": "Uki",
      "reading": "浮",
      "group": "name-parts",
      "meaning": "Floating, buoyant.",
      "note": "Uki Goshi is the floating hip throw: uke rides over the hip rather than being lifted.",
      "meaning_es": "Flotante.",
      "note_es": "Uki Goshi es la proyección de cadera flotante: uke pasa por encima de la cadera sin ser levantado."
    },
    {
      "term": "Hadaka",
      "reading": "裸",
      "group": "name-parts",
      "meaning": "Naked, bare, without a gi.",
      "note": "Hadaka Jime is the bare choke: no lapel and no gi needed.",
      "meaning_es": "Desnudo, sin gi.",
      "note_es": "Hadaka Jime es la estrangulación a mano desnuda: no necesita solapa."
    },
    {
      "term": "Nami",
      "reading": "並",
      "group": "name-parts",
      "meaning": "Normal, ordinary, regular.",
      "note": "Nami Juji Jime is the normal cross choke, palm against palm.",
      "meaning_es": "Normal, corriente.",
      "note_es": "Nami Juji Jime es la estrangulación cruzado normal, palma contra palma."
    },
    {
      "term": "Garami",
      "reading": "緘",
      "group": "name-parts",
      "meaning": "To bind, to entangle.",
      "note": "Ude Garami entangles the arm; the joint is bound rather than locked straight.",
      "meaning_es": "Atar, enredar.",
      "note_es": "Ude Garami enreda el brazo: la articulación queda atada, no estirada."
    },
    {
      "term": "Seme",
      "reading": "責",
      "group": "name-parts",
      "meaning": "Attack, pressure.",
      "note": "Seme Kata is the attacking form: the pre-arranged offensive sequence.",
      "meaning_es": "Ataque, presión.",
      "note_es": "Seme Kata es la forma de ataque: la secuencia ofensiva prefijada."
    },
    {
      "term": "Fusegi",
      "reading": "防",
      "group": "name-parts",
      "meaning": "Defence, prevention.",
      "note": "Fusegi Kata is the defensive counterpart to Seme Kata.",
      "meaning_es": "Defensa, prevención.",
      "note_es": "Fusegi Kata es la forma defensiva, pareja de Seme Kata."
    },
    {
      "term": "Age",
      "reading": "上げ",
      "group": "name-parts",
      "meaning": "Rising, upward.",
      "note": "Age Tsuki is a rising punch, driven upward from the hip.",
      "meaning_es": "Ascendente.",
      "note_es": "Age Tsuki es un puñetazo ascendente, impulsado desde la cadera."
    },
    {
      "term": "Kakato",
      "reading": "踵",
      "group": "name-parts",
      "meaning": "Heel of the foot.",
      "note": "Mae Kakato Geri strikes with the heel, not the ball of the foot.",
      "meaning_es": "Talón del pie.",
      "note_es": "Mae Kakato Geri golpea con el talón, no con la planta."
    },
    {
      "term": "Teisho",
      "reading": "底掌",
      "group": "name-parts",
      "meaning": "Palm heel, the base of the palm.",
      "note": "Teisho Uchi strikes with the heel of the palm, a short and hard surface.",
      "meaning_es": "Base de la palma.",
      "note_es": "Teisho Uchi golpea con el talón de la mano, superficie corta y dura."
    },
    {
      "term": "Tetsui",
      "reading": "鉄槌",
      "group": "name-parts",
      "meaning": "Iron hammer, hammer fist.",
      "note": "Tetsui Uchi swings the little-finger edge of the fist down like a hammer.",
      "meaning_es": "Martillo de hierro.",
      "note_es": "Tetsui Uchi golpea hacia abajo con el borde del meñique, como un martillo."
    },
    {
      "term": "Ken",
      "reading": "拳",
      "group": "name-parts",
      "meaning": "Fist.",
      "note": "The closed hand. On its own it is the fist; in ken jutsu it is the sword.",
      "meaning_es": "Puño.",
      "note_es": "La mano cerrada. Por sí solo es el puño; en ken jutsu, la espada."
    },
    {
      "term": "Atemi Waza",
      "reading": "当て身技",
      "group": "categories",
      "meaning": "Striking techniques.",
      "note": "Punches, kicks, elbows and other strikes. It names the family; one blow is an ate, as in ude ate.",
      "meaning_es": "Técnicas de golpe.",
      "note_es": "Puñetazos, patadas, codos y otros golpes. Nombra la familia; un golpe suelto es un ate, como en ude ate."
    },
    {
      "term": "Uke Waza",
      "reading": "受け技",
      "group": "categories",
      "meaning": "Blocking / receiving techniques.",
      "note": "Deflecting or absorbing an attack. It is the blocking family — soto uke, uchi uke, gedan barai — not the breakfall ukemi.",
      "meaning_es": "Técnicas de bloqueo / recepción.",
      "note_es": "Desviar o absorber un ataque. Es la familia de bloqueos —soto uke, uchi uke, gedan barai—, no la caída ukemi."
    },
    {
      "term": "Nage Waza",
      "reading": "投げ技",
      "group": "categories",
      "meaning": "Throwing techniques.",
      "note": "Projecting uke to the ground. In seoi nage or tomoe nage the ending marks the throw; the word before it says what turns uke over.",
      "meaning_es": "Técnicas de proyección.",
      "note_es": "Proyectar a uke al suelo. En seoi nage o tomoe nage el final marca la proyección; la palabra anterior dice qué hace girar a uke."
    },
    {
      "term": "Katame Waza",
      "reading": "固め技",
      "group": "categories",
      "meaning": "Control / locking techniques.",
      "note": "Holds, locks and ground control. It gathers osae waza, kansetsu waza and shime waza: the finishing families on the mat.",
      "meaning_es": "Técnicas de control / luxación.",
      "note_es": "Inmovilizaciones, luxaciones y control en el suelo. Reúne osae waza, kansetsu waza y shime waza: las familias que rematan en el tatami."
    },
    {
      "term": "Osae Waza",
      "reading": "押さえ技",
      "group": "categories",
      "meaning": "Pinning techniques.",
      "note": "Holding uke down on the ground. In a name, osae marks a press with body weight behind it, as in sokutei osae uke, where the sole stops a low kick.",
      "meaning_es": "Técnicas de inmovilización.",
      "note_es": "Sujetar a uke en el suelo. En un nombre, osae marca una presión respaldada por el peso del cuerpo, como en sokutei osae uke, donde la planta frena una patada baja."
    },
    {
      "term": "Kansetsu Waza",
      "reading": "関節技",
      "group": "categories",
      "meaning": "Joint-locking techniques.",
      "note": "Controlling a joint to limit movement. In kata ude kansetsu the ending marks the lock, and the pressure stays slow enough for the tap.",
      "meaning_es": "Técnicas de luxación articular.",
      "note_es": "Controlar una articulación para limitar el movimiento. En kata ude kansetsu el final marca la luxación, y la presión se mantiene lenta hasta que uke palmotea."
    },
    {
      "term": "Shime Waza",
      "reading": "絞め技",
      "group": "categories",
      "meaning": "Choking techniques.",
      "note": "Attacking the neck or collar. The -jime ending marks a choke: hadaka jime uses the forearm, okuri eri jime the collar.",
      "meaning_es": "Técnicas de estrangulación.",
      "note_es": "Atacar el cuello o la solapa. El final -jime marca una estrangulación: hadaka jime usa el antebrazo, okuri eri jime la solapa."
    },
    {
      "term": "Ne Waza",
      "reading": "寝技",
      "group": "categories",
      "meaning": "Ground techniques.",
      "note": "Techniques practised on the mat. It is the ground family that follows a throw or a failed attack, drilled as a form in Ne Jitsu no Kata.",
      "meaning_es": "Técnicas de suelo.",
      "note_es": "Técnicas que se practican en el tatami. Es la familia de suelo que sigue a una proyección o a un ataque fallido, y Ne Jitsu no Kata la entrena como forma."
    },
    {
      "term": "Tsuki",
      "reading": "突き",
      "group": "name-parts",
      "meaning": "Thrust, punch.",
      "note": "Thrust or punch: mae tsuki, oi tsuki, gyaku tsuki. The ending says the hand drives into the target; the word before it says from where and with which foot.",
      "meaning_es": "Estocada, puñetazo.",
      "note_es": "Estocada o puñetazo: mae tsuki, oi tsuki, gyaku tsuki. El final dice que la mano entra en el objetivo; la palabra anterior dice desde dónde y con qué pie."
    },
    {
      "term": "Geri",
      "reading": "蹴り",
      "group": "name-parts",
      "meaning": "Kick.",
      "note": "Kick: mae geri, oi geri. It follows the direction or the part used — mae, yoko, ushiro, mawashi, hiza — so read the first word to know the line.",
      "meaning_es": "Patada.",
      "note_es": "Patada: mae geri, oi geri. Va detrás de la dirección o de la parte que golpea —mae, yoko, ushiro, mawashi, hiza—, así que lee la primera palabra para saber la línea."
    },
    {
      "term": "Uchi",
      "reading": "打ち / 内",
      "group": "name-parts",
      "meaning": "Strike, or inside.",
      "note": "Uchi uke uses 内 (inside). Uchi as a strike is 打ち.",
      "meaning_es": "Golpe, o interior.",
      "note_es": "Uchi uke usa 内 (interior). Uchi como golpe es 打ち."
    },
    {
      "term": "Barai",
      "reading": "払い",
      "group": "name-parts",
      "meaning": "Sweep.",
      "note": "Sweep: gedan barai clears a low attack aside. The forearm brushes the attack off its line along the mat rather than stopping it head-on.",
      "meaning_es": "Barrido.",
      "note_es": "Barrido: gedan barai desvía un ataque bajo. El antebrazo aparta el ataque de su línea sobre el tatami en vez de frenarlo de frente."
    },
    {
      "term": "Goshi / Koshi",
      "reading": "腰",
      "group": "name-parts",
      "meaning": "Hip.",
      "note": "Hip: uki goshi, koshi guruma. In a throw name it marks the hip as the fulcrum uke turns over, as in o goshi and tsuri komi goshi.",
      "meaning_es": "Cadera.",
      "note_es": "Cadera: uki goshi, koshi guruma. En un nombre de proyección marca la cadera como el punto de apoyo sobre el que gira uke, como en o goshi y tsuri komi goshi."
    },
    {
      "term": "Guruma",
      "reading": "車",
      "group": "name-parts",
      "meaning": "Wheel.",
      "note": "Wheel: koshi guruma, hiza guruma. The body part named before it becomes the axle, and uke rotates over it instead of dropping straight.",
      "meaning_es": "Rueda.",
      "note_es": "Rueda: koshi guruma, hiza guruma. La parte del cuerpo que va delante se convierte en el eje y uke gira sobre ella en vez de caer en vertical."
    },
    {
      "term": "Otoshi",
      "reading": "落とし",
      "group": "name-parts",
      "meaning": "Drop.",
      "note": "Drop: o soto otoshi, tai otoshi. It signals a straight downward finish with little rotation — the opposite of a guruma.",
      "meaning_es": "Caída.",
      "note_es": "Caída: o soto otoshi, tai otoshi. Señala un final recto hacia abajo, con poco o ningún giro: lo contrario de un guruma."
    },
    {
      "term": "Gari",
      "reading": "刈り",
      "group": "name-parts",
      "meaning": "Reap.",
      "note": "Reap: o soto gari, o uchi gari. The leg cuts the support away with a drawing action, unlike gake, which hooks and holds it.",
      "meaning_es": "Siega.",
      "note_es": "Siega: o soto gari, o uchi gari. La pierna corta el apoyo con un gesto de arrastre, a diferencia de gake, que engancha y retiene."
    },
    {
      "term": "Harai",
      "reading": "払い",
      "group": "name-parts",
      "meaning": "Sweep.",
      "note": "Sweep: harai goshi, okuri ashi harai. The leg or thigh brushes across the mat to take the support away, wider and lighter than a reap.",
      "meaning_es": "Barrido.",
      "note_es": "Barrido: harai goshi, okuri ashi harai. La pierna o el muslo barren el tatami para quitar el apoyo, más amplio y ligero que una siega."
    },
    {
      "term": "Gatame",
      "reading": "固め",
      "group": "name-parts",
      "meaning": "Hold, lock.",
      "note": "Hold or lock: kesa gatame, ude gatame. The word before it says what is controlled — the scarf position, the arm, the chest.",
      "meaning_es": "Control, inmovilización.",
      "note_es": "Control o inmovilización: kesa gatame, ude gatame. La palabra anterior dice qué se controla: la posición de bufanda, el brazo o el pecho."
    },
    {
      "term": "Jime",
      "reading": "絞め",
      "group": "name-parts",
      "meaning": "Choke.",
      "note": "Choke: hadaka jime, okuri eri jime. It marks pressure on the neck, from the forearm, the collar or the sleeve.",
      "meaning_es": "Estrangulación.",
      "note_es": "Estrangulación: hadaka jime, okuri eri jime. Marca presión en el cuello, con el antebrazo, la solapa o la manga."
    },
    {
      "term": "Kote",
      "reading": "小手",
      "group": "name-parts",
      "meaning": "Wrist, forearm.",
      "note": "Wrist or forearm: kote gaeshi turns the wrist over. In a name it points to the small joint that steers the whole arm.",
      "meaning_es": "Muñeca, antebrazo.",
      "note_es": "Muñeca o antebrazo: kote gaeshi gira la muñeca. En un nombre apunta a la articulación pequeña que dirige todo el brazo."
    },
    {
      "term": "Gaeshi",
      "reading": "返し",
      "group": "name-parts",
      "meaning": "Reversal, turn-over.",
      "note": "Reversal: kote gaeshi, sumi gaeshi. It says uke's own force or step is turned back on them, not met with a new attack.",
      "meaning_es": "Inversión, giro.",
      "note_es": "Inversión: kote gaeshi, sumi gaeshi. Dice que la fuerza o el paso de uke se le devuelve en contra, no que se responda con un ataque nuevo."
    },
    {
      "term": "Ude",
      "reading": "腕",
      "group": "name-parts",
      "meaning": "Arm.",
      "note": "Arm: ude gatame, ude garami. It names the limb being controlled; the word after says whether the elbow is locked or the shoulder entangled.",
      "meaning_es": "Brazo.",
      "note_es": "Brazo: ude gatame, ude garami. Nombra la extremidad que se controla; la palabra siguiente dice si se luxa el codo o se enreda el hombro."
    },
    {
      "term": "Jitsu / Jutsu",
      "reading": "術",
      "group": "name-parts",
      "meaning": "Art, technique, method.",
      "note": "Jiu-jitsu and Tsuki Jitsu no Kata both use it.",
      "meaning_es": "Arte, técnica.",
      "note_es": "Jiu-Jitsu y Tsuki Jitsu no Kata usan esta palabra."
    },
    {
      "term": "Dachi",
      "reading": "立ち",
      "group": "name-parts",
      "meaning": "Stance.",
      "note": "Stance: zenkutsu dachi, shiko dachi. The prefix describes the shape or purpose of the legs; moving between stances is shintai, not dachi.",
      "meaning_es": "Postura.",
      "note_es": "Postura: zenkutsu dachi, shiko dachi. El prefijo describe la forma o el propósito de las piernas; cambiar de postura es shintai, no dachi."
    },
    {
      "term": "Mae",
      "reading": "前",
      "group": "name-parts",
      "meaning": "Front.",
      "note": "Front: mae tsuki, mae geri. It sets the attack straight ahead, so the body has to face uke before it starts.",
      "meaning_es": "Delante.",
      "note_es": "Delante: mae tsuki, mae geri. Fija el ataque recto hacia adelante, así que el cuerpo tiene que encarar a uke antes de empezar."
    },
    {
      "term": "Yoko",
      "reading": "横",
      "group": "name-parts",
      "meaning": "Side.",
      "note": "Side: yoko shiho gatame, yoko geri. It says the body or the attack works from the side, not down the centre line.",
      "meaning_es": "Lado.",
      "note_es": "Lado: yoko shiho gatame, yoko geri. Dice que el cuerpo o el ataque trabaja desde el costado, no por la línea central."
    },
    {
      "term": "Tate",
      "reading": "縦",
      "group": "name-parts",
      "meaning": "Lengthwise, vertical.",
      "note": "Lengthwise or vertical: tate shiho gatame, tate tsuki. It describes the line — lying along uke, or a fist driven upright down the centre.",
      "meaning_es": "Vertical, longitudinal.",
      "note_es": "Vertical o longitudinal: tate shiho gatame, tate tsuki. Describe la línea: tendido a lo largo de uke o un puño vertical que entra recto por el centro."
    },
    {
      "term": "Kami",
      "reading": "上",
      "group": "name-parts",
      "meaning": "Upper.",
      "note": "Upper: kami shiho gatame. It places you at uke's head, the top corner of the four-direction hold, rather than at the side.",
      "meaning_es": "Superior.",
      "note_es": "Superior: kami shiho gatame. Te coloca a la cabecera de uke, en la esquina alta de la inmovilización de cuatro direcciones, no al lado."
    },
    {
      "term": "Shiho",
      "reading": "四方",
      "group": "name-parts",
      "meaning": "Four directions.",
      "note": "The shiho gatame family controls four corners.",
      "meaning_es": "Cuatro direcciones.",
      "note_es": "La familia shiho gatame controla las cuatro direcciones."
    },
    {
      "term": "Soto",
      "reading": "外",
      "group": "name-parts",
      "meaning": "Outside.",
      "note": "Outside: soto uke, o soto otoshi. It says the action passes on the outer side of uke's limb or body, away from the centre line.",
      "meaning_es": "Exterior.",
      "note_es": "Exterior: soto uke, o soto otoshi. Dice que la acción pasa por fuera de la extremidad o del cuerpo de uke, lejos de la línea central."
    },
    {
      "term": "O",
      "reading": "大",
      "group": "name-parts",
      "meaning": "Major, great.",
      "note": "Major or great: o soto otoshi, o goshi. It marks the larger version of a technique; the o in oi tsuki is a different word, meaning to chase.",
      "meaning_es": "Grande.",
      "note_es": "Grande o mayor: o soto otoshi, o goshi. Marca la versión mayor de una técnica; la o de oi tsuki es otra palabra, que significa perseguir."
    },
    {
      "term": "Ko",
      "reading": "小",
      "group": "name-parts",
      "meaning": "Minor, small.",
      "note": "Minor or small: ko soto gari, ko uchi gari. It marks the smaller version and sits opposite o in the same pair of names.",
      "meaning_es": "Pequeño.",
      "note_es": "Pequeño o menor: ko soto gari, ko uchi gari. Marca la versión menor y se opone a o en el mismo par de nombres."
    },
    {
      "term": "Ikkyo",
      "reading": "一教",
      "group": "name-parts",
      "meaning": "First teaching.",
      "note": "The first control in the ikkyo, nikyo, sankyo series, which runs on to gokyo.",
      "meaning_es": "Primera enseñanza.",
      "note_es": "La primera de la serie ikkyo, nikyo, sankyo, que sigue hasta gokyo."
    },
    {
      "term": "Kesa",
      "reading": "袈裟",
      "group": "name-parts",
      "meaning": "Scarf.",
      "note": "Kesa gatame: the arm is held like a scarf across the body.",
      "meaning_es": "Bufanda.",
      "note_es": "Kesa gatame: el brazo se sujeta como una bufanda."
    },
    {
      "term": "Ritsu",
      "reading": "立",
      "group": "name-parts",
      "meaning": "Standing.",
      "note": "Ritsu rei is the standing bow; choku ritsu is straight standing.",
      "meaning_es": "De pie.",
      "note_es": "Ritsu rei es el saludo de pie; choku ritsu es la posición recta."
    },
    {
      "term": "Za",
      "reading": "座",
      "group": "name-parts",
      "meaning": "Seated.",
      "note": "Seated: za rei is the bow performed in seiza, sitting back on the heels. It marks the formal seated forms rather than ground technique.",
      "meaning_es": "Sentado.",
      "note_es": "Sentado: za rei es el saludo que se hace en seiza, sentado sobre los talones. Marca las formas sentadas formales, no las técnicas de suelo."
    },
    {
      "term": "Shizen",
      "reading": "自然",
      "group": "name-parts",
      "meaning": "Natural.",
      "note": "Shizentai is the natural, relaxed standing posture.",
      "meaning_es": "Natural.",
      "note_es": "Shizentai es la postura natural y relajada de pie, la base desde la que empieza el movimiento."
    },
    {
      "term": "Jigo",
      "reading": "自護",
      "group": "name-parts",
      "meaning": "Self-protection.",
      "note": "Jigotai is the wider, lowered defensive posture.",
      "meaning_es": "Autoprotección.",
      "note_es": "Jigotai es la postura defensiva más ancha y baja."
    },
    {
      "term": "Shiko",
      "reading": "四股",
      "group": "name-parts",
      "meaning": "Sumo stance.",
      "note": "Shiko dachi borrows the wide, turned-out stance of sumo.",
      "meaning_es": "Sumo.",
      "note_es": "Shiko dachi toma del sumo la postura ancha y con los pies girados hacia fuera."
    },
    {
      "term": "Zenkutsu",
      "reading": "前屈",
      "group": "name-parts",
      "meaning": "Forward bend.",
      "note": "Forward bend: zenkutsu dachi is the long front stance. The front knee bends over the ankle while the rear leg drives straight.",
      "meaning_es": "Flexión hacia adelante.",
      "note_es": "Flexión hacia adelante: zenkutsu dachi es la postura adelantada larga. La rodilla delantera se flexiona sobre el tobillo mientras la pierna trasera empuja recta."
    },
    {
      "term": "Seiza",
      "reading": "正座",
      "group": "name-parts",
      "meaning": "Formal kneeling sit.",
      "note": "Sit back on the heels with the knees apart and the back tall.",
      "meaning_es": "Sentarse formalmente.",
      "note_es": "De rodillas, sentado sobre los talones, con las rodillas separadas y la espalda recta."
    },
    {
      "term": "Choku",
      "reading": "直",
      "group": "name-parts",
      "meaning": "Straight.",
      "note": "Choku ritsu is standing with the body in one straight line.",
      "meaning_es": "Recto.",
      "note_es": "Choku ritsu es estar de pie con el cuerpo en una sola línea recta."
    },
    {
      "term": "Ashi",
      "reading": "足",
      "group": "name-parts",
      "meaning": "Foot, leg.",
      "note": "Tsugi ashi and ayumi ashi are the two basic ways of stepping; ashibo uke blocks with the shin.",
      "meaning_es": "Pie, pierna.",
      "note_es": "Tsugi ashi y ayumi ashi son las dos formas básicas de desplazarse; ashibo uke bloquea con la espinilla."
    },
    {
      "term": "Tsugi",
      "reading": "次",
      "group": "name-parts",
      "meaning": "Following, next.",
      "note": "Tsugi ashi: the rear foot follows the lead foot.",
      "meaning_es": "Seguir.",
      "note_es": "Tsugi ashi: el pie trasero sigue al delantero."
    },
    {
      "term": "Ayumi",
      "reading": "歩み",
      "group": "name-parts",
      "meaning": "Walking.",
      "note": "Ayumi ashi is a normal alternating walking step.",
      "meaning_es": "Caminar.",
      "note_es": "Ayumi ashi es el paso normal de caminar, alternando los pies."
    },
    {
      "term": "Tai",
      "reading": "体",
      "group": "name-parts",
      "meaning": "Body.",
      "note": "Tai sabaki is body turning; shizentai and jigotai also use it.",
      "meaning_es": "Cuerpo.",
      "note_es": "Tai sabaki es el giro del cuerpo; shizentai y jigotai también lo usan."
    },
    {
      "term": "Sabaki",
      "reading": "捌き",
      "group": "name-parts",
      "meaning": "Turning, handling.",
      "note": "Tai sabaki turns the whole body to change angle.",
      "meaning_es": "Giro, manejo.",
      "note_es": "Tai sabaki gira todo el cuerpo para cambiar de ángulo."
    },
    {
      "term": "Ushiro",
      "reading": "後ろ",
      "group": "name-parts",
      "meaning": "Behind, back.",
      "note": "Behind or back: ushiro ukemi, ushiro geri. It sends the action backwards — the fall, the kick or the throw — so the direction is behind you, not through uke.",
      "meaning_es": "Detrás, atrás.",
      "note_es": "Detrás: ushiro ukemi, ushiro geri. Lleva la acción hacia atrás —la caída, la patada o la proyección—, así que la dirección queda a tu espalda, no hacia uke."
    },
    {
      "term": "Mawari",
      "reading": "回り",
      "group": "name-parts",
      "meaning": "Turning, rotation.",
      "note": "Mae mawari ukemi is the forward rolling breakfall.",
      "meaning_es": "Giro, rotación.",
      "note_es": "Mae mawari ukemi es la caída hacia adelante rodando."
    },
    {
      "term": "Kokutsu",
      "reading": "後屈",
      "group": "name-parts",
      "meaning": "Backward bend.",
      "note": "Backward bend: kokutsu dachi is the defensive back stance. Most of the weight sits on the rear leg, which is what makes it a waiting, countering stance.",
      "meaning_es": "Flexión hacia atrás.",
      "note_es": "Flexión hacia atrás: kokutsu dachi es la postura atrasada defensiva. La mayor parte del peso va en la pierna trasera, y eso la convierte en una postura de espera y contra."
    },
    {
      "term": "Heiko",
      "reading": "平行",
      "group": "name-parts",
      "meaning": "Parallel.",
      "note": "Parallel: heiko dachi is the waiting stance, with the feet parallel at shoulder width. It is the neutral base you return to between techniques.",
      "meaning_es": "Paralelo.",
      "note_es": "Paralelo: heiko dachi es la postura de espera, con los pies paralelos a la anchura de los hombros. Es la base neutra a la que vuelves entre técnicas."
    },
    {
      "term": "Uraken",
      "reading": "裏拳",
      "group": "name-parts",
      "meaning": "Backfist.",
      "note": "Backfist: uraken strikes with the back of the fist. The snap comes from the elbow and retracts at once, so the arm never straightens.",
      "meaning_es": "Puño del revés.",
      "note_es": "Puño del revés: uraken golpea con el dorso del puño. El latigazo sale del codo y se recoge enseguida, así que el brazo nunca se estira del todo."
    },
    {
      "term": "Empi",
      "reading": "肘",
      "group": "name-parts",
      "meaning": "Elbow.",
      "note": "Elbow: empi is an elbow strike. The point drives along the line of the body with the hips turning into it, not a swing of the arm.",
      "meaning_es": "Codo.",
      "note_es": "Codo: empi es un golpe con el codo. La punta entra en la línea del cuerpo con las caderas girando, no con un balanceo del brazo."
    },
    {
      "term": "Hiza",
      "reading": "膝",
      "group": "name-parts",
      "meaning": "Knee.",
      "note": "Knee: hiza geri is a knee strike, and hiza guruma wheels uke over their own knee. For the strike, pull uke's neck down so the knee meets them.",
      "meaning_es": "Rodilla.",
      "note_es": "Rodilla: hiza geri es un golpe con la rodilla, y hiza guruma hace girar a uke sobre su propia rodilla. Para el golpe, tira del cuello de uke para que la rodilla lo encuentre."
    },
    {
      "term": "Mawashi",
      "reading": "回し",
      "group": "name-parts",
      "meaning": "Circular, roundhouse.",
      "note": "Circular: mawashi geri is a roundhouse kick. The leg travels around from the hip and strikes across the target, so the support foot has to pivot.",
      "meaning_es": "Circular, de ronda.",
      "note_es": "Circular: mawashi geri es una patada circular. La pierna viaja alrededor desde la cadera y golpea cruzando el objetivo, así que el pie de apoyo tiene que pivotar."
    },
    {
      "term": "Kubi",
      "reading": "首",
      "group": "name-parts",
      "meaning": "Neck.",
      "note": "Neck: kubi nage throws by the neck, kubi kansetsu controls it. In a name it marks the head and neck as the handle for the throw or lock.",
      "meaning_es": "Cuello.",
      "note_es": "Cuello: kubi nage proyecta por el cuello y kubi kansetsu lo controla. En un nombre marca la cabeza y el cuello como asa para la proyección o la luxación."
    },
    {
      "term": "Seoi",
      "reading": "背負",
      "group": "name-parts",
      "meaning": "Shoulder, to carry on the back.",
      "note": "Shoulder, carrying on the back: seoi nage loads uke over the shoulder. The entry turns your back in and takes uke's arm under yours.",
      "meaning_es": "Hombro, cargar a la espalda.",
      "note_es": "Hombro, cargar a la espalda: seoi nage carga a uke sobre el hombro. La entrada gira tu espalda hacia él y toma su brazo bajo el tuyo."
    },
    {
      "term": "Waki",
      "reading": "脇",
      "group": "name-parts",
      "meaning": "Armpit, side.",
      "note": "Armpit or side: waki gatame clamps the forearm under the armpit. The lock comes from turning your body, not from squeezing the arm.",
      "meaning_es": "Axila, costado.",
      "note_es": "Axila o costado: waki gatame atrapa el antebrazo bajo la axila. La luxación sale de girar el cuerpo, no de apretar el brazo."
    },
    {
      "term": "Hon",
      "reading": "本",
      "group": "name-parts",
      "meaning": "Basic, original.",
      "note": "Basic or original: hon kesa gatame is the basic scarf hold. It marks the reference version before the kuzure variants change the grip.",
      "meaning_es": "Básico, original.",
      "note_es": "Básico u original: hon kesa gatame es la inmovilización básica en bufanda. Marca la versión de referencia antes de que las variantes kuzure cambien el agarre."
    },
    {
      "term": "Neko",
      "reading": "猫",
      "group": "name-parts",
      "meaning": "Cat.",
      "note": "Cat: neko ashi dachi is the cat stance. About 90% of the weight sits on the flat rear foot, with only the ball of the front foot touching.",
      "meaning_es": "Gato.",
      "note_es": "Gato: neko ashi dachi es la postura del gato. Cerca del 90% del peso va en el pie trasero plano y solo la punta del pie delantero toca el tatami."
    },
    {
      "term": "Haito",
      "reading": "背刀",
      "group": "name-parts",
      "meaning": "Ridge hand.",
      "note": "Haito uchi strikes with the inner edge of the hand.",
      "meaning_es": "Canto interno de la mano.",
      "note_es": "Haito uchi golpea con el canto interno de la mano."
    },
    {
      "term": "Shuto",
      "reading": "手刀",
      "group": "name-parts",
      "meaning": "Knife hand.",
      "note": "Shuto uchi strikes with the outer edge of the hand.",
      "meaning_es": "Canto de la mano.",
      "note_es": "Shuto uchi golpea con el canto externo de la mano."
    },
    {
      "term": "Gake",
      "reading": "掛け",
      "group": "name-parts",
      "meaning": "Hook, to hang.",
      "note": "Hook: ko soto gake hooks the leg from outside. Unlike a gari, the leg stays hooked and drives uke down rather than reaping through.",
      "meaning_es": "Gancho, colgar.",
      "note_es": "Gancho: ko soto gake engancha la pierna desde fuera. A diferencia de un gari, la pierna queda enganchada y empuja a uke hacia abajo en vez de segar."
    },
    {
      "term": "Sankyo",
      "reading": "三教",
      "group": "name-parts",
      "meaning": "Third teaching.",
      "note": "Sankyo is the third joint-lock in the teaching series.",
      "meaning_es": "Tercer control.",
      "note_es": "Sankyo es la tercera luxación de la serie de enseñanza."
    },
    {
      "term": "Nikyo",
      "reading": "二教",
      "group": "name-parts",
      "meaning": "Second teaching.",
      "note": "Nikyo is the second joint-lock in the teaching series.",
      "meaning_es": "Segundo control.",
      "note_es": "Nikyo es la segunda luxación de la serie de enseñanza."
    },
    {
      "term": "Kuzure",
      "reading": "崩れ",
      "group": "name-parts",
      "meaning": "Modified, broken.",
      "note": "Modified or broken: kuzure kesa gatame is a modified scarf hold. It keeps the family name and changes the grip, so read the ending to know what is still controlled.",
      "meaning_es": "Modificado, roto.",
      "note_es": "Modificado o roto: kuzure kesa gatame es una inmovilización en bufanda modificada. Conserva el nombre de la familia y cambia el agarre, así que lee el final para saber qué sigue controlado."
    },
    {
      "term": "Juji",
      "reading": "十字",
      "group": "name-parts",
      "meaning": "Cross.",
      "note": "Juji gatame is the cross arm-lock; juji jime is the cross choke.",
      "meaning_es": "Cruz.",
      "note_es": "Juji gatame es la luxación cruzada; juji jime es la estrangulación cruzada."
    },
    {
      "term": "Kagi",
      "reading": "鉤",
      "group": "name-parts",
      "meaning": "Hook.",
      "note": "Hook: kagi tsuki is a hook punch. The fist travels a tight arc around the guard, with the elbow high and leading.",
      "meaning_es": "Gancho.",
      "note_es": "Gancho: kagi tsuki es un puñetazo en gancho. El puño recorre un arco corto alrededor de la guardia, con el codo alto y adelantado."
    },
    {
      "term": "Tetsu",
      "reading": "鉄",
      "group": "name-parts",
      "meaning": "Iron.",
      "note": "Iron: tetsu basami closes the legs like iron scissors, and tetsui uses the fist as an iron hammer.",
      "meaning_es": "Hierro.",
      "note_es": "Hierro: tetsu basami cierra las piernas como unas tijeras de hierro, y tetsui usa el puño como un martillo de hierro."
    },
    {
      "term": "Mikazuki",
      "reading": "三日月",
      "group": "name-parts",
      "meaning": "Crescent moon.",
      "note": "Crescent moon: mikazuki geri swings the leg in a crescent arc across the centre line. The support foot pivots, and the same arc can deflect as mikazuki geri uke.",
      "meaning_es": "Media luna.",
      "note_es": "Media luna: mikazuki geri lanza la pierna en un arco de media luna que cruza la línea central. El pie de apoyo pivota, y el mismo arco puede desviar como mikazuki geri uke."
    },
    {
      "term": "Hara",
      "reading": "腹",
      "group": "name-parts",
      "meaning": "Stomach, belly.",
      "note": "Hara gatame locks the arm against the stomach.",
      "meaning_es": "Estómago, vientre.",
      "note_es": "Hara gatame bloquea el brazo contra el estómago."
    },
    {
      "term": "Okuri",
      "reading": "送り",
      "group": "name-parts",
      "meaning": "Sliding, sending.",
      "note": "Sliding or sending: okuri ashi harai sweeps both feet together. The prefix says the second foot follows the first, as the hand slides up the collar in okuri eri jime.",
      "meaning_es": "Deslizante, enviar.",
      "note_es": "Deslizante: okuri ashi harai barre los dos pies juntos. El prefijo dice que el segundo pie sigue al primero, como la mano se desliza por la solapa en okuri eri jime."
    },
    {
      "term": "Eri",
      "reading": "襟",
      "group": "name-parts",
      "meaning": "Collar.",
      "note": "Collar: eri jime is a collar choke. In okuri eri jime and sode guruma jime, the collar or sleeve is the material that closes the neck.",
      "meaning_es": "Solapa.",
      "note_es": "Solapa: eri jime es una estrangulación de solapa. En okuri eri jime y sode guruma jime, la solapa o la manga son el material que cierra el cuello."
    },
    {
      "term": "Ha",
      "reading": "羽",
      "group": "name-parts",
      "meaning": "Wing.",
      "note": "Wing: kata ha jime is the single-wing choke, with one arm threaded under the neck like a wing. It is not the ha of harai, which is part of a sweep.",
      "meaning_es": "Ala.",
      "note_es": "Ala: kata ha jime es la estrangulación de un ala, con un brazo pasado bajo el cuello como un ala. No es la ha de harai, que forma parte de un barrido."
    },
    {
      "term": "Omote",
      "reading": "表",
      "group": "name-parts",
      "meaning": "Front, outer.",
      "note": "Front or outer: omote jitsu no kata is the front form. It names the face of the attack you meet, as opposed to ura, the reverse side.",
      "meaning_es": "Frontal, exterior.",
      "note_es": "Frontal o exterior: omote jitsu no kata es la forma frontal. Nombra la cara del ataque que recibes, frente a ura, el lado inverso."
    },
    {
      "term": "Irimi",
      "reading": "入り身",
      "group": "name-parts",
      "meaning": "Entering body.",
      "note": "Entering body: irimi nage steps past the attack. The entry takes you off the line first, then the turn brings uke's head down.",
      "meaning_es": "Entrada del cuerpo.",
      "note_es": "Entrada del cuerpo: irimi nage entra pasando el ataque. La entrada te saca primero de la línea y después el giro baja la cabeza de uke."
    },
    {
      "term": "De",
      "reading": "出",
      "group": "name-parts",
      "meaning": "Advancing, out.",
      "note": "Advancing or out: de ashi harai sweeps the foot as it advances. Timing matters more than the leg — catch the ankle the instant the weight leaves it.",
      "meaning_es": "Adelante, salida.",
      "note_es": "Adelante: de ashi harai barre el pie cuando avanza. El tiempo importa más que la pierna: atrapa el tobillo en el instante en que el peso lo abandona."
    },
    {
      "term": "Tsuri",
      "reading": "釣り",
      "group": "name-parts",
      "meaning": "Lifting, fishing.",
      "note": "Lifting: tsuri goshi lifts uke onto the hip. The lift comes from the legs, while the hands keep uke close instead of pulling with the arms.",
      "meaning_es": "Elevar, pescar.",
      "note_es": "Elevar: tsuri goshi eleva a uke sobre la cadera. La elevación sale de las piernas, mientras las manos mantienen a uke cerca en vez de tirar con los brazos."
    },
    {
      "term": "Komi",
      "reading": "込み",
      "group": "name-parts",
      "meaning": "Pulling in.",
      "note": "Pulling in: tsuri komi goshi pulls uke tight while lifting. In sasae tsurikomi ashi the same pull-load turns uke over the blocked ankle.",
      "meaning_es": "Tirar hacia dentro.",
      "note_es": "Tirar hacia dentro: tsuri komi goshi atrae a uke mientras eleva. En sasae tsurikomi ashi el mismo tirón de carga gira a uke sobre el tobillo bloqueado."
    },
    {
      "term": "Sukui",
      "reading": "掬い",
      "group": "name-parts",
      "meaning": "Scooping.",
      "note": "Scooping: sukui nage scoops the legs up. The hands slide behind the knees and lift as you sit back, rather than gripping and dragging.",
      "meaning_es": "Recogida, cuchara.",
      "note_es": "Recogida: sukui nage recoge las piernas. Las manos se deslizan detrás de las rodillas y elevan al sentarte atrás, en vez de agarrar y arrastrar."
    },
    {
      "term": "Kiri",
      "reading": "切り",
      "group": "name-parts",
      "meaning": "Cutting.",
      "note": "Cutting: ushiro kiri otoshi cuts uke's balance across the line before the drop. In yoko fumikiri the same cutting edge travels across the target.",
      "meaning_es": "Cortar.",
      "note_es": "Cortar: ushiro kiri otoshi corta el equilibrio de uke en diagonal antes de la caída. En yoko fumikiri el mismo borde cortante cruza el objetivo."
    },
    {
      "term": "Kansetsu",
      "reading": "関節",
      "group": "name-parts",
      "meaning": "Joint.",
      "note": "Kansetsu waza controls a joint; kata ude kansetsu locks a single arm.",
      "meaning_es": "Articulación.",
      "note_es": "Kansetsu waza controla una articulación; kata ude kansetsu bloquea un solo brazo."
    },
    {
      "term": "Bo",
      "reading": "棒",
      "group": "name-parts",
      "meaning": "Staff, rod, stick.",
      "note": "In ashibo uke the shin is the bar that takes the kick. 棒 also gives the weapons of the dan katas: tambo and hanbo.",
      "meaning_es": "Barra, bastón, palo.",
      "note_es": "En ashibo uke la espinilla es la barra que recibe la patada. 棒 forma también las armas de los katas de dan: tambo y hanbo."
    },
    {
      "term": "Kannuki",
      "reading": "閂",
      "group": "name-parts",
      "meaning": "Door bolt, bar, latch.",
      "note": "Kannuki gatame bars uke's arm over the elbow like a bolt. The federation writes it “kanukki”.",
      "meaning_es": "Barra, cerrojo, pestillo.",
      "note_es": "Kannuki gatame barra el brazo de uke sobre el codo como un cerrojo. La federación lo escribe «kanukki»."
    },
    {
      "term": "Randori",
      "reading": "乱取り",
      "group": "basics",
      "meaning": "Free practice.",
      "note": "The open practice where the technique is tested against a resisting partner, not a fixed drill.",
      "meaning_es": "Práctica libre.",
      "note_es": "La práctica abierta donde la técnica se prueba contra un compañero que se resiste, no en un ejercicio fijo."
    },
    {
      "term": "Atama",
      "reading": "頭",
      "group": "name-parts",
      "meaning": "Head.",
      "note": "Atama waza is a head strike. The flat forehead is the striking surface, not the crown.",
      "meaning_es": "Cabeza.",
      "note_es": "Atama waza es un golpe de cabeza. La superficie de impacto es la frente plana, no la coronilla."
    },
    {
      "term": "Ippon",
      "reading": "一本",
      "group": "name-parts",
      "meaning": "One (long count); one point.",
      "note": "Ippon nukite is the one-finger spear hand; ippon ken is the one-knuckle fist.",
      "meaning_es": "Uno (cuenta larga); un punto.",
      "note_es": "Ippon nukite es la mano en lanza de un dedo; ippon ken es el puño de un nudillo."
    },
    {
      "term": "Nihon",
      "reading": "二本",
      "group": "name-parts",
      "meaning": "Two (long count).",
      "note": "Nihon nukite uses the index and middle fingers.",
      "meaning_es": "Dos (cuenta larga).",
      "note_es": "Nihon nukite usa dos dedos, el índice y el medio."
    },
    {
      "term": "Yonhon",
      "reading": "四本",
      "group": "name-parts",
      "meaning": "Four (long count).",
      "note": "Four, in the long count: yonhon nukite uses the four fingers. The hand is braced and the fingers strike straight, so the count tells you the weapon.",
      "meaning_es": "Cuatro (cuenta larga).",
      "note_es": "Cuatro, en la cuenta larga: yonhon nukite usa los cuatro dedos. La mano va reforzada y los dedos golpean rectos, así que la cuenta dice cuál es el arma."
    },
    {
      "term": "Nukite",
      "reading": "貫手",
      "group": "name-parts",
      "meaning": "Spear hand.",
      "note": "The hand is braced and the fingers strike straight; ippon, nihon and yonhon count the fingers.",
      "meaning_es": "Mano en lanza.",
      "note_es": "La mano va reforzada y los dedos golpean rectos; ippon, nihon y yonhon cuentan los dedos."
    },
    {
      "term": "Hira",
      "reading": "平",
      "group": "name-parts",
      "meaning": "Flat.",
      "note": "Hiraken is the flat fist, striking with the ridge of the first knuckles.",
      "meaning_es": "Plano.",
      "note_es": "Hiraken es el puño plano, que golpea con la línea de los primeros nudillos."
    },
    {
      "term": "Nakadaka",
      "reading": "中高",
      "group": "name-parts",
      "meaning": "Middle raised.",
      "note": "Nakadaka ippon ken puts the middle knuckle forward, braced by the thumb.",
      "meaning_es": "Medio elevado.",
      "note_es": "Nakadaka ippon ken adelanta el nudillo medio, reforzado por el pulgar."
    },
    {
      "term": "Sokutei",
      "reading": "足底",
      "group": "name-parts",
      "meaning": "Sole of the foot.",
      "note": "Sokutei osae uke presses the sole against a low attack.",
      "meaning_es": "Planta del pie.",
      "note_es": "Sokutei osae uke presiona la planta contra un ataque bajo."
    },
    {
      "term": "Osae",
      "reading": "押さえ",
      "group": "name-parts",
      "meaning": "Press, pin.",
      "note": "Osae is the press in osae waza and in sokutei/sokuto osae uke.",
      "meaning_es": "Presión, inmovilizar.",
      "note_es": "Osae es la presión en osae waza y en sokutei/sokuto osae uke."
    },
    {
      "term": "Sokuto",
      "reading": "足刀",
      "group": "name-parts",
      "meaning": "Foot edge, sword foot.",
      "note": "Sokuto osae uke presses the blade of the foot against a low kick.",
      "meaning_es": "Canto del pie, pie sable.",
      "note_es": "Sokuto osae uke presiona el canto del pie contra una patada baja."
    },
    {
      "term": "Sasae",
      "reading": "支え",
      "group": "name-parts",
      "meaning": "Support, block.",
      "note": "Sasae tsurikomi ashi blocks the advancing ankle while the hands lift and pull.",
      "meaning_es": "Apoyo, bloqueo.",
      "note_es": "Sasae tsurikomi ashi bloquea el tobillo que avanza mientras las manos elevan y tiran."
    },
    {
      "term": "Tomoe",
      "reading": "巴",
      "group": "name-parts",
      "meaning": "Circle, comma shape.",
      "note": "Tomoe nage throws uke in a circle over the planted foot.",
      "meaning_es": "Círculo, forma de coma.",
      "note_es": "Tomoe nage proyecta a uke en círculo sobre el pie apoyado."
    },
    {
      "term": "Nage",
      "reading": "投げ",
      "group": "name-parts",
      "meaning": "Throw.",
      "note": "The action in tomoe nage; nage waza is the throwing family.",
      "meaning_es": "Proyección.",
      "note_es": "La acción en tomoe nage; nage waza es la familia de proyecciones."
    },
    {
      "term": "Te",
      "reading": "手",
      "group": "name-parts",
      "meaning": "Hand.",
      "note": "Te is the hand in kata te jime; teisho is the palm heel.",
      "meaning_es": "Mano.",
      "note_es": "Te es la mano en kata te jime; teisho es el talón de la mano."
    },
    {
      "term": "Mune",
      "reading": "胸",
      "group": "name-parts",
      "meaning": "Chest.",
      "note": "Chest: mune gatame controls uke chest-to-chest. The hips stay low and the weight settles through the chest, not through the arms.",
      "meaning_es": "Pecho.",
      "note_es": "Pecho: mune gatame controla a uke pecho contra pecho. Las caderas se mantienen bajas y el peso se asienta por el pecho, no por los brazos."
    },
    {
      "term": "Yon",
      "reading": "四",
      "group": "name-parts",
      "meaning": "Four.",
      "note": "Yonkyo is the fourth teaching in the ikkyo–gokyo series.",
      "meaning_es": "Cuatro.",
      "note_es": "Yonkyo es la cuarta enseñanza de la serie ikkyo–gokyo."
    },
    {
      "term": "Ate",
      "reading": "当て",
      "group": "name-parts",
      "meaning": "Strike",
      "note": "The strike in ude ate and ashi ate. It is the act; atemi is the striking technique or the family.",
      "meaning_es": "Golpe",
      "note_es": "El golpe en ude ate y ashi ate. Es la acción; atemi es la técnica de golpe o la familia."
    },
    {
      "term": "Basami",
      "reading": "挟み",
      "group": "name-parts",
      "meaning": "Scissors",
      "note": "A scissoring action, as in kani basami: the legs close like scissors around the body, not the knee.",
      "meaning_es": "Tijeras",
      "note_es": "Una acción de tijera, como en kani basami: las piernas se cierran como tijeras alrededor del cuerpo, no de la rodilla."
    },
    {
      "term": "Daki",
      "reading": "抱き",
      "group": "name-parts",
      "meaning": "Embrace, hug",
      "note": "A bear hug or body embrace. Daki wakare separates the embrace by throwing uke away.",
      "meaning_es": "Abrazo",
      "note_es": "Un abrazo de oso o de cuerpo. Daki wakare separa el abrazo proyectando a uke lejos."
    },
    {
      "term": "Fumikiri",
      "reading": "踏切",
      "group": "name-parts",
      "meaning": "Cutting kick",
      "note": "A side kick that cuts across the target with the edge of the foot; yoko fumikiri is the side version.",
      "meaning_es": "Patada de corte",
      "note_es": "Una patada lateral que corta el objetivo con el borde del pie; yoko fumikiri es la versión lateral."
    },
    {
      "term": "Fumikomi",
      "reading": "踏込み",
      "group": "name-parts",
      "meaning": "Stomp kick",
      "note": "A downward stomp with the foot or heel; yoko fumikomi drives it to the side.",
      "meaning_es": "Patada de pisotón",
      "note_es": "Un pisotón descendente con el pie o el talón; yoko fumikomi lo lleva al lado."
    },
    {
      "term": "Go",
      "reading": "五",
      "group": "name-parts",
      "meaning": "Five",
      "note": "The number five, as in gokyo, the fifth teaching. Do not confuse it with goshi (hip).",
      "meaning_es": "Cinco",
      "note_es": "El número cinco, como en gokyo, la quinta enseñanza. No lo confundas con goshi (cadera)."
    },
    {
      "term": "Gokyo",
      "reading": "五教",
      "group": "name-parts",
      "meaning": "Fifth teaching",
      "note": "The fifth wrist lock in the ikkyo–gokyo series. It is not the Gokyo throw sets; the Tanto form uses it as a knife control.",
      "meaning_es": "Quinta enseñanza",
      "note_es": "La quinta luxación de muñeca de la serie ikkyo–gokyo. No son los conjuntos de proyecciones Gokyo; el kata de Tanto la usa como control del cuchillo."
    },
    {
      "term": "Hane",
      "reading": "跳ね",
      "group": "name-parts",
      "meaning": "Spring",
      "note": "A springing action, as in hane goshi: the leg snaps up like a spring rather than swinging.",
      "meaning_es": "Resorte",
      "note_es": "Una acción de resorte, como en hane goshi: la pierna salta como un resorte en vez de balancearse."
    },
    {
      "term": "Hikikomi",
      "reading": "引込み",
      "group": "name-parts",
      "meaning": "Pull in",
      "note": "Pulling uke down and into you, as in hikikomi gaeshi, where the pull becomes a reversal.",
      "meaning_es": "Atraer hacia dentro",
      "note_es": "Tirar de uke hacia abajo y hacia ti, como en hikikomi gaeshi, donde el tirón se convierte en inversión."
    },
    {
      "term": "Kaiten",
      "reading": "回転",
      "group": "name-parts",
      "meaning": "Rotation",
      "note": "A rotation, as in kaiten nage: uke's body turns over rather than being lifted.",
      "meaning_es": "Rotación",
      "note_es": "Una rotación, como en kaiten nage: el cuerpo de uke gira en vez de ser levantado."
    },
    {
      "term": "Kakete",
      "reading": "掛け手",
      "group": "name-parts",
      "meaning": "Hooking hand",
      "note": "A hooking reception: the hand catches and redirects the attack instead of meeting it head-on.",
      "meaning_es": "Mano que engancha",
      "note_es": "Una recepción con gancho: la mano atrapa y redirige el ataque en vez de recibirlo de frente."
    },
    {
      "term": "Kakiwake",
      "reading": "掻き分け",
      "group": "name-parts",
      "meaning": "To wedge apart",
      "note": "To open a path by wedging the arms apart, as in kakiwake uke.",
      "meaning_es": "Abrir en cuña",
      "note_es": "Abrir un camino separando los brazos en cuña, como en kakiwake uke."
    },
    {
      "term": "Kani",
      "reading": "蟹",
      "group": "name-parts",
      "meaning": "Crab",
      "note": "The crab in kani basami, where the legs scissor around the body.",
      "meaning_es": "Cangrejo",
      "note_es": "El cangrejo de kani basami, donde las piernas tijerean alrededor del cuerpo."
    },
    {
      "term": "Kibisu",
      "reading": "踵",
      "group": "name-parts",
      "meaning": "Heel",
      "note": "The heel, as in kibisu gaeshi. The same sound also appears in kibisu, the back of the heel.",
      "meaning_es": "Talón",
      "note_es": "El talón, como en kibisu gaeshi. El mismo sonido aparece en kibisu, la parte posterior del talón."
    },
    {
      "term": "Kime",
      "reading": "極め",
      "group": "name-parts",
      "meaning": "Decision, focus",
      "note": "Decision or focus. Kime no Kata is the form of decision; ude kime nage locks the arm as it throws.",
      "meaning_es": "Decisión, foco",
      "note_es": "Decisión o foco. Kime no Kata es la kata de la decisión; ude kime nage bloquea el brazo al proyectar."
    },
    {
      "term": "Kodokan",
      "reading": "講道館",
      "group": "name-parts",
      "meaning": "The Kodokan",
      "note": "The Kodokan institute in Tokyo, founded by Jigoro Kano. Kodokan Goshin Jutsu is its modern self-defence form.",
      "meaning_es": "El Kodokan",
      "note_es": "El instituto Kodokan de Tokio, fundado por Jigoro Kano. Kodokan Goshin Jutsu es su kata moderna de autodefensa."
    },
    {
      "term": "Kuchiki",
      "reading": "朽木",
      "group": "name-parts",
      "meaning": "Dead tree",
      "note": "A dead tree, as in kuchiki taoshi: uke is toppled like a dead trunk, straight down.",
      "meaning_es": "Árbol seco",
      "note_es": "Un árbol seco, como en kuchiki taoshi: uke cae como un tronco muerto, recto."
    },
    {
      "term": "Makikomi",
      "reading": "巻込",
      "group": "name-parts",
      "meaning": "Wrapping throw",
      "note": "A family of wrapping sacrifice throws: the arm wraps uke's body and both go down together. The reference is soto makikomi.",
      "meaning_es": "Proyección envolvente",
      "note_es": "Una familia de proyecciones de sacrificio envolventes: el brazo envuelve el cuerpo de uke y los dos caen juntos. La referencia es soto makikomi."
    },
    {
      "term": "Mata",
      "reading": "股",
      "group": "name-parts",
      "meaning": "Thigh, crotch",
      "note": "The inner thigh, as in uchi mata. The throw turns uke over that thigh.",
      "meaning_es": "Muslo, entrepierna",
      "note_es": "La cara interna del muslo, como en uchi mata. La proyección gira a uke sobre ese muslo."
    },
    {
      "term": "Ryote",
      "reading": "両手",
      "group": "name-parts",
      "meaning": "Both hands",
      "note": "Both hands, as in ryote jime (two-hand choke) and ryote dori (two-hand hold).",
      "meaning_es": "Ambas manos",
      "note_es": "Las dos manos, como en ryote jime (estrangulación a dos manos) y ryote dori (agarre a dos manos)."
    },
    {
      "term": "Sankaku",
      "reading": "三角",
      "group": "name-parts",
      "meaning": "Triangle",
      "note": "A triangle. Sankaku jime is the triangle choke; sankaku gatame is the triangle lock. The ending decides the family.",
      "meaning_es": "Triángulo",
      "note_es": "Un triángulo. Sankaku jime es la estrangulación en triángulo; sankaku gatame es la luxación en triángulo. El final decide la familia."
    },
    {
      "term": "Sode",
      "reading": "袖",
      "group": "name-parts",
      "meaning": "Sleeve",
      "note": "The sleeve, as in sode guruma jime: the sleeve is fed across the neck and closed like a wheel.",
      "meaning_es": "Manga",
      "note_es": "La manga, como en sode guruma jime: la manga se pasa por el cuello y se cierra como una rueda."
    },
    {
      "term": "Sumi",
      "reading": "隅",
      "group": "name-parts",
      "meaning": "Corner",
      "note": "A corner, as in sumi gaeshi: uke is turned into the corner rather than straight back.",
      "meaning_es": "Esquina",
      "note_es": "Una esquina, como en sumi gaeshi: uke se gira hacia la esquina, no recto atrás."
    },
    {
      "term": "Tambo",
      "reading": "短棒",
      "group": "name-parts",
      "meaning": "Short stick",
      "note": "A short wooden stick. The Tambo Jitsu no Kata is the third-dan stick form; the weapon is always a wooden replica.",
      "meaning_es": "Bastón corto",
      "note_es": "Un bastón corto de madera. El Tambo Jitsu no Kata es la kata de bastón del tercer dan; el arma es siempre una réplica de madera."
    },
    {
      "term": "Tani",
      "reading": "谷",
      "group": "name-parts",
      "meaning": "Valley",
      "note": "A valley, as in tani otoshi: uke drops into the space behind them like a valley.",
      "meaning_es": "Valle",
      "note_es": "Un valle, como en tani otoshi: uke cae al espacio detrás de él como un valle."
    },
    {
      "term": "Tanto",
      "reading": "短刀",
      "group": "name-parts",
      "meaning": "Knife, dagger",
      "note": "A short knife. The Tanto Jitsu no Kata is the third-dan knife form; only a wooden replica is used.",
      "meaning_es": "Cuchillo, daga",
      "note_es": "Un cuchillo corto. El Tanto Jitsu no Kata es la kata de cuchillo del tercer dan; solo se usa una réplica de madera."
    },
    {
      "term": "Taoshi",
      "reading": "倒し",
      "group": "name-parts",
      "meaning": "Topple",
      "note": "To topple or bring down, as in kuchiki taoshi. It is a straight drop, not a wheel.",
      "meaning_es": "Derribo",
      "note_es": "Derribar o hacer caer, como en kuchiki taoshi. Es una caída recta, no una rueda."
    },
    {
      "term": "Tawara",
      "reading": "俵",
      "group": "name-parts",
      "meaning": "Rice bale",
      "note": "A rice bale, as in tawara gaeshi: uke is rolled over like a bale.",
      "meaning_es": "Fardo de arroz",
      "note_es": "Un fardo de arroz, como en tawara gaeshi: uke rueda como un fardo."
    },
    {
      "term": "Tobi",
      "reading": "跳び",
      "group": "name-parts",
      "meaning": "Jump",
      "note": "A jump, as in mae tobi geri: the kick is delivered while airborne.",
      "meaning_es": "Salto",
      "note_es": "Un salto, como en mae tobi geri: la patada se lanza en el aire."
    },
    {
      "term": "Tsukkomi",
      "reading": "突込",
      "group": "name-parts",
      "meaning": "Thrust in",
      "note": "A thrust in, as in tsukkomi jime: the collar hand drives into the neck.",
      "meaning_es": "Empuje hacia dentro",
      "note_es": "Un empuje hacia dentro, como en tsukkomi jime: la mano de la solapa entra en el cuello."
    },
    {
      "term": "Utsuri",
      "reading": "移り",
      "group": "name-parts",
      "meaning": "Change, transfer",
      "note": "A change, as in utsuri goshi: the hip switches to the other side when the first throw is blocked.",
      "meaning_es": "Cambio, traslado",
      "note_es": "Un cambio, como en utsuri goshi: la cadera cambia al otro lado cuando se bloquea la primera proyección."
    },
    {
      "term": "Wakare",
      "reading": "分れ",
      "group": "name-parts",
      "meaning": "Separation",
      "note": "Separation, as in daki wakare: the embrace is broken by throwing uke away.",
      "meaning_es": "Separación",
      "note_es": "Separación, como en daki wakare: el abrazo se rompe proyectando a uke lejos."
    },
    {
      "term": "Yama",
      "reading": "山",
      "group": "name-parts",
      "meaning": "Mountain",
      "note": "A mountain. Yama tsuki is the mountain-shaped two-level thrust; yama arashi is the mountain storm.",
      "meaning_es": "Montaña",
      "note_es": "Una montaña. Yama tsuki es el empuje a dos niveles en forma de montaña; yama arashi es la tormenta de montaña."
    },
    {
      "term": "Yubi",
      "reading": "指",
      "group": "name-parts",
      "meaning": "Finger",
      "note": "A finger, as in yubi kansetsu. It is a small joint: pressure is measured in millimetres, not kilos.",
      "meaning_es": "Dedo",
      "note_es": "Un dedo, como en yubi kansetsu. Es una articulación pequeña: la presión se mide en milímetros, no en kilos."
    },
    {
      "term": "Goshin",
      "reading": "護身",
      "group": "name-parts",
      "meaning": "Self-defence",
      "note": "Self-defence. Kodokan Goshin Jutsu is the modern Kodokan form, unarmed and against dagger, stick and pistol.",
      "meaning_es": "Autodefensa",
      "note_es": "Autodefensa. Kodokan Goshin Jutsu es la forma moderna del Kodokan, sin armas y contra daga, bastón y pistola."
    },
    {
      "term": "Katana",
      "reading": "刀",
      "group": "name-parts",
      "meaning": "Sword",
      "note": "A sword. In the programme all weapons, including katana, must be wooden replicas.",
      "meaning_es": "Espada",
      "note_es": "Una espada. En el programa todas las armas, incluida la katana, deben ser réplicas de madera."
    },
    {
      "term": "Arashi",
      "reading": "嵐",
      "group": "name-parts",
      "meaning": "Storm",
      "note": "Yama arashi is the mountain storm, a double-leg sweep.",
      "meaning_es": "Tormenta",
      "note_es": "Yama arashi es la tormenta de montaña, un barrido de las dos piernas."
    }
  ]
};
