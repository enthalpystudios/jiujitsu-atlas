/* Learning-mode content for the Jiu-Jitsu Name Atlas.
   Everything here is curated; everything derivable (name parts, senses,
   minimal pairs, technique families) is computed in learn.js.
   A second martial art only needs its own data.js + a file like this one. */
window.ATLAS_LEARN_DATA = {
  packId: "rfejyda-jiujitsu",
  version: 2,

  /* Families are the last meaningful atom of a name. The engine assigns a
     technique to the family of its last part when that term is listed here;
     otherwise it falls back to the category. */
  families: [
    { id: "gari", termId: "gari", name: "Gari", meaning: { en: "Reap", es: "Siega" } },
    { id: "guruma", termId: "guruma", name: "Guruma", meaning: { en: "Wheel", es: "Rueda" } },
    { id: "harai", termId: "harai", name: "Harai", meaning: { en: "Sweep", es: "Barrido" } },
    { id: "barai", termId: "barai", name: "Barai", meaning: { en: "Sweep", es: "Barrido" } },
    { id: "otoshi", termId: "otoshi", name: "Otoshi", meaning: { en: "Drop", es: "Caída" } },
    { id: "gaeshi", termId: "gaeshi", name: "Gaeshi", meaning: { en: "Reversal", es: "Inversión" } },
    { id: "gatame", termId: "gatame", name: "Gatame", meaning: { en: "Hold", es: "Control" } },
    { id: "jime", termId: "jime", name: "Jime", meaning: { en: "Choke", es: "Estrangulación" } },
    { id: "ukemi", termId: "ukemi", name: "Ukemi", meaning: { en: "Breakfall", es: "Caída segura" } },
    { id: "uke", termId: "uke", name: "Uke", meaning: { en: "Receive / block", es: "Recibir / bloquear" } },
    { id: "tsuki", termId: "tsuki", name: "Tsuki", meaning: { en: "Thrust", es: "Empuje" } },
    { id: "geri", termId: "geri", name: "Geri", meaning: { en: "Kick", es: "Patada" } },
    { id: "uchi", termId: "uchi", name: "Uchi", meaning: { en: "Strike / inside", es: "Golpe / interior" } },
    { id: "dachi", termId: "dachi", name: "Dachi", meaning: { en: "Stance", es: "Posición" } },
    { id: "kansetsu", termId: "kansetsu", name: "Kansetsu", meaning: { en: "Joint", es: "Articulación" } },
    { id: "nukite", termId: "nukite", name: "Nukite", meaning: { en: "Spear hand", es: "Mano en lanza" } },
    { id: "ken", termId: "ken", name: "Ken", meaning: { en: "Fist", es: "Puño" } }
  ],

  /* The patterns the app can use as cloze frames. Examples must be real
     techniques in data.js; the validator checks them. */
  grammar: [
    {
      id: "size-direction-action",
      pattern: "{size} + {direction} + {action}",
      examples: ["O Soto Gari", "Ko Uchi Gari"],
      explanation: {
        en: "Read a name left to right: first how big, then which way, then what happens.",
        es: "Lee el nombre de izquierda a derecha: primero el tamaño, luego la dirección y por último la acción."
      }
    },
    {
      id: "direction-foot-sweep",
      pattern: "{direction} + {foot} + {sweep}",
      examples: ["De Ashi Harai", "Okuri Ashi Harai"],
      explanation: {
        en: "The direction tells you how the foot is taken; harai/barai is the sweep.",
        es: "La dirección dice cómo se toma el pie; harai/barai es el barrido."
      }
    },
    {
      id: "body-wheel",
      pattern: "{body} + {wheel}",
      examples: ["Koshi Guruma", "Hiza Guruma"],
      explanation: {
        en: "The body part is the wheel: hip wheel, knee wheel.",
        es: "La parte del cuerpo es la rueda: rueda de cadera, rueda de rodilla."
      }
    },
    {
      id: "size-direction-drop",
      pattern: "{size} + {direction} + {drop}",
      examples: ["O Soto Otoshi", "Tai Otoshi"],
      explanation: {
        en: "The same shape as the reap, but the body drops instead of cutting.",
        es: "La misma forma que la siega, pero el cuerpo cae en vez de segar."
      }
    },
    {
      id: "x-gatame",
      pattern: "{x} + {hold}",
      examples: ["Kesa Gatame", "Yoko Shiho Gatame"],
      explanation: {
        en: "Gatame closes the name: the technique is a hold, and x says which hold.",
        es: "Gatame cierra el nombre: la técnica es un control, y x dice cuál."
      }
    },
    {
      id: "x-jime",
      pattern: "{x} + {choke}",
      examples: ["Kata Juji Jime", "Okuri Eri Jime"],
      explanation: {
        en: "Jime closes the name: a choke. The earlier words say how it is applied.",
        es: "Jime cierra el nombre: una estrangulación. Las palabras anteriores dicen cómo se aplica."
      }
    },
    {
      id: "x-gaeshi",
      pattern: "{x} + {reversal}",
      examples: ["Kote Gaeshi", "Kuzure Kote Gaeshi"],
      explanation: {
        en: "Gaeshi means reversal or turn-over; kuzure marks a modified version.",
        es: "Gaeshi significa inversión o giro; kuzure marca una versión modificada."
      }
    },
    {
      id: "x-dachi",
      pattern: "{x} + {stance}",
      examples: ["Zenkutsu Dachi", "Kokutsu Dachi"],
      explanation: {
        en: "Dachi is a stance; the first word describes the shape of the legs.",
        es: "Dachi es una posición; la primera palabra describe la forma de las piernas."
      }
    },
    {
      id: "x-ukemi",
      pattern: "{x} + {breakfall}",
      examples: ["Mae Ukemi", "Ushiro Ukemi"],
      explanation: {
        en: "Ukemi is the safe fall; the direction tells you which way the body goes.",
        es: "Ukemi es la caída segura; la dirección dice hacia dónde va el cuerpo."
      }
    }
  ],

  /* One line per core atom: a plain-language definition (never a gloss that
     needs its own dictionary), the memory hook, and the words it is most
     easily confused with — because a word is learned by contrast. */
  termExtra: {
    kihon: {
      mnemonic: { en: "The floor everything else stands on.", es: "El suelo sobre el que se apoya todo lo demás." },
      definition: {
        en: "The basics: posture, stances, footwork, grips and breakfalls. Kihon is the foundation under every technique, not a technique of its own.",
        es: "Lo básico: postura, posiciones, desplazamientos, agarres y caídas. El kihon es la base de toda técnica, no una técnica en sí."
      }
    },
    tori: {
      mnemonic: { en: "The one who takes the action.", es: "El que realiza la acción." },
      definition: {
        en: "The person who performs the technique in paired practice: the one who throws, pins or locks.",
        es: "La persona que realiza la técnica en la práctica por parejas: la que proyecta, inmoviliza o luxa."
      }
    },
    uke: {
      mnemonic: { en: "The one who receives, and the act of receiving.", es: "El que recibe, y el acto de recibir." },
      definition: {
        en: "The person who receives the technique; also the verb to receive. In uke waza it is a block or deflection.",
        es: "La persona que recibe la técnica; también el verbo recibir. En uke waza es un bloqueo o desvío."
      }
    },
    rei: {
      mnemonic: { en: "The bow that opens and closes the room.", es: "El saludo que abre y cierra la sala." },
      definition: {
        en: "A bow: the standing (ritsu rei) or seated (za rei) greeting that opens and closes practice.",
        es: "Un saludo: el saludo de pie (ritsu rei) o sentado (za rei) que abre y cierra la práctica."
      }
    },
    dojo: {
      mnemonic: { en: "The place where the practice lives.", es: "El lugar donde vive la práctica." },
      definition: {
        en: "The training hall: the room, and the group that practices in it.",
        es: "El lugar de entrenamiento: la sala y el grupo que practica en ella."
      }
    },
    sensei: {
      mnemonic: { en: "One who has gone before.", es: "El que ha ido antes." },
      definition: {
        en: "The teacher: literally ‘one who has gone before’, the person who guides the practice.",
        es: "El maestro: literalmente «el que ha ido antes», la persona que guía la práctica."
      }
    },
    kuzushi: {
      mnemonic: { en: "Break the balance before you move.", es: "Rompe el equilibrio antes de moverte." },
      definition: {
        en: "Breaking balance: the first phase of a throw, where uke’s weight is taken off their base.",
        es: "La ruptura del equilibrio: la primera fase de una proyección, en la que el peso de uke sale de su base."
      }
    },
    tsukuri: {
      mnemonic: { en: "Make the entry after the balance is gone.", es: "Haz la entrada cuando el equilibrio ya se fue." },
      definition: {
        en: "Making the entry: turning the body and fitting into the throw after kuzushi.",
        es: "La entrada: girar el cuerpo y encajar en la proyección después del kuzushi."
      }
    },
    kake: {
      mnemonic: { en: "The finish: commit and complete.", es: "El final: comprometerse y completar." },
      definition: {
        en: "The finish: the moment the throw, pin or lock is completed.",
        es: "El final: el momento en que se completa la proyección, la inmovilización o la luxación."
      }
    },
    gari: {
      mnemonic: { en: "A sickle reaping the leg away.", es: "Una hoz que siega la pierna." },
      definition: {
        en: "A reap: the leg is cut out from under your partner, the way a scythe cuts a stalk. The leg is not lifted away (that is a sweep) and it is not a straight drop.",
        es: "Una siega: la pierna se corta por debajo del compañero, como una hoz corta un tallo. No se levanta (eso es un barrido) ni es una caída vertical."
      },
      confusedWith: ["harai", "otoshi", "guruma"]
    },
    harai: {
      mnemonic: { en: "A sweep that clears the leg.", es: "Un barrido que despeja la pierna." },
      definition: {
        en: "A sweep: the foot is brushed sideways out from under your partner. You take the leg away rather than cutting it down.",
        es: "Un barrido: el pie se lleva de lado por debajo del compañero. Le quitas la pierna en vez de cortarla hacia abajo."
      },
      confusedWith: ["gari", "otoshi"]
    },
    barai: {
      mnemonic: { en: "The same sweep, voiced after a consonant.", es: "El mismo barrido, sonando tras consonante." },
      definition: {
        en: "The same word as harai (sweep). It is voiced as barai when it follows another sound, as in gedan barai.",
        es: "La misma palabra que harai (barrido). Suena barai cuando va detrás de otro sonido, como en gedan barai."
      },
      confusedWith: ["harai", "gari"]
    },
    otoshi: {
      mnemonic: { en: "A drop, not a reap.", es: "Una caída, no una siega." },
      definition: {
        en: "A drop: your partner goes straight down with little or no turning, like a weight let go.",
        es: "Una caída: el compañero baja en vertical, con poco o ningún giro, como un peso que se suelta."
      },
      confusedWith: ["gari", "guruma"]
    },
    guruma: {
      mnemonic: { en: "A wheel: the body turns over it.", es: "Una rueda: el cuerpo gira sobre ella." },
      definition: {
        en: "A wheel: the body rolls over your hip or knee like a wheel turning over.",
        es: "Una rueda: el cuerpo rueda sobre tu cadera o tu rodilla, como una rueda que gira."
      },
      confusedWith: ["gari", "otoshi"]
    },
    gaeshi: {
      mnemonic: { en: "Turn it over: a reversal.", es: "Darle la vuelta: una inversión." },
      definition: {
        en: "A reversal: the same attack is turned back the other way — often against the wrist.",
        es: "Una inversión: el mismo ataque se le da la vuelta, a menudo contra la muñeca."
      },
      confusedWith: ["guruma"]
    },
    gatame: {
      mnemonic: { en: "A hold that fixes the position.", es: "Un control que fija la posición." },
      definition: {
        en: "A hold or pin: the position is fixed and held, usually on the ground. It controls — it does not choke or bend a joint.",
        es: "Un control o inmovilización: la posición se fija y se mantiene, normalmente en el suelo. Controla; no estrangula ni fuerza una articulación."
      },
      confusedWith: ["jime", "kansetsu"]
    },
    jime: {
      mnemonic: { en: "A choke: the collar closes.", es: "Una estrangulación: el cuello se cierra." },
      definition: {
        en: "A choke: pressure on the neck, using the collar, the forearm or the legs.",
        es: "Una estrangulación: presión en el cuello, con el cuello de la chaqueta, el antebrazo o las piernas."
      },
      confusedWith: ["gatame", "kansetsu"]
    },
    kansetsu: {
      mnemonic: { en: "A joint of the body.", es: "Una articulación del cuerpo." },
      definition: {
        en: "A joint: this family bends or twists a joint (elbow, wrist) the wrong way.",
        es: "Una articulación: esta familia dobla o gira una articulación (codo, muñeca) al revés."
      },
      confusedWith: ["gatame", "jime"]
    },
    ukemi: {
      mnemonic: { en: "Receiving the ground safely.", es: "Recibir el suelo con seguridad." },
      definition: {
        en: "A breakfall: the safe way to receive the ground — you spread the landing over your body instead of fighting it.",
        es: "Una caída segura: la forma segura de recibir el suelo; repartes el golpe por el cuerpo en vez de resistirlo."
      }
    },
    ashi: {
      mnemonic: { en: "Foot or leg — the base you take away.", es: "Pie o pierna: la base que quitas." },
      definition: {
        en: "The foot or leg: the base you take away in a sweep or a reap.",
        es: "El pie o la pierna: la base que quitas en un barrido o una siega."
      }
    },
    soto: {
      mnemonic: { en: "Outside the body.", es: "Fuera del cuerpo." },
      definition: {
        en: "Outside: the action goes around the outside of your partner's body or leg.",
        es: "Exterior: la acción va por el lado de fuera del cuerpo o la pierna."
      },
      confusedWith: ["uchi"]
    },
    uchi: {
      mnemonic: { en: "Inside — or a strike, depending on the name.", es: "Dentro — o un golpe, según el nombre." },
      definition: {
        en: "Two different words share this sound: 内 inside, and 打ち a strike. The kanji tells you which; in a throwing name it is usually inside.",
        es: "Dos palabras comparten este sonido: 内 (dentro) y 打ち (golpe). El kanji te dice cuál; en un nombre de proyección suele ser dentro."
      },
      confusedWith: ["soto"]
    },
    mae: {
      mnemonic: { en: "Front.", es: "Delante." },
      definition: { en: "Front: forwards, the direction you are facing.", es: "Delante: hacia delante, la dirección a la que miras." },
      confusedWith: ["ushiro"]
    },
    ushiro: {
      mnemonic: { en: "Behind.", es: "Detrás." },
      definition: { en: "Behind: to the back.", es: "Detrás: hacia atrás." },
      confusedWith: ["mae"]
    },
    yoko: {
      mnemonic: { en: "Side.", es: "Lado." },
      definition: { en: "Side: to the side, not the front or back.", es: "Lado: hacia el costado, ni delante ni detrás." }
    },
    ura: {
      mnemonic: { en: "The back or hidden side.", es: "El reverso o lado oculto." },
      definition: {
        en: "The back or hidden side: the reverse of the usual grip or direction.",
        es: "El reverso o lado oculto: lo contrario del agarre o la dirección habitual."
      }
    },
    o: {
      mnemonic: { en: "Major: the big version.", es: "Mayor: la versión grande." },
      definition: { en: "Major or great: the big, full version. The opposite of ko.", es: "Grande o mayor: la versión grande y completa. Lo contrario de ko." },
      confusedWith: ["ko"]
    },
    ko: {
      mnemonic: { en: "Minor: the small version.", es: "Menor: la versión pequeña." },
      definition: { en: "Minor or small: the small version. The opposite of o.", es: "Pequeño o menor: la versión pequeña. Lo contrario de o." },
      confusedWith: ["o"]
    },
    kuzure: {
      mnemonic: { en: "Modified: the shape is broken on purpose.", es: "Modificado: la forma se rompe a propósito." },
      definition: {
        en: "Modified: the same technique held differently — the shape is broken on purpose, not a mistake.",
        es: "Modificado: la misma técnica con otro agarre; la forma se rompe a propósito, no es un error."
      }
    },
    "goshi-koshi": {
      mnemonic: { en: "The hip is the hinge.", es: "La cadera es la bisagra." },
      definition: {
        en: "The hip. Spoken koshi on its own, and goshi inside a compound (harai goshi, uki goshi).",
        es: "La cadera. Se dice koshi solo, y goshi dentro de una palabra compuesta (harai goshi, uki goshi)."
      },
      confusedWith: ["tai"]
    },
    tai: {
      mnemonic: { en: "The body itself.", es: "El cuerpo mismo." },
      definition: {
        en: "The body itself: the whole body is dropped or turned, not just a limb.",
        es: "El cuerpo mismo: se deja caer o gira todo el cuerpo, no solo un miembro."
      },
      confusedWith: ["goshi-koshi"]
    },
    kesa: {
      mnemonic: { en: "A scarf worn diagonally across the chest.", es: "Una bufanda cruzada en diagonal sobre el pecho." },
      definition: {
        en: "A scarf: the arm and head are held diagonally across the body, the way a scarf crosses a shoulder.",
        es: "Una bufanda: el brazo y la cabeza se sujetan en diagonal, como una bufanda cruza un hombro."
      },
      confusedWith: ["shiho"]
    },
    shiho: {
      mnemonic: { en: "Four directions: the body is pinned from four sides.", es: "Cuatro direcciones: el cuerpo se fija por cuatro lados." },
      definition: {
        en: "Four directions: the body is pinned from four sides, not just one like a scarf hold.",
        es: "Cuatro direcciones: el cuerpo se fija por los cuatro lados, no por uno solo como la bufanda."
      },
      confusedWith: ["kesa"]
    },
    juji: {
      mnemonic: { en: "A cross, like the character 十.", es: "Una cruz, como el carácter 十." },
      definition: {
        en: "A cross: two things — arms or sleeves — meet at right angles, like the character 十.",
        es: "Una cruz: dos cosas (brazos o mangas) se cruzan en ángulo recto, como el carácter 十."
      }
    },
    kata: {
      mnemonic: { en: "One side, the shoulder, or a form — read the kanji.", es: "Un lado, el hombro o una forma: fíjate en el kanji." },
      definition: {
        en: "Three different words share this sound: 型 a form, 肩 the shoulder, and 片 single / one side.",
        es: "Tres palabras comparten este sonido: 型 (forma), 肩 (hombro) y 片 (un lado)."
      }
    },
    dachi: {
      mnemonic: { en: "A stance: how you stand.", es: "Una posición: cómo estás de pie." },
      definition: { en: "A stance: how you stand, the shape of the legs.", es: "Una posición: cómo estás de pie, la forma de las piernas." },
      confusedWith: ["ukemi"]
    },
    tsuki: {
      mnemonic: { en: "A thrust or punch.", es: "Un empuje o puñetazo." },
      definition: { en: "A thrust or straight punch, driving forward.", es: "Un empuje o puñetazo recto, hacia delante." },
      confusedWith: ["geri", "uchi"]
    },
    geri: {
      mnemonic: { en: "A kick.", es: "Una patada." },
      definition: { en: "A kick.", es: "Una patada." },
      confusedWith: ["tsuki"]
    },
    ude: {
      mnemonic: { en: "The arm.", es: "El brazo." },
      definition: { en: "The forearm or arm.", es: "El antebrazo o el brazo." }
    },
    waza: {
      mnemonic: { en: "A technique — it closes the name of a family.", es: "Una técnica: cierra el nombre de una familia." },
      definition: {
        en: "A technique, or a whole set of them. It ends the name of a family (nage waza, katame waza).",
        es: "Una técnica, o todo un conjunto. Cierra el nombre de una familia (nage waza, katame waza)."
      }
    },
    mawari: { mnemonic: { en: "Turning around.", es: "Girando." }, definition: { en: "Turning around.", es: "Girando." } },
    mawashi: { mnemonic: { en: "Circular, like a roundhouse.", es: "Circular, como un giro." }, definition: { en: "Circular, like a roundhouse.", es: "Circular, como un giro." } },

    atama: {
      mnemonic: { en: "The head — the flat forehead is the tool, not the crown.", es: "La cabeza: la frente plana es la herramienta, no la coronilla." },
      definition: { en: "The head. In atama waza it is the striking surface, driven by the legs and hips.", es: "La cabeza. En atama waza es la superficie de golpeo, impulsada por piernas y cadera." }
    },
    ippon: {
      mnemonic: { en: "One — one finger, one knuckle, one point.", es: "Uno: un dedo, un nudillo, un punto." },
      definition: { en: "One, in the long Japanese count. It counts the finger in ippon nukite and the knuckle in ippon ken.", es: "Uno, en la cuenta larga japonesa. Cuenta el dedo en ippon nukite y el nudillo en ippon ken." },
      confusedWith: ["nihon", "yonhon"]
    },
    nihon: {
      mnemonic: { en: "Two fingers.", es: "Dos dedos." },
      definition: { en: "Two, in the long count. Nihon nukite uses the index and middle fingers.", es: "Dos, en la cuenta larga. Nihon nukite usa índice y medio." },
      confusedWith: ["ippon", "yonhon"]
    },
    yonhon: {
      mnemonic: { en: "Four fingers — the whole spear hand.", es: "Cuatro dedos: la mano en lanza completa." },
      definition: { en: "Four, in the long count. Yonhon nukite uses the four fingers together.", es: "Cuatro, en la cuenta larga. Yonhon nukite usa los cuatro dedos juntos." },
      confusedWith: ["ippon", "nihon"]
    },
    nukite: {
      mnemonic: { en: "A spear hand: fingers straight, hand braced.", es: "Mano en lanza: dedos rectos, mano reforzada." },
      definition: { en: "A spear hand. The fingers strike straight and the hand is braced; the count word says how many fingers.", es: "Mano en lanza. Los dedos golpean rectos y la mano va reforzada; la palabra de cuenta dice cuántos dedos." },
      confusedWith: ["ken"]
    },
    hira: {
      mnemonic: { en: "Flat — a flat fist.", es: "Plano: un puño plano." },
      definition: { en: "Flat. Hiraken is the flat fist, striking with the ridge of the first knuckles.", es: "Plano. Hiraken es el puño plano, que golpea con la línea de los primeros nudillos." }
    },
    nakadaka: {
      mnemonic: { en: "The middle knuckle raised.", es: "El nudillo medio elevado." },
      definition: { en: "Middle raised. Nakadaka ippon ken puts the middle knuckle forward, braced by the thumb.", es: "Medio elevado. Nakadaka ippon ken adelanta el nudillo medio, reforzado por el pulgar." },
      confusedWith: ["ippon"]
    },
    sokutei: {
      mnemonic: { en: "The sole of the foot.", es: "La planta del pie." },
      definition: { en: "The sole of the foot. Sokutei osae uke presses it against a low attack.", es: "La planta del pie. Sokutei osae uke la presiona contra un ataque bajo." },
      confusedWith: ["sokuto"]
    },
    osae: {
      mnemonic: { en: "Press, pin — weight, not a strike.", es: "Presión, inmovilizar: peso, no un golpe." },
      definition: { en: "A press or pin. It is the weight in osae waza and the pressing action in sokutei/sokuto osae uke.", es: "Una presión o inmovilización. Es el peso en osae waza y la acción de presionar en sokutei/sokuto osae uke." },
      confusedWith: ["gatame", "uke"]
    },
    sokuto: {
      mnemonic: { en: "The sword edge of the foot.", es: "El canto del pie, como un sable." },
      definition: { en: "The foot edge, the blade of the foot. Sokuto osae uke presses it against a low kick.", es: "El canto del pie, la hoja del pie. Sokuto osae uke lo presiona contra una patada baja." },
      confusedWith: ["sokutei"]
    },
    sasae: {
      mnemonic: { en: "A support that blocks.", es: "Un apoyo que bloquea." },
      definition: { en: "Support or block. Sasae tsurikomi ashi blocks the advancing ankle while the hands lift and pull.", es: "Apoyo o bloqueo. Sasae tsurikomi ashi bloquea el tobillo que avanza mientras las manos elevan y tiran." },
      confusedWith: ["uke"]
    },
    tomoe: {
      mnemonic: { en: "A circle, like a comma turning over.", es: "Un círculo, como una coma que gira." },
      definition: { en: "A circle or comma shape. Tomoe nage throws uke in a circle over the planted foot.", es: "Un círculo o forma de coma. Tomoe nage proyecta a uke en círculo sobre el pie apoyado." },
      confusedWith: ["mawashi"]
    },
    nage: {
      mnemonic: { en: "A throw — the whole body sends uke over.", es: "Una proyección: todo el cuerpo envía a uke por encima." },
      definition: { en: "A throw. In tomoe nage it is the action; nage waza is the throwing family.", es: "Una proyección. En tomoe nage es la acción; nage waza es la familia de proyecciones." },
      confusedWith: ["otoshi", "gari"]
    },
    te: {
      mnemonic: { en: "The hand.", es: "La mano." },
      definition: { en: "The hand. Kata te jime is the single-hand choke; teisho is the palm heel.", es: "La mano. Kata te jime es la estrangulación a una mano; teisho es el talón de la mano." },
      confusedWith: ["teisho"]
    },
    mune: {
      mnemonic: { en: "The chest.", es: "El pecho." },
      definition: { en: "The chest. Mune gatame controls uke chest-to-chest.", es: "El pecho. Mune gatame controla a uke pecho contra pecho." }
    },
    yon: {
      mnemonic: { en: "Four — the fourth teaching.", es: "Cuatro: la cuarta enseñanza." },
      definition: { en: "Four. Yonkyo is the fourth teaching in the ikkyo–gokyo series.", es: "Cuatro. Yonkyo es la cuarta enseñanza de la serie ikkyo–gokyo." },
      confusedWith: ["yonhon"]
    },
    "ate": {
      kana: "あて",
      mnemonic: { en: "The strike itself: the contact you make with the arm or leg.", es: "El golpe en sí: el contacto que haces con el brazo o la pierna." },
      definition: { en: "The strike itself: the contact you make with the arm or leg. Atemi is the wider family of striking techniques.", es: "El golpe en sí: el contacto que haces con el brazo o la pierna. Atemi es la familia más amplia de técnicas de golpe." },
      confusedWith: ["atemi-waza","uchi"]
    },
    "basami": {
      kana: "ばさみ",
      mnemonic: { en: "Scissors: the legs close around the body.", es: "Tijeras: las piernas se cierran alrededor del cuerpo." },
      definition: { en: "Scissors: the legs close around the body. Kani basami is a crab-scissors throw, not a knee bar.", es: "Tijeras: las piernas se cierran alrededor del cuerpo. Kani basami es una proyección de tijera de cangrejo, no una llave de rodilla." },
      confusedWith: ["kani"]
    },
    "daki": {
      kana: "だき",
      mnemonic: { en: "An embrace or bear hug.", es: "Un abrazo." },
      definition: { en: "An embrace or bear hug. Daki wakare throws uke away to break it.", es: "Un abrazo. Daki wakare proyecta a uke lejos para romperlo." },
      confusedWith: ["wakare"]
    },
    "fumikiri": {
      kana: "ふみきり",
      mnemonic: { en: "A cutting side kick with the edge of the foot.", es: "Una patada lateral de corte con el borde del pie." },
      definition: { en: "A cutting side kick with the edge of the foot. Fumikomi stomps down; fumikiri cuts across.", es: "Una patada lateral de corte con el borde del pie. Fumikomi pisotea; fumikiri corta en diagonal." },
      confusedWith: ["fumikomi","geri"]
    },
    "fumikomi": {
      kana: "ふみこみ",
      mnemonic: { en: "A stomping kick driven down and across.", es: "Una patada de pisotón que baja y cruza." },
      definition: { en: "A stomping kick driven down and across. Fumikiri is the cutting version.", es: "Una patada de pisotón que baja y cruza. Fumikiri es la versión de corte." },
      confusedWith: ["fumikiri","geri"]
    },
    "go": {
      kana: "ご",
      mnemonic: { en: "Five.", es: "Cinco." },
      definition: { en: "Five. Gokyo is the fifth teaching; goshi is a hip, and the two sound close.", es: "Cinco. Gokyo es la quinta enseñanza; goshi es cadera, y suenan parecido." },
      confusedWith: ["yon","goshi-koshi"]
    },
    "gokyo": {
      kana: "ごきょう",
      mnemonic: { en: "The fifth wrist lock.", es: "La quinta luxación de muñeca." },
      definition: { en: "The fifth wrist lock. Not the Gokyo throw sets; the Tanto form uses the lock.", es: "La quinta luxación de muñeca. No son los conjuntos de proyecciones Gokyo; el kata de Tanto usa la luxación." },
      confusedWith: ["yon","kyo"]
    },
    "hane": {
      kana: "はね",
      mnemonic: { en: "A spring.", es: "Un resorte." },
      definition: { en: "A spring. Hane goshi snaps the leg up; it does not swing it.", es: "Un resorte. Hane goshi lanza la pierna arriba; no la balancea." },
      confusedWith: ["harai"]
    },
    "hikikomi": {
      kana: "ひきこみ",
      mnemonic: { en: "A pull-in.", es: "Un atraer hacia dentro." },
      definition: { en: "A pull-in. Hikikomi gaeshi pulls uke down and turns the pull into a reversal.", es: "Un atraer hacia dentro. Hikikomi gaeshi tira de uke y convierte el tirón en inversión." },
      confusedWith: ["gaeshi"]
    },
    "kaiten": {
      kana: "かいてん",
      mnemonic: { en: "A rotation.", es: "Una rotación." },
      definition: { en: "A rotation. Kaiten nage turns uke over rather than lifting them.", es: "Una rotación. Kaiten nage gira a uke en vez de levantarlo." },
      confusedWith: ["guruma"]
    },
    "kakete": {
      kana: "かけで",
      mnemonic: { en: "A hooking hand: it catches and redirects the attack.", es: "Una mano que engancha: atrapa y redirige el ataque." },
      definition: { en: "A hooking hand: it catches and redirects the attack.", es: "Una mano que engancha: atrapa y redirige el ataque." },
      confusedWith: ["uke"]
    },
    "kakiwake": {
      kana: "かきわけ",
      mnemonic: { en: "To wedge apart.", es: "Abrir en cuña." },
      definition: { en: "To wedge apart. Kakiwake uke opens the arms from the centre.", es: "Abrir en cuña. Kakiwake uke abre los brazos desde el centro." },
      confusedWith: ["uke"]
    },
    "kani": {
      kana: "かに",
      mnemonic: { en: "A crab.", es: "Un cangrejo." },
      definition: { en: "A crab. Kani basami scissors the legs around the body.", es: "Un cangrejo. Kani basami tijerea las piernas alrededor del cuerpo." },
      confusedWith: ["basami"]
    },
    "kibishu": {
      kana: "きびしゅ",
      mnemonic: { en: "The heel.", es: "El talón." },
      definition: { en: "The heel. The Kodokan spells it kibisu; the programme writes kibishu. Alias, not a correction.", es: "El talón. El Kodokan escribe kibisu; el programa escribe kibishu. Es un alias, no una corrección." },
      confusedWith: ["kakato"]
    },
    "kime": {
      kana: "きめ",
      mnemonic: { en: "Decision or focus.", es: "Decisión o foco." },
      definition: { en: "Decision or focus. Kime no Kata is the form of decision; ude kime nage locks the arm.", es: "Decisión o foco. Kime no Kata es la kata de la decisión; ude kime nage bloquea el brazo." },
      confusedWith: ["gatame"]
    },
    "kodokan": {
      kana: "こうどうかん",
      mnemonic: { en: "The Kodokan institute.", es: "El instituto Kodokan." },
      definition: { en: "The Kodokan institute. Kodokan Goshin Jutsu is its modern self-defence form.", es: "El instituto Kodokan. Kodokan Goshin Jutsu es su forma moderna de autodefensa." },
      confusedWith: ["kata"]
    },
    "kuchiki": {
      kana: "くちき",
      mnemonic: { en: "A dead tree.", es: "Un árbol seco." },
      definition: { en: "A dead tree. Kuchiki taoshi topples uke straight down.", es: "Un árbol seco. Kuchiki taoshi derriba a uke recto." },
      confusedWith: ["taoshi"]
    },
    "makikomi": {
      kana: "まきこみ",
      mnemonic: { en: "A wrapping throw family.", es: "Una familia de proyecciones envolventes." },
      definition: { en: "A wrapping throw family. The arm wraps the body and both go down; soto makikomi is the reference.", es: "Una familia de proyecciones envolventes. El brazo envuelve el cuerpo y los dos caen; soto makikomi es la referencia." },
      confusedWith: ["guruma"]
    },
    "mata": {
      kana: "また",
      mnemonic: { en: "The inner thigh.", es: "La cara interna del muslo." },
      definition: { en: "The inner thigh. Uchi mata turns uke over it.", es: "La cara interna del muslo. Uchi mata gira a uke sobre él." },
      confusedWith: ["ashi"]
    },
    "ryote": {
      kana: "りょうて",
      mnemonic: { en: "Both hands.", es: "Las dos manos." },
      definition: { en: "Both hands. Ryote jime is the two-hand choke; morote also means both hands, but in a different shape.", es: "Las dos manos. Ryote jime es la estrangulación a dos manos; morote también significa ambas manos, pero con otra forma." },
      confusedWith: ["morote"]
    },
    "sankaku": {
      kana: "さんかく",
      mnemonic: { en: "A triangle.", es: "Un triángulo." },
      definition: { en: "A triangle. Sankaku jime chokes; sankaku gatame locks. The ending decides.", es: "Un triángulo. Sankaku jime estrangula; sankaku gatame luxa. El final decide." },
      confusedWith: ["juji"]
    },
    "sode": {
      kana: "そで",
      mnemonic: { en: "A sleeve.", es: "Una manga." },
      definition: { en: "A sleeve. Sode guruma jime feeds it across the neck.", es: "Una manga. Sode guruma jime la pasa por el cuello." },
      confusedWith: ["eri"]
    },
    "sumi": {
      kana: "すみ",
      mnemonic: { en: "A corner.", es: "Una esquina." },
      definition: { en: "A corner. Sumi gaeshi turns uke into the corner.", es: "Una esquina. Sumi gaeshi gira a uke hacia la esquina." },
      confusedWith: ["tani"]
    },
    "tambo": {
      kana: "たんぼう",
      mnemonic: { en: "A short stick.", es: "Un bastón corto." },
      definition: { en: "A short stick. The third-dan form uses a wooden replica only.", es: "Un bastón corto. La kata de tercer dan usa solo una réplica de madera." },
      confusedWith: ["tanto","bo"]
    },
    "tani": {
      kana: "たに",
      mnemonic: { en: "A valley.", es: "Un valle." },
      definition: { en: "A valley. Tani otoshi drops uke into the space behind.", es: "Un valle. Tani otoshi deja caer a uke al espacio de detrás." },
      confusedWith: ["sumi","otoshi"]
    },
    "tanto": {
      kana: "たんとう",
      mnemonic: { en: "A short knife.", es: "Un cuchillo corto." },
      definition: { en: "A short knife. The third-dan form uses a wooden replica only.", es: "Un cuchillo corto. La kata de tercer dan usa solo una réplica de madera." },
      confusedWith: ["tambo","katana"]
    },
    "taoshi": {
      kana: "たおし",
      mnemonic: { en: "To topple.", es: "Derribar." },
      definition: { en: "To topple. Kuchiki taoshi is a straight drop, not a wheel.", es: "Derribar. Kuchiki taoshi es una caída recta, no una rueda." },
      confusedWith: ["otoshi"]
    },
    "tawara": {
      kana: "たわら",
      mnemonic: { en: "A rice bale.", es: "Una bala de arroz." },
      definition: { en: "A rice bale. Tawara gaeshi rolls uke over like one.", es: "Una bala de arroz. Tawara gaeshi rueda a uke como una bala." },
      confusedWith: ["gaeshi"]
    },
    "tobi": {
      kana: "とび",
      mnemonic: { en: "A jump.", es: "Un salto." },
      definition: { en: "A jump. Mae tobi geri kicks while airborne.", es: "Un salto. Mae tobi geri patea en el aire." },
      confusedWith: ["geri"]
    },
    "tsukomi": {
      kana: "つこみ",
      mnemonic: { en: "A thrust in.", es: "Un empuje hacia dentro." },
      definition: { en: "A thrust in. The Kodokan writes tsukkomi; the programme writes tsukomi.", es: "Un empuje hacia dentro. El Kodokan escribe tsukkomi; el programa escribe tsukomi." },
      confusedWith: ["tsuki"]
    },
    "utsuri": {
      kana: "うつり",
      mnemonic: { en: "A change.", es: "Un cambio." },
      definition: { en: "A change. Utsuri goshi switches the hip when the first throw is blocked.", es: "Un cambio. Utsuri goshi cambia la cadera cuando se bloquea la primera proyección." },
      confusedWith: ["gaeshi"]
    },
    "wakare": {
      kana: "わけ",
      mnemonic: { en: "Separation.", es: "Separación." },
      definition: { en: "Separation. Daki wakare breaks the embrace by throwing uke away.", es: "Separación. Daki wakare rompe el abrazo proyectando a uke lejos." },
      confusedWith: ["daki"]
    },
    "yama": {
      kana: "やま",
      mnemonic: { en: "A mountain.", es: "Una montaña." },
      definition: { en: "A mountain. Yama tsuki is a two-level thrust; yama arashi is the mountain storm.", es: "Una montaña. Yama tsuki es un empuje a dos niveles; yama arashi es la tormenta de montaña." },
      confusedWith: ["arashi"]
    },
    "yubi": {
      kana: "ゆび",
      mnemonic: { en: "A finger.", es: "Un dedo." },
      definition: { en: "A finger. Yubi kansetsu is a small-joint lock: millimetres, not kilos.", es: "Un dedo. Yubi kansetsu es una luxación de articulación pequeña: milímetros, no kilos." },
      confusedWith: ["kansetsu"]
    },
    "goshin": {
      kana: "ごしん",
      mnemonic: { en: "Self-defence.", es: "Autodefensa." },
      definition: { en: "Self-defence. Kodokan Goshin Jutsu is the modern Kodokan form.", es: "Autodefensa. Kodokan Goshin Jutsu es la forma moderna del Kodokan." },
      confusedWith: ["kata"]
    },
    "katana": {
      kana: "かたな",
      mnemonic: { en: "A sword.", es: "Una espada." },
      definition: { en: "A sword. In the programme it is a wooden replica.", es: "Una espada. En el programa es una réplica de madera." },
      confusedWith: ["tanto"]
    },
    "arashi": {
      kana: "あらし",
      mnemonic: { en: "A storm.", es: "Una tormenta." },
      definition: { en: "A storm. Yama arashi sweeps both legs like a storm.", es: "Una tormenta. Yama arashi barre las dos piernas como una tormenta." },
      confusedWith: ["yama"]
    }
  },

  /* Homonyms are the one place a bare word is not enough. The engine uses
     these meanings when it builds a sense from a name part. */
  senseMeanings: {
    "uchi-inside": { en: "Inside", es: "Interior" },
    "uchi-strike": { en: "Strike", es: "Golpe" },
    "kata-form": { en: "Form", es: "Forma" },
    "kata-shoulder": { en: "Shoulder", es: "Hombro" },
    "kata-single": { en: "Single / one side", es: "Simple / un lado" },
    "uke-receive": { en: "Receive / block", es: "Recibir / bloquear" }
  },

  /* The first session is deliberately narrow: the class words, the atoms that
     unlock the most names, and ten 5th-kyu techniques. */
  starter: {
    termIds: [
      "kihon", "waza", "kata", "tori", "uke", "rei", "dojo",
      "sensei", "ukemi", "kuzushi", "tsukuri", "kake",
      "atemi-waza", "uke-waza", "nage-waza", "katame-waza",
      "osae-waza", "kansetsu-waza", "shime-waza",
      "gatame", "gari", "geri", "tsuki", "ashi",
      "goshi-koshi", "soto", "uchi", "o", "ko", "mae", "ushiro",
      "yoko", "juji", "shiho", "kesa", "tai", "dachi", "jime",
      "otoshi", "harai", "gaeshi", "guruma", "ude", "kuzure"
    ],
    techniqueIds: [
      "kihon.ritsu-rei",
      "kihon.mae-ukemi",
      "kihon.ushiro-ukemi",
      "kihon.zenkutsu-dachi",
      "atemi.mae-tsuki",
      "uke.gedan-barai",
      "nage.o-soto-otoshi",
      "nage.uki-goshi",
      "osae.kesa-gatame",
      "katame.kote-gaeshi"
    ]
  },

  /* Which slot each atom fills in a name. Used to show a name as
     "size + direction + action" instead of a flat list, which is the whole
     teaching idea. Best-effort: unknown atoms fall back to "other". */
  slots: {
    o: "size", ko: "size", kuzure: "size", kata: "size",
    soto: "direction", uchi: "direction", mae: "direction",
    ushiro: "direction", yoko: "direction", ura: "direction",
    de: "direction", okuri: "direction", mawari: "direction",
    mawashi: "direction",
    ashi: "body", te: "body", ude: "body", eri: "body", hiza: "body",
    "goshi-koshi": "body", tai: "body", kote: "body", hadaka: "body",
    kubi: "body", juji: "body", kesa: "body", kakato: "body",
    atama: "body", mune: "body", sokutei: "body", sokuto: "body",
    gari: "action", guruma: "action", harai: "action", barai: "action",
    otoshi: "action", gaeshi: "action", gatame: "action", jime: "action",
    tsuki: "action", geri: "action", uchi: "action", makikomi: "action",
    garami: "action", gake: "action", nukite: "action", osae: "action",
    sasae: "action", nage: "action", tomoe: "action",
    ippon: "size", nihon: "size", yonhon: "size", nakadaka: "size", yon: "size",
    waza: "class", dachi: "class", ukemi: "class", kihon: "class"
  },

  /* The teaching order for a brand-new learner, before any question is
     asked. Every id is checked by the validator. */
  primer: {
    ruleIds: ["size-direction-action"],
    termIds: ["kihon", "waza", "kata", "gari", "soto", "o"],
    techniqueIds: ["nage.o-soto-gari"]
  }
};
