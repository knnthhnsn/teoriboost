// Korte lektioner på dansk. Kapitel 8 er tjekket mod kilderne 1. nov. 2026. De andre kapitler har deres tidligere gennemgang.
export const LESSONS = {
  "cockpit": {
    "sectionId": "cockpit",
    "chapterId": "bil",
    "lead": "Sid godt, før du kører. Så bliver det roligere at styre, og du kan stole på det, du ser.",
    "cards": [
      {
        "title": "Indstil sæde og spejle",
        "body": "Indstil først sæde og ryglæn, så pedaler og rat kan betjenes uden at strække kroppen. Indstil derefter spejlene fra den færdige siddestilling. Flytter du sædet bagefter, ændrer også spejlenes udsnit sig.\n\nSamlet kontrol før afgang: Rengør alle duggede eller snavsede ruder, ikke kun forruden, og tjek også spejle og lygteglas. Indstil sæde og rat, og tilpas derefter nakkestøtten til din højde. Gør det hele til én afgangsrutine sammen med fastgørelse af løse genstande, spejlindstilling og sele.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.1.1; Plan B 2.1.1, pkt. 1-6",
        "figmaIds": [
          "R1-31"
        ],
        "coverageParts": [
          {
            "title": "Indstil sæde og spejle",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.1.1",
            "figmaIds": []
          },
          {
            "title": "Samlet kontrol før afgang",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.1.1, pkt. 1-6",
            "figmaIds": [
              "R1-31"
            ]
          }
        ]
      },
      {
        "title": "Ruder, spejle og et blik over skulderen",
        "body": "Forrude, sideruder og spejle hjælper hinanden, men de dækker ikke alle skjulte områder. Brug spejlene til tidlig information. Kig direkte efter, når en manøvre kan bringe cyklister, gående eller andre tæt på bilen.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.2 og 2.1.1"
      },
      {
        "title": "Sele og løse genstande",
        "body": "En løs telefon eller flaske kan flytte sig ved en pludselig opbremsning og forstyrre både føreren og pedalerne. Placér genstande stabilt, spænd sikkerhedsselen korrekt, og lær betjeningsgrebene, mens bilen står stille.\n\nFastgør udstyr og vælg fodtøj: Tjek før afgang, at udvendigt udstyr som tagboks og cykelholder sidder forsvarligt fast. Forkert fodtøj gør det lettere at fejlbetjene kobling, speeder eller bremse. Vælg sko, du kan mærke pedalerne i.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.1-1.1.5 og 2.1.1; Plan B 2.1.1, pkt. 11-12",
        "figmaIds": [
          "R1-32"
        ],
        "coverageParts": [
          {
            "title": "Sele og løse genstande",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.1-1.1.5 og 2.1.1",
            "figmaIds": []
          },
          {
            "title": "Fastgør udstyr og vælg fodtøj",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.1.1, pkt. 11-12",
            "figmaIds": [
              "R1-32"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du overtager en delebil, hvor sædet står langt tilbage, og sidespejlene viser mest af bilens egne sider.",
      "action": "Bliv holdende. Indstil sæde og ryglæn, og indstil derefter spejlene fra din endelige siddestilling.",
      "why": "Så kan du nå betjeningen sikkert, og spejlene passer til den stilling, du faktisk kører i.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 2.1.1"
    },
    "recall": {
      "prompt": "Hvorfor skal sædet indstilles før spejlene?",
      "answer": "Fordi en ny siddestilling ændrer, hvad spejlene viser. Så kan den gamle indstilling blive misvisende."
    },
    "practicalNote": "Indstilling og orientering skal øves fysisk i undervisningsbilen med din kørelærer."
  },
  "assistenter": {
    "sectionId": "assistenter",
    "chapterId": "bil",
    "lead": "Assistenter kan advare og hjælpe dig, men du skal stadig forstå situationen og vælge den sikre handling.",
    "cards": [
      {
        "title": "Assistenten hjælper, men du styrer",
        "body": "En assistent reagerer på det, dens sensorer og data kan registrere. Afmærkning, vejarbejde, snavs eller usædvanlige forløb kan begrænse hjælpen. Hold derfor selv øje med vejen, trafikken og tegnene, også når systemet er aktivt.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.6"
      },
      {
        "title": "Tjek signalet",
        "body": "En advarsel er en grund til at undersøge situationen, ikke til automatisk at bevæge rat eller pedaler. Se, hvad der udløste signalet, orientér dig omkring bilen, og reagér kun på en måde, der passer til den virkelige trafik.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.6 og 4.1.5"
      },
      {
        "title": "Når vej og skærm er uenige",
        "body": "Et kort eller en hastighedsvisning kan være forældet eller have læst et tegn forkert. Synlig, gældende regulering og de aktuelle forhold skal styre kørslen. Er du usikker, bør du observere mere og tilpasse kørslen forsigtigt.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.6; Færdselsloven § 4"
      }
    ],
    "case": {
      "context": "Bilens skærm viser en højere tilladt hastighed end et tydeligt midlertidigt skilt ved et vejarbejde.",
      "action": "Følg skiltningen, sænk farten i god tid, og hold øje med vejarbejderne og de ændrede baner.",
      "why": "Assistentens data kan være gamle. Skiltningen og den konkrete risiko på stedet gælder for din kørsel.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.6; Færdselsloven §§ 3-4"
    },
    "recall": {
      "prompt": "Hvad gør du først, hvis en assistent advarer, men årsagen ikke er tydelig?",
      "answer": "Bevar kontrollen, orientér dig i den virkelige trafik, og tilpas kørslen til det, du kan se og vurdere sikkert."
    },
    "practicalNote": "Du skal kunne aflæse og forstå systemerne i undervisningsbilen. Eventuelle demonstrationer skal følge kørelærerens og fabrikantens anvisninger. De må aldrig fremprovokeres ved at skabe en faresituation."
  },
  "bremser": {
    "sectionId": "bremser",
    "chapterId": "bil",
    "lead": "Bremsetjekket skal opdage afvigelser, før de betyder, at du mister kontrollen i trafikken.",
    "cards": [
      {
        "title": "Pedalen giver information",
        "body": "Bremsepedalens modstand og vandring skal være normal for bilen. Synker pedalen ved vedvarende tryk, eller føles den tydeligt anderledes, kan det være en fejl. Undersøg afvigelsen, før bilen bruges i trafik.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.3, pkt. 13-15 og 18-21"
      },
      {
        "title": "Bilen holder retningen",
        "body": "Ved en forsigtig bremseprøve på et egnet sted skal bilen holde en stabil retning. Trækker den tydeligt til en side, er bremsekraften muligvis ujævn. Det øger risikoen for at forlade sporet ved hårdere bremsning.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.2-1.2.3"
      },
      {
        "title": "Reagér før turen",
        "body": "En kontrollampe, en unormal lyd eller en ændret bremsevirkning skal ikke ses som normalt, bare fordi bilen stadig kan standse. Tjek signalet i bilens betjeningsvejledning. Undlad at køre videre, hvis bremsesikkerheden ikke kan fastslås før turen.\n\nParkeringsbremsen skal blive tilspændt: Parkeringsbremsen skal være indrettet, så den bliver stående tilspændt. Den skal fortsat kunne holde bilen standset på en hældende vej, også når du ikke holder bremsen aktivt.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.3 og 1.3.1; Plan B 1.2.3, pkt. 5, 10 og 12",
        "figmaIds": [
          "R1-16"
        ],
        "coverageParts": [
          {
            "title": "Reagér før turen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.3 og 1.3.1",
            "figmaIds": []
          },
          {
            "title": "Parkeringsbremsen skal blive tilspændt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 1.2.3, pkt. 5, 10 og 12",
            "figmaIds": [
              "R1-16"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Før afgang holder du et jævnt tryk på bremsepedalen. Men pedalen synker langsomt længere ned, end den normalt gør.",
      "action": "Lad bilen stå, og få afklaret, hvordan bremsesystemet er, før du kører ud.",
      "why": "Den ændrede pedalvandring kan være tegn på en fejl. En prøve i trafikken udsætter dig og andre for en unødig risiko.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.3"
    },
    "recall": {
      "prompt": "Hvorfor er det ikke nok kun at tjekke, om bilen kan standse ved lav fart?",
      "answer": "Fordi pedalen, retningen og advarslerne kan afsløre fejl, der bliver kritiske ved kraftig eller gentagen bremsning."
    },
    "practicalNote": "Bremsetjek og bremseprøve skal vises og øves fysisk sammen med kørelæreren på et egnet sted."
  },
  "lys-daek": {
    "sectionId": "lys-daek",
    "chapterId": "bil",
    "lead": "Lys og dæk gør din kørsel sikker. Dækkene giver vejgreb, og lysene gør din hensigt tydelig for andre.",
    "cards": [
      {
        "title": "Lys skal både ses og vise",
        "body": "Lygter hjælper dig med at se, men gør også bilen tydelig for andre. Tjek derfor, at de virker, er rene og ikke har synlige skader. En lygte, der lyser, kan stadig ikke være nok, hvis den er dækket eller beskadiget.\n\nStoplygter efter bilens type og alder: En bil skal som udgangspunkt have to stoplygter. En almindelig personbil M1, der er registreret første gang 1. oktober 2000 eller senere, skal have tre. Før denne dato gælder kravet om den tredje stoplygte ikke. En ældre aldersundtagelse fra før 1. januar 1966 kan tillade mindst én stoplygte. Tjek derfor det påbudte og godkendte udstyr efter bilens type og alder.",
        "sourceIds": [
          "plan-b-1-1",
          "dfk-1484"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.4 og 6.2.5; Plan B v1.1 1.2.4, pkt.2e og4; DfK1484 bilag1 pkt.1.01.006,6.04.020(1)b og6.04.021(1), herunder før01.01.66 og før01.10.00",
        "figmaIds": [
          "R1-17"
        ],
        "coverageParts": [
          {
            "title": "Lys skal både ses og vise",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.4 og 6.2.5",
            "figmaIds": []
          },
          {
            "title": "Stoplygter efter bilens type og alder",
            "sourceIds": [
              "plan-b-1-1",
              "dfk-1484"
            ],
            "sourceLocator": "Plan B v1.1 1.2.4, pkt.2e og4; DfK1484 bilag1 pkt.1.01.006,6.04.020(1)b og6.04.021(1), herunder før01.01.66 og før01.10.00",
            "figmaIds": [
              "R1-17"
            ]
          }
        ]
      },
      {
        "title": "Mønsteret leder vand væk",
        "body": "Mønsteret og dækkenes tilstand betyder noget for kontakten med våd vej. Den lovlige mindste mønsterdybde er 1,6 millimeter. Men du skal også reagere på skader, forkert tryk og forhold, der svækker vejgrebet.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.7, punkt om mindst 1,6 mm mønsterdybde"
      },
      {
        "title": "Blinkrytmen kan afsløre en fejl",
        "body": "Et usædvanligt hurtigt blink kan betyde, at en blinklygte ikke virker som forventet. Gå rundt om bilen, og tjek alle relevante lygter. Antag ikke, at lampen i instrumentpanelet beviser, at lygterne udenfor virker.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.4"
      }
    ],
    "case": {
      "context": "Efter kraftig regn opdager du en skade i et dæk. Samtidig blinker blinklyset hurtigere, end det plejer.",
      "action": "Bliv holdende. Tjek dækket og de udvendige blinklygter, og få fejlene rettet, før du kører.",
      "why": "Dækket påvirker vejgrebet. Et svigtende blinksignal kan gøre dine manøvrer uklare for andre trafikanter.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.4 og 1.2.7"
    },
    "recall": {
      "prompt": "Hvorfor er et tændt kontrolsymbol ikke i sig selv nok til at vise, at blinket virker?",
      "answer": "Fordi den udvendige lygte stadig kan være defekt eller skjult. Den faktiske funktion skal tjekkes på bilen."
    },
    "practicalNote": "Lygte- og dæktjek skal øves på en rigtig bil. Teksten kan ikke erstatte den praktiske demonstration."
  },
  "motor-dokumenter": {
    "sectionId": "motor-dokumenter",
    "chapterId": "bil",
    "lead": "Advarsler og registreringsoplysninger hjælper dig med at afgøre, om bilen passer til turen, og om den må bruges sikkert.",
    "cards": [
      {
        "title": "Advarsler kræver fortolkning",
        "body": "En kontrollampe viser, at et system kræver din opmærksomhed. Men farve og symbol betyder forskellige ting fra bil til bil. Brug bilens vejledning, og skil mellem information, det, der skal tjekkes snart, og forhold, der kræver, at du standser med det samme.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.5, 1.2.5 og 1.3.1"
      },
      {
        "title": "Lyd, lugt og røg er også signaler",
        "body": "Motorens tilstand kan du høre og lugte, ikke kun se i instrumentpanelet. Ny mekanisk støj, brændt lugt eller røg kan pege på en fejl, selv uden lampe. Stands sikkert, og undersøg det frem for at vente på et tydeligere svigt.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.5 og 1.3.1"
      },
      {
        "title": "Dokumentet sætter rammer",
        "body": "Registreringsattesten har oplysninger om køretøjet, som betyder noget blandt andet ved trailer og belastning. Sammenhold bilens og påhængets data med opgaven og din førerret. Udseendet alene fortæller ikke, hvad kombinationen må.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.3.1, pkt. 2-5; 6.1.3, pkt. 2-3"
      }
    ],
    "case": {
      "context": "Du låner en bil til at trække en trailer. Samtidig ser du en ukendt advarselslampe ved start.",
      "action": "Slå lampen op, og afklar bilens tilstand. Sammenhold registreringsoplysningerne for bil, trailer og din førerret, før du kører.",
      "why": "Så overser du ikke en teknisk fejl, og du vælger ikke en kombination, som bilen eller din førerret ikke dækker.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.2, 1.2.5 og 1.3.1, pkt. 2-5; 6.1.3, pkt. 2-3"
    },
    "recall": {
      "prompt": "Hvorfor bør du tjekke registreringsoplysningerne, selv når bilen ser stor nok ud til traileren?",
      "answer": "Fordi tilladte vægte og kombinationer følger de registrerede oplysninger og din førerret, ikke et øjemål."
    },
    "practicalNote": "Kontrollamper og papirer er forskellige fra bil til bil. Gennemgå dem på den bil, du skal køre i."
  },
  "start-stop": {
    "sectionId": "start-stop",
    "chapterId": "grundmanoevrer",
    "lead": "Igangsætning og standsning bliver sikre, når du kigger, viser tydeligt, hvad du gør, og betjener bilen præcist i den rigtige rækkefølge.",
    "cards": [
      {
        "title": "Skab et hul før du bevæger bilen",
        "body": "Orientér dig fremad, i spejlene og direkte mod skjulte områder, før du sætter i gang. Tjek ikke kun, om vejen er tom lige nu. Tjek også, om en cyklist eller bil kan nå frem, mens bilen forlader kanten.\n\nDen samlede igangsætning: Spænd selen, start motoren, vælg 1. gear eller D, og løsn parkeringsbremsen. Kig frem, til siderne og bagud. Tjek spejle og blinde vinkler ved at dreje hovedet, og sæt blødt i gang uden unødig gas og uden at slippe koblingen unødigt hurtigt.\n\nStart på stigende vej: På en bakke skal speeder, kobling og bremse eller parkeringsbremse arbejde sammen. Så sætter du blødt i gang uden at rulle tilbage. Med automatgear vælger du D. Øv koblingspunkt og rækkefølge i den bil, du kører i, sammen med kørelæreren.\n\nBagfrakommende ved igangsætning: Ved ulykker under igangsætning fra kørebanekanten er den anden part næsten altid en, der kommer bagfra. Tjek derfor spejle og blinde vinkler, og bedøm både afstand og fart, før bilen flyttes ud.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.2 og 7.1; Færdselsloven § 3; Plan B 2.2.1, pkt. 1-10; Plan B 2.2.2, pkt. 1-2; 7.1.4, pkt. 2; Plan B 7.1.1, pkt. 1; 7.1.3, pkt. 1 og 4-7",
        "figmaIds": [
          "R2-1",
          "R2-2",
          "R2-8"
        ],
        "coverageParts": [
          {
            "title": "Skab et hul før du bevæger bilen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.2 og 7.1; Færdselsloven § 3",
            "figmaIds": []
          },
          {
            "title": "Den samlede igangsætning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.2.1, pkt. 1-10",
            "figmaIds": [
              "R2-1"
            ]
          },
          {
            "title": "Start på stigende vej",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.2.2, pkt. 1-2; 7.1.4, pkt. 2",
            "figmaIds": [
              "R2-2"
            ]
          },
          {
            "title": "Bagfrakommende ved igangsætning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.1.1, pkt. 1; 7.1.3, pkt. 1 og 4-7",
            "figmaIds": [
              "R2-8"
            ]
          }
        ]
      },
      {
        "title": "Blinklys og fri plads ved igangsætning",
        "body": "Giv altid tegn i god tid, før du sætter i gang fra vejkanten. Også når du ikke umiddelbart ser andre, vent stadig på et sikkert hul. Blinklyset viser din hensigt. Det ændrer ikke andres fart, placering eller ret til at fortsætte.\n\nTegn, hul og afslutning: Giv blinklys i god tid, før du sætter i gang fra kanten. Vælg et tilstrækkeligt hul, og sæt blødt, men hurtigt nok i gang, så bagfrakommende normalt ikke behøver at sænke farten. Stop med blinket senest, når manøvren er færdig.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.1; Færdselsloven § 32; Færdselsloven §32, stk.2 og5, og §18, stk.2; Plan B v1.1 7.1.5, pkt.1; Færdselsloven §§ 18, stk. 2 og 32, stk. 2 og 5; Plan B 7.1.4, pkt. 1-5",
        "figmaIds": [
          "R2-10",
          "R2-9"
        ],
        "coverageParts": [
          {
            "title": "Blinklys og fri plads ved igangsætning",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 7.1; Færdselsloven § 32; Færdselsloven §32, stk.2 og5, og §18, stk.2; Plan B v1.1 7.1.5, pkt.1",
            "figmaIds": [
              "R2-10"
            ]
          },
          {
            "title": "Tegn, hul og afslutning",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 18, stk. 2 og 32, stk. 2 og 5; Plan B 7.1.4, pkt. 1-5",
            "figmaIds": [
              "R2-9"
            ]
          }
        ]
      },
      {
        "title": "Standsningen planlægges bagfra",
        "body": "Se tidligt efter et lovligt og overskueligt sted. Tjek trafikken bagved, og sænk farten jævnt. Den sidste placering ved kanten bliver lettere, når du har fået tid til at rette styret og bremse.\n\nStands roligt ved kanten: Orientér dig bagud, og giv stoptegn i god tid med bremselyset og eventuelt blinklys. Slip speederen, vent med at koble ud, og brems blødt, til bilen står ved kanten. Når bilen holder sikkert, stands motoren, og sluk eventuelt lyset efter forholdene.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.2 og 7.18; Færdselsloven §§ 18, stk. 2 og 32, stk. 4-5; Plan B 7.1.4, pkt. 7-11",
        "figmaIds": [
          "R2-11"
        ],
        "coverageParts": [
          {
            "title": "Standsningen planlægges bagfra",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.2 og 7.18",
            "figmaIds": []
          },
          {
            "title": "Stands roligt ved kanten",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 18, stk. 2 og 32, stk. 4-5; Plan B 7.1.4, pkt. 7-11",
            "figmaIds": [
              "R2-11"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du holder ved kantstenen og vil sætte i gang. Samtidig nærmer en cyklist sig bagfra langs bilens højre side.",
      "action": "Bliv holdende, og orientér dig igen. Sæt først i gang, når cyklisten er forbi, og der er et sikkert hul.",
      "why": "Cyklisten kan ligge uden for det, spejlet dækker. Dit blinklys giver ikke ret til at skære ind i cyklistens bane.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 7.1; Færdselsloven §§ 3 og 32"
    },
    "recall": {
      "prompt": "Hvad skal du vurdere ud over, om vejen ser fri ud lige nu?",
      "answer": "Om en trafikant kan nå ind i din planlagte bane, mens du sætter i gang."
    },
    "practicalNote": "Rækkefølge, koblingspunkt og jævn betjening øver du fysisk med din kørelærer."
  },
  "rat-blik": {
    "sectionId": "rat-blik",
    "chapterId": "grundmanoevrer",
    "lead": "Blik og rat skal arbejde sammen, så bilen følger den linje, du har valgt, uden sene, store rettelser.",
    "cards": [
      {
        "title": "Se mod den vej, du vil følge",
        "body": "Et blik lige foran motorhjelmen opdager afvigelser for sent og giver mange små rattræk. Flyt blikket længere frem langs den ønskede bane. Brug korte kig tæt på bilen, når du skal vurdere afstanden til kanten eller en forhindring.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.3-2.4"
      },
      {
        "title": "Rattet skal kunne korrigeres",
        "body": "Hold rattet, så begge hænder kan styre præcist og hurtigt, uden at spænde kroppen. Lad hænderne arbejde sammen gennem svinget. Ret op i takt med bilens bevægelse, i stedet for at slippe kontrollen brat.\n\nHænder og ratføring: På øvelsespladsen lærer du at holde hænderne omtrent som urviserne et kvarter i tre, med tommelfingrene på indersiden af ratkransen. Ved større ratdrejninger skifter du håndstilling ved at krydse armene. Udnyt bilens selvopretning, mens du stadig styrer bilen.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.3-2.4; Plan B 2.3.1, pkt. 1-3",
        "figmaIds": [
          "R2-3"
        ],
        "coverageParts": [
          {
            "title": "Rattet skal kunne korrigeres",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.3-2.4",
            "figmaIds": []
          },
          {
            "title": "Hænder og ratføring",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.3.1, pkt. 1-3",
            "figmaIds": [
              "R2-3"
            ]
          }
        ]
      },
      {
        "title": "Øv manøvrer ved lav fart",
        "body": "Ved grundmanøvrer skal farten være så lav, at du kan standse, hvis du er usikker, og nå at se virkningen af et rattræk. Høj fart gør en forkert kurs større og giver mindre tid til at rette den.\n\nBedøm bilens længde: På lukket øvelsesplads træner du præcis målbremsning ved en markering, først forlæns og derefter baglæns. Formålet er at lære, hvor bilens for- og bagende faktisk når hen. Det kræver fysisk øvelse i den bil, du kører.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.3-2.6; Plan B 2.4.1, pkt. 1-3",
        "figmaIds": [
          "R2-4"
        ],
        "coverageParts": [
          {
            "title": "Øv manøvrer ved lav fart",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.3-2.6",
            "figmaIds": []
          },
          {
            "title": "Bedøm bilens længde",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.4.1, pkt. 1-3",
            "figmaIds": [
              "R2-4"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "På øvelsespladsen kigger du hele tiden på kantlinjen tæt ved forhjulet. Bilen slingrer trods mange rettelser.",
      "action": "Sænk farten. Ret blikket længere frem på den linje, du vil følge, og brug korte kig til siden.",
      "why": "Det længere blik viser kursændringen tidligere. Så kan rattrækkene blive mindre, og bilen bliver mere stabil.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 2.3-2.4"
    },
    "recall": {
      "prompt": "Hvorfor giver et fast blik lige foran bilen ofte mere slingren?",
      "answer": "Fordi kursafvigelser opdages sent. Så reagerer du med hyppige og større rettelser."
    },
    "practicalNote": "Blikføring, rattræk og samspil mellem hænderne skal øves fysisk på lukket øvelsesplads."
  },
  "bakning": {
    "sectionId": "bakning",
    "chapterId": "grundmanoevrer",
    "lead": "Bakning kræver lav fart og gentagen kig, fordi bilen bevæger sig, og de skjulte områder ændrer sig hele tiden.",
    "cards": [
      {
        "title": "Bagenden bestemmer pladsbehovet",
        "body": "Når du bakker og drejer, flytter bilens bagende sig mod den valgte side. Fronten kan svinge ud i den modsatte retning. Tjek derfor både området bag bilen og pladsen ved forhjørnerne. Ét spejl kan ikke dække hele bevægelsen.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.5 og 7.5"
      },
      {
        "title": "Orienteringen skal gentages",
        "body": "En fri rute, da manøvren startede, er ikke en garanti for resten. Gående, cyklister eller køretøjer kan komme ind bag bilen. Bak så langsomt, at du kan standse med det samme, hvis udsynet ændrer sig, eller bliver for dårligt.\n\nSe gennem sideruden under sving: Orientér dig i spejlene, og tjek blinde vinkler ved at dreje hovedet, før du bakker. Når du bakker om et hjørne til venstre, tjekker du gennem venstre siderude. Til højre tjekker du gennem højre siderude. Ret rattet op i tide efter hjørnet, så bilen kører lige igen.\n\nBakning til højre sidevej: Giv blinklys i god tid, før du bakker ind på en sidevej til højre med sving. Hold øje gennem højre siderude og i spejlene, bliv i den rigtige vognbane, tilpas styringen til svinget, og ret op i tide. Stop med tegnet senest, når manøvren er færdig.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.5 og 7.5; Færdselsloven § 3; Plan B 2.5.1, pkt. 1-5; Plan B 7.5.4, pkt. 19-25; Færdselsloven §§ 18, stk. 1 og 32, stk. 2 og 5",
        "figmaIds": [
          "R2-5",
          "R2-16"
        ],
        "coverageParts": [
          {
            "title": "Orienteringen skal gentages",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.5 og 7.5; Færdselsloven § 3",
            "figmaIds": []
          },
          {
            "title": "Se gennem sideruden under sving",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.5.1, pkt. 1-5",
            "figmaIds": [
              "R2-5"
            ]
          },
          {
            "title": "Bakning til højre sidevej",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.5.4, pkt. 19-25; Færdselsloven §§ 18, stk. 1 og 32, stk. 2 og 5",
            "figmaIds": [
              "R2-16"
            ]
          }
        ]
      },
      {
        "title": "Kameraet er kun ét udsnit",
        "body": "Et bakkamera kan vise lave genstande bag bilen. Men billedet kan forvrænge afstanden og udelade siderne. Kombinér kamera, spejle og direkte kig, og stands ved tvivl i stedet for at gætte på et område, du ikke kan se.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.1.6, 2.5 og 7.5"
      }
    ],
    "case": {
      "context": "Du bakker ud fra en indkørsel. Kameraet viser fri vej, men en hæk skjuler fortovet på højre side.",
      "action": "Bak i meget lav fart. Stands før fortovet, og skab nyt udsyn ved at kigge direkte til begge sider.",
      "why": "En gående kan nærme sig uden for kameraets felt. Først den nye position giver dig nok grundlag til at beslutte.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 7.5; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvorfor skal du tjekke bilens forhjørner, selv om bilen bakker?",
      "answer": "Fordi fronten svinger ud til siden, når du drejer. Den kan ramme noget, der ikke ligger bag bilen."
    },
    "practicalNote": "Bakningens styrevirkning, udsyn og standsninger skal du øve fysisk på lukket øvelsesplads og senere i trafik."
  },
  "parkering-manovre": {
    "sectionId": "parkering-manovre",
    "chapterId": "grundmanoevrer",
    "lead": "En parkering bliver overskuelig, når du deler den op i langsomme kig, referencepunkter og rolige rettelser.",
    "cards": [
      {
        "title": "Vælg plads før du styrer",
        "body": "Vurder pladsens længde, bredde, adgang og trafikken omkring den, før du begynder. Et lovligt felt er ikke nødvendigvis let at nå sikkert. Vælg en anden plads, hvis udsyn eller arbejdsrum ikke passer til dine evner.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.7.1 og 7.18"
      },
      {
        "title": "Brug referencepunkter som tjek",
        "body": "Et spejlpunkt eller en linje i ruden kan hjælpe med afstanden. Men den virker kun fra en fast siddestilling og i den konkrete bil. Bekræft placeringen ved at kigge flere steder, og ret til, hvis virkeligheden ikke passer til referencepunktet.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.7.1"
      },
      {
        "title": "Slutplaceringen skal være brugbar",
        "body": "På øvelsespladsen skal bilen blandt andet kunne stå parallelt med kanten, med højre hjulpar højst 20 centimeter fra den. Målet træner præcision. Samtidig skal du bevare observationen og kunne standse.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.7.1, præstationskrav om højst 20 cm"
      }
    ],
    "case": {
      "context": "Du er i gang med at parkere, men kan ikke længere se den lave pullert ved bilens højre forhjørne.",
      "action": "Stands, orientér dig igen, og ret til eller afbryd manøvren, før bilen flyttes videre.",
      "why": "Referencepunktet kan ikke erstatte synlig kontrol. Når en forhindring forsvinder, er afstanden til den blevet usikker.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 2.7.1"
    },
    "recall": {
      "prompt": "Hvornår bør du opgive et indlært referencepunkt og standse?",
      "answer": "Når udsyn, siddestilling eller bil ikke længere passer til forudsætningen. Så kan referencepunktet ikke bekræftes."
    },
    "practicalNote": "Parkering er en fysisk færdighed, du skal træne med din kørelærer. Denne lektion gennemfører ikke øvelsen."
  },
  "doer-aabning": {
    "sectionId": "doer-aabning",
    "chapterId": "grundmanoevrer",
    "lead": "Turen er først færdig, når døren er åbnet uden fare for forbipasserende.",
    "cards": [
      {
        "title": "Kig dig om, før døren åbnes",
        "body": "En cyklist kan være tættere på og hurtigere fremme, end spejlet viser. Tjek spejlet, og kig direkte bagud, før du løsner døren. Åbn først en smal sprække, så ny trafik stadig kan opdages.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.18.3-7.18.5; Færdselsloven § 3"
      },
      {
        "title": "Passagerer skal inddrages",
        "body": "Du kan se forhold, som en passager overser, og du bør sørge for, at alle åbner mod et frit område. Giv en tydelig besked, især ved cykelsti eller kørebane. Vent med at låse op, hvis nogen ellers åbner med det samme.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.18.3-7.18.5"
      },
      {
        "title": "Sikr bilen før opmærksomheden flyttes",
        "body": "Når bilen er standset, skal den sikres mod at bevæge sig, før du samler ting op eller hjælper en passager. En fast rækkefølge ved afslutningen giver dig overskud til den sidste kig og til at åbne døren sikkert i trafikken.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.18.3-7.18.5"
      }
    ],
    "case": {
      "context": "Du holder langs en cykelsti. Passageren rækker straks efter dørhåndtaget, mens en cyklist nærmer sig bagfra.",
      "action": "Bed passageren vente. Tjek trafikken bagud, og åbn først, når cyklisten er forbi, og området er frit.",
      "why": "En pludselig dør i cyklistens linje giver meget lidt tid til at undvige. Den kan skabe alvorlig fare.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 7.18.3-7.18.5; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvorfor er et spejlblik alene ikke nok, før du åbner døren?",
      "answer": "Fordi en cyklist kan være i et skjult område eller nå frem, mens døren åbnes. Direkte kig og langsom åbning giver ny information."
    },
    "practicalNote": "Rækkefølgen ved afslutningen og direkte kig bør du øve i undervisningsbilen."
  },
  "vending": {
    "sectionId": "vending",
    "chapterId": "grundmanoevrer",
    "lead": "En vending er først forsvarlig, når du kan overskue stedet, udsynet, trafikken og alle bevægelserne samlet.",
    "cards": [
      {
        "title": "Vælg stedet kritisk",
        "body": "Vending kræver plads og udsyn i flere retninger, hele vejen igennem. Undgå steder, hvor bakke, sving, tæt trafik eller skjulte trafikanter kan gøre dele af forløbet uoverskueligt. Kør videre til et bedre sted, hvis du er i tvivl.\n\nPlads til U-vending: På lukket øvelsesplads øver du U-vending på en markeret kørebane. Kørebanen er omtrent bilens vendediameter plus én meter bred. Trepunktsvending bruger skiftevis forlæns og baglæns kørsel. Tallet er et mål for øvelsens plads, ikke en generel lovlig minimumsbredde på vej.\n\nVendingens retning: Vending skal ske forlæns til venstre, medmindre forholdene ikke tillader det. Vælg derfor et sted med tilstrækkelig plads og udsyn. Hvis en anden udførelse er nødvendig, gælder kravet om ingen fare eller ulempe stadig.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.9, 7.5 og 7.16; Plan B 2.9.1, pkt. 1-2; Færdselsloven § 18, stk. 1; Plan B 7.5.5, pkt. 3",
        "figmaIds": [
          "R2-7",
          "R2-14"
        ],
        "coverageParts": [
          {
            "title": "Vælg stedet kritisk",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.9, 7.5 og 7.16",
            "figmaIds": []
          },
          {
            "title": "Plads til U-vending",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 2.9.1, pkt. 1-2",
            "figmaIds": [
              "R2-7"
            ]
          },
          {
            "title": "Vendingens retning",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven § 18, stk. 1; Plan B 7.5.5, pkt. 3",
            "figmaIds": [
              "R2-14"
            ]
          }
        ]
      },
      {
        "title": "Hver del kræver ny orientering",
        "body": "En trepunktsvending består af flere igangsætninger, standsninger og retningsskift. Trafikbilledet kan ændre sig undervejs. Gentag derfor orienteringen før hver bevægelse, i stedet for at se hele vendingen som én beslutning.\n\nHvem kan komme tæt på?: Ved vendeulykker er den anden part først og fremmest en, der kommer bagfra. Ved bakning kan bilister, cyklister og fodgængere komme ind i bilens bevægelsesområde. Gentag orienteringen gennem hele manøvren.\n\nIngen fare eller ulempe: Før vending og bakning skal du sikre dig, at manøvren kan udføres uden fare eller ulempe for andre. Giv altid blinklys før vending. Gentag orienteringen, hvis du standser eller skifter retning undervejs.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 2.9 og 7.5; Færdselsloven § 3; Plan B 7.5.1, pkt. 1-2; 7.5.3; Færdselsloven §§ 18, stk. 1 og 32, stk. 2; Plan B 7.5.5, pkt. 1-2",
        "figmaIds": [
          "R2-12",
          "R2-13"
        ],
        "coverageParts": [
          {
            "title": "Hver del kræver ny orientering",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 2.9 og 7.5; Færdselsloven § 3",
            "figmaIds": []
          },
          {
            "title": "Hvem kan komme tæt på?",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.5.1, pkt. 1-2; 7.5.3",
            "figmaIds": [
              "R2-12"
            ]
          },
          {
            "title": "Ingen fare eller ulempe",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 18, stk. 1 og 32, stk. 2; Plan B 7.5.5, pkt. 1-2",
            "figmaIds": [
              "R2-13"
            ]
          }
        ]
      },
      {
        "title": "Nogle veje udelukker manøvren",
        "body": "På motorvej må du ikke vende eller bakke. Fejlkørsel skal derfor løses ved at fortsætte til en lovlig afkørsel. En sen ruteændring er aldrig grund til en manøvre, der bryder vejens sikre trafikretning.\n\nAfmærkning der forbyder vending: Ved almindelig vending må du ikke krydse spærrelinje Q 44 eller spærreflade Q 45. Tavle C 12 forbyder vending. C 11,2 forbyder venstresving og dermed også vending. Tavleforbuddet gælder i det kryds eller ved den indkørsel, hvor tavlen står, medmindre undertavle angiver andet. Q 44 kan dog overskrides under særlig agtpågivenhed, når særlige forhold, for eksempel vejarbejde eller et standset eller parkeret køretøj, gør det nødvendigt. Bekvemmelighed eller fravær af modkørende er ikke i sig selv en nødvendighed. Ved dobbeltlinjer følger du den nærmeste linje. Er du allerede i modkørendes bane, kan du altid køre tilbage til højre vejside. For Q 45 gælder en snæver svingadgang. Hvor den begrænsende spærrelinje eller linje er afbrudt af en punkteret linje, kan du under svingning køre over spærrefladen fra netop denne side. Adgangen er ikke en generel tilladelse til U-vending. Den konkrete manøvre skal også opfylde den øvrige afmærkning og færdselsreglerne.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.16.5; Færdselsloven § 46, stk. 2; Plan B v1.1 7.5.3, pkt.7-10; BEK425/2023 §55 Q44 og Q45 samt Vedrørende Q41-44; §19 C11-12; færdselsloven §18, stk.1",
        "figmaIds": [
          "R2-15"
        ],
        "coverageParts": [
          {
            "title": "Nogle veje udelukker manøvren",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 7.16.5; Færdselsloven § 46, stk. 2",
            "figmaIds": []
          },
          {
            "title": "Afmærkning der forbyder vending",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning",
              "fl-2026"
            ],
            "sourceLocator": "Plan B v1.1 7.5.3, pkt.7-10; BEK425/2023 §55 Q44 og Q45 samt Vedrørende Q41-44; §19 C11-12; færdselsloven §18, stk.1",
            "figmaIds": [
              "R2-15"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du har fulgt en forkert rute på en smal vej lige før en uoverskuelig bakketop. Du overvejer at vende med det samme.",
      "action": "Kør videre til et sted med godt udsyn og nok plads. Gennemfør kun vendingen, og kig efter på ny før hver bevægelse.",
      "why": "Ved bakketoppen kan en trafikant dukke op sent. Under vendingen spærrer bilen flere retninger.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 2.9 og 7.5; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvorfor skal du orientere dig igen mellem vendingens enkelte bevægelser?",
      "answer": "Fordi andre trafikanter kan komme ind i området, mens bilen skifter retning og holder stille."
    },
    "practicalNote": "Vending er en praktisk manøvre. Du skal øve den på lukket øvelsesplads og i relevante trafiksituationer med din kørelærer."
  },
  "blindzoner": {
    "sectionId": "blindzoner",
    "chapterId": "koeretoejer",
    "lead": "Blindzoner er skiftende områder uden sikkert udsyn. De kræver, at du placerer dig rigtigt, kigger direkte og tænker frem.",
    "cards": [
      {
        "title": "Spejlene overlapper, men dækker ikke alt",
        "body": "Sidespejl og bakspejl giver forskellige udsnit. En trafikant kan bevæge sig fra ét udsnit over i et skjult område. Følg trafikanter over tid, og kig direkte, før du bevæger dig ud til siden.\n\nDet, der begrænser syn og hørelse: Vinduesrammer, spejle og karrosseri skaber skjulte områder. Hjelm, motorbriller og visir kan også begrænse dit synsfelt. Snavs på ruder, spejle og lygteglas, brede brille- eller solbrillestel og forkert hovedbeklædning gør udsynet endnu dårligere. Hjelm, motorstøj, radio og høretelefoner kan gøre lydsignaler sværere at opfatte. Regn derfor ikke med, at andre både har set og hørt dig.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.1.3 og 3.2.1; Plan B 3.1.3, pkt. 1-5",
        "figmaIds": [
          "R3-4"
        ],
        "coverageParts": [
          {
            "title": "Spejlene overlapper, men dækker ikke alt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.1.3 og 3.2.1",
            "figmaIds": []
          },
          {
            "title": "Det, der begrænser syn og hørelse",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.1.3, pkt. 1-5",
            "figmaIds": [
              "R3-4"
            ]
          }
        ]
      },
      {
        "title": "Blindzonen flytter sig",
        "body": "Når din bil eller den anden trafikant ændrer fart og retning, flytter det skjulte område sig også. En cyklist, du så for lidt siden, skal du finde igen med øjnene, før du krydser den forventede bane.\n\nStolper kan skjule en hel bil: Forreste vinduesstolper kan på nogle biler skjule et helt tværgående køretøj på vej mod et kryds. Bageste vinduesrammer kan skjule et tæt bagvedkørende køretøj i både venstre og højre side. Varebiler uden bagrude eller med blændede sider har særligt dårligt udsyn. Bevæg hovedet, og tjek direkte, når spejlenes udsnit ikke er nok. Fjern snavs, dug, is og sne, der gør de skjulte områder større.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.1.3 og 3.2.7; Plan B 3.2.1, pkt. 7-13",
        "figmaIds": [
          "R3-5"
        ],
        "coverageParts": [
          {
            "title": "Blindzonen flytter sig",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.1.3 og 3.2.7",
            "figmaIds": []
          },
          {
            "title": "Stolper kan skjule en hel bil",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.1, pkt. 7-13",
            "figmaIds": [
              "R3-5"
            ]
          }
        ]
      },
      {
        "title": "Placering og afstand til andre køretøjer",
        "body": "Undgå at blive liggende tæt ved siden af et stort køretøj, hvor føreren måske ikke kan se dig. Skab afstand, og passér kun, når forløbet er tydeligt, og det kan afsluttes uden at blive fanget i et sving.\n\nLastbilens store skjul og svage lydkontakt: Lastbiler har flere og større blinde vinkler end personbiler. De store sidespejle skaber også skjul fremad. Kasse eller læs kan blokere udsynet gennem bagruden. Tæt langs siderne kan et mindre køretøj forsvinde helt. Et lydisoleret førerhus kan gøre dit horn svært at høre. Bliv ikke i sideområdet, og regn ikke med, at et horn gør en ellers farlig passage sikker.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2 og 3.2.7; Plan B 3.2.2, pkt. 12-18",
        "figmaIds": [
          "R3-9"
        ],
        "coverageParts": [
          {
            "title": "Placering og afstand til andre køretøjer",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2 og 3.2.7",
            "figmaIds": []
          },
          {
            "title": "Lastbilens store skjul og svage lydkontakt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.2, pkt. 12-18",
            "figmaIds": [
              "R3-9"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "En cyklist, du så i højre spejl, forsvinder fra spejlet kort før dit planlagte højresving.",
      "action": "Vent med svinget. Kig direkte mod højre, og find cyklisten igen, eller fastslå sikkert, hvor personen er.",
      "why": "At cyklisten ikke længere ses, betyder ikke, at banen er fri. Cyklisten kan være flyttet ind i bilens skjulte område.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 3.1.3, 3.2.7 og 7.13; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvad betyder det, når en trafikant, du fulgte i spejlet, pludselig ikke længere kan ses?",
      "answer": "Det skaber usikkerhed om, hvor trafikanten er, og kræver ny kig. Det er ikke bevis for, at området er frit."
    },
    "practicalNote": "Du skal finde og øve din egen bils blinde områder fysisk, fra din egen førerplads."
  },
  "tunge": {
    "sectionId": "tunge",
    "chapterId": "koeretoejer",
    "lead": "Tunge køretøjer er store og bevæger sig anderledes. De kræver plads, tid og forståelse for, hvordan de drejer.",
    "cards": [
      {
        "title": "Baghjulene følger en snævrere linje",
        "body": "Når et langt køretøj drejer, kan baghjulene skære tættere om hjørnet end førerhuset. Hold dig væk fra indersiden af svinget. Det gælder også, selv om der først ser ud til at være plads ved siden af køretøjet.\n\nLæs kan kræve endnu mere svingplads: Mellemstore og store lastbiler kræver særlig meget plads til sving og andre manøvrer. Udragende læs kan øge pladsbehovet yderligere. Hold hele det forventede svingområde frit, også når lastbilføreren har pligt til at holde tilbage. Et tungt køretøj er ofte retningsstabilt. Men en høj tom kasse eller meget let last kan gøre det mere følsomt for sidevind.\n\nSærtransport og ledsagebil: Nogle lastbiler transporterer ekstraordinært stort gods og er særligt afmærket. De kan have en ledsagebil med. Dens fører kan regulere trafikken på de fastsatte vilkår. Sænk farten, skab plads, og følg lovlige anvisninger. Det er en særlig ordning for særtransport. Den er ikke en almindelig ret for enhver bil med gult blink til at dirigere andre.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2; Plan B 3.2.2, pkt. 7-11; Plan B 3.2.3, pkt. 6; Færdselsloven § 4, stk. 2, og § 89",
        "figmaIds": [
          "R3-8",
          "R3-12"
        ],
        "coverageParts": [
          {
            "title": "Baghjulene følger en snævrere linje",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2",
            "figmaIds": []
          },
          {
            "title": "Læs kan kræve endnu mere svingplads",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.2, pkt. 7-11",
            "figmaIds": [
              "R3-8"
            ]
          },
          {
            "title": "Særtransport og ledsagebil",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 3.2.3, pkt. 6; Færdselsloven § 4, stk. 2, og § 89",
            "figmaIds": [
              "R3-12"
            ]
          }
        ]
      },
      {
        "title": "Langsom acceleration ændrer hullet",
        "body": "Et tungt køretøj kan bruge længere tid på at sætte i gang og komme gennem et kryds. Pres ikke ind i den plads, føreren har valgt. Hullet kan være nødvendigt for både længde, svingradius og udsyn.\n\nLastbilers fart og bremsning: Belæssede lastbiler har normalt ringere acceleration end personbiler. Eldrevne lastbiler kan dog generelt accelerere bedre end andre lastbiler, så bedøm den konkrete bevægelse. Lastbiler har lavere tophastighed og ringere bremseevne end personbiler. Pres dig ikke tæt ind foran en lastbil. Dens fører skal have plads til at bremse. På landevej kan langsom acceleration også samle lastbiler i klynger. Så kræver en overhaling mere plads, end det første køretøj alene antyder.\n\nTraktorens 30 og 40 km/t: En traktor eller et motorredskab, der er registreret i Køretøjsregistret og kører uden påhæng, må som udgangspunkt højst køre 40 kilometer i timen. Ellers er grænsen 30 kilometer i timen. Med påhængskøretøj er udgangspunktet igen 30 kilometer i timen. 40 kilometer i timen kræver, at påhænget opfylder Tempo 40-kravene, herunder godkendelse, egnede dæk og Tempo 40-mærke bagpå. Den krævede godkendelsesdokumentation skal medbringes. Det er ikke længere et generelt krav, at den registrerede traktor selv har Tempo 40-mærke. Den røde trekant bagpå markerer et langsomtkørende køretøj. Lavere tavlegrænser, en særskilt begrænsning for køretøjet og forholdene kan kræve lavere fart.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "tempo-fstyr",
          "tempo40-842"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2 og 4.3.2; Plan B 3.2.2, pkt. 1-6; Plan B 3.2.4, pkt. 1; Færdselsloven § 43, stk. 5 og 7; Færdselsstyrelsen »Tempo-ordninger«, »Tempo-40 for traktor og motorredskab« og »Tempo 40-kørsel for vogntog«; BEK 842/2025 §§ 1-3 og 7",
        "figmaIds": [
          "R3-7",
          "R3-13"
        ],
        "coverageParts": [
          {
            "title": "Langsom acceleration ændrer hullet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2 og 4.3.2",
            "figmaIds": []
          },
          {
            "title": "Lastbilers fart og bremsning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.2, pkt. 1-6",
            "figmaIds": [
              "R3-7"
            ]
          },
          {
            "title": "Traktorens 30 og 40 km/t",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "tempo-fstyr",
              "tempo40-842"
            ],
            "sourceLocator": "Plan B 3.2.4, pkt. 1; Færdselsloven § 43, stk. 5 og 7; Færdselsstyrelsen »Tempo-ordninger«, »Tempo-40 for traktor og motorredskab« og »Tempo 40-kørsel for vogntog«; BEK 842/2025 §§ 1-3 og 7",
            "figmaIds": [
              "R3-13"
            ]
          }
        ]
      },
      {
        "title": "Afstand giver gensidigt udsyn",
        "body": "Meget tæt kørsel bag en lastbil skjuler vej, tegn og trafik længere fremme. Større afstand giver dig tidligere information og flere valgmuligheder. Samtidig gør det din bil nemmere at se i lastbilens spejle.\n\nTraktor, redskaber og to påhæng: Traktorer og traktorvogntog bremser ofte dårligere end andre køretøjer. Nogle traktorer bremser kun på to hjul, og ikke alle påhæng har bremser. Hård opbremsning i et sving kan få en traktor med påhæng til at vælte. Traktorvogntog kan på afstand ligne lastbiler, selv om de er meget langsommere. Redskaber kan være brede. En udragende læssegrab kan få traktoren til at vippe, så forhjulenes greb og styringen bliver dårligere. Traktoren kan have op til to påhængskøretøjer. Planlæg derfor overhaling efter hele længden og bredden. Læs og redskaber kan spærre udsynet bagud, og motorstøj eller lydisolering kan skjule dit horn.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2 og 6.2.3; Plan B 3.2.4, pkt. 2-21",
        "figmaIds": [
          "R3-14"
        ],
        "coverageParts": [
          {
            "title": "Afstand giver gensidigt udsyn",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2 og 6.2.3",
            "figmaIds": []
          },
          {
            "title": "Traktor, redskaber og to påhæng",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.4, pkt. 2-21",
            "figmaIds": [
              "R3-14"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "En lastbil foran dig trækker først mod venstre før et højresving. Der åbner sig kortvarigt plads langs dens højre side.",
      "action": "Bliv bag lastbilen og uden for svingområdet, indtil den er færdig med manøvren.",
      "why": "Pladsen kan være nødvendig for lastbilens sving. Baghjulene bevæger sig ind over området på højre side.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.2; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvorfor kan en lastbil først trække væk fra den side, den bagefter drejer imod?",
      "answer": "Den kan have brug for et bredere forløb i starten, fordi køretøjet er langt. Baghjulene skærer tættere gennem svinget."
    },
    "practicalNote": null
  },
  "tohjulede": {
    "sectionId": "tohjulede",
    "chapterId": "koeretoejer",
    "lead": "Tohjulede kan være svære at bedømme. Deres smalle profil gør det svært at se fart, afstand og placering.",
    "cards": [
      {
        "title": "Smal profil giver usikker afstand",
        "body": "En motorcykel fylder lidt i synsfeltet. Ændringen i størrelse er derfor svær at aflæse, mere end for en bil. Kig flere gange med mellemrum, og vurder bevægelsen i forhold til faste punkter omkring dig.\n\nMotorcykel eller knallert?: En motorcykel kan accelerere langt hurtigere end en personbil. Dens tophastighed kan også ligge på højde med biler. Den kan samtidig ligne en langt langsommere knallert. Bredere dæk, kraftigere stel og nummerpladens størrelse kan være kendetegn. Men små motorcykler er ikke altid lette at skelne. Vent, hvis du er usikker på fart og afstand før krydsning eller venstresving. På glat eller fedtet vej kan motorcyklisten bremse og manøvrere forsigtigt for at undgå udskridning eller væltning.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.5-3.2.6 og 4.1.2; Plan B 3.2.5, pkt. 1-8",
        "figmaIds": [
          "R3-15"
        ],
        "coverageParts": [
          {
            "title": "Smal profil giver usikker afstand",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.5-3.2.6 og 4.1.2",
            "figmaIds": []
          },
          {
            "title": "Motorcykel eller knallert?",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.5, pkt. 1-8",
            "figmaIds": [
              "R3-15"
            ]
          }
        ]
      },
      {
        "title": "Hele kørebanen kan blive brugt",
        "body": "En motorcyklist kan ændre placering i banen af hensyn til udsyn, vejgreb eller afstand til farer. Planlæg derfor ikke en passage ud fra, at motorcyklen bliver ved kantlinjen eller holder samme sideplacering.\n\nSidevind og motorcyklistens udsyn: Store, tunge motorcykler er normalt mere retningsstabile end små, lette. Men alle er meget følsomme for sidevind. Giv sideafstand ved møde og overhaling. Hjelm, visir, motorbriller og vindskærm kan begrænse synet, og regn, snavs og dug gør det værre. Uden visir eller motorbriller kan føreren knibe øjnene sammen eller vende ansigtet fra vejen. Hjelmen gør også lydsignaler sværere at høre. Bagudorientering kan være mangelfuld, især når den kræver, at føreren drejer hoved og krop. Forvent også mulige pludselige baneskift.\n\nSidevogn og påhæng: En motorcykel med sidevogn er mindre retningsstabil end en motorcykel uden. Med sidevognen til højre trækker den mod højre ved acceleration og mod venstre ved bremsning. Ved højresving kan sidevognen løfte sig, og ved venstresving kan motorcyklens baghjul løfte sig. Giv plads til kursændringer. En motorcykel med påhæng kan desuden slingre og have ringere acceleration og bremsning. En bagsædepassager, der ikke følger førerens hældning i et sving, kan gøre styringen vanskelig.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.5-3.2.6; Plan B 3.2.5, pkt. 9-21; Plan B 3.2.5, pkt. 22-30",
        "figmaIds": [
          "R3-16",
          "R3-17"
        ],
        "coverageParts": [
          {
            "title": "Hele kørebanen kan blive brugt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.5-3.2.6",
            "figmaIds": []
          },
          {
            "title": "Sidevind og motorcyklistens udsyn",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.5, pkt. 9-21",
            "figmaIds": [
              "R3-16"
            ]
          },
          {
            "title": "Sidevogn og påhæng",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.5, pkt. 22-30",
            "figmaIds": [
              "R3-17"
            ]
          }
        ]
      },
      {
        "title": "Genfind før du krydser banen",
        "body": "Ved venstresving skal en modkørende motorcykels fart og afstand vurderes med ekstra forsigtighed. Hvis observationerne ikke giver et sikkert hul, vent. En fejlvurdering placerer bilen direkte på tværs af motorcyklens kurs.\n\nKnallert 30 og 45 og nummerpladen: En stor knallert må højst køre 45 kilometer i timen, og en lille knallert højst 30 kilometer i timen. En dansk stor knallert har normalt en lille hvid nummerplade. En registreringspligtig lille knallert har en gul. Motorcykelpladen er større. Ældre små knallerter kan lovligt være uden nummerplade. Brug derfor både nummerplade, størrelse og den faktiske bevægelse. Pladefarven alene beviser ikke hastigheden. Nogle knallerter er ulovligt ændret og kan komme betydeligt hurtigere end tilladt. En stor knallert kan trække mod højre på kørebanen og derved ligne en lille. Men den skal ikke af den grund behandles som en cykelstiknallert.\n\nKnallertens slingren og bremsning: Knallerter har begrænset retningsstabilitet og er meget følsomme for sidevind. Stabiliteten er dårligst ved igangsætning og lav fart, og den øges ved højere fart. Hoved- og kropsbevægelser kan straks give slingren. Stor eller tung bagage gør både slingren og sidevindspåvirkningen værre. Bremseevnen er ofte ringe, og kraftig opbremsning kan ende med udskridning eller væltning. Giv derfor plads, og undgå at presse en knallertkører til en pludselig undvigelse eller hård bremsning.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "nummerplader-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.5-3.2.6 og 7.14; Plan B 3.2.6, pkt. 1-4 og 7-10; Færdselsloven § 43 a; Motorstyrelsen »Oversigt over nummerpladetyper i Danmark«, 2026 v2.1, s. 3; Plan B 3.2.6, pkt. 5-6 og 9-19",
        "figmaIds": [
          "R3-18",
          "R3-19"
        ],
        "coverageParts": [
          {
            "title": "Genfind før du krydser banen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.5-3.2.6 og 7.14",
            "figmaIds": []
          },
          {
            "title": "Knallert 30 og 45 og nummerpladen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "nummerplader-2026"
            ],
            "sourceLocator": "Plan B 3.2.6, pkt. 1-4 og 7-10; Færdselsloven § 43 a; Motorstyrelsen »Oversigt over nummerpladetyper i Danmark«, 2026 v2.1, s. 3",
            "figmaIds": [
              "R3-18"
            ]
          },
          {
            "title": "Knallertens slingren og bremsning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.6, pkt. 5-6 og 9-19",
            "figmaIds": [
              "R3-19"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du vil dreje til venstre. En modkørende motorcykel ses kortvarigt mellem biler, og dens fart er svær at bedømme.",
      "action": "Bliv holdende. Følg motorcyklens bevægelse over flere kig, og drej kun, når der er et tydeligt sikkert hul.",
      "why": "Den smalle profil kan få afstand og fart til at virke mindre kritiske, end de er.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.5-3.2.6 og 7.14; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvordan kan faste punkter i omgivelserne hjælpe dig med at vurdere en motorcykel?",
      "answer": "Så kan du se, hvor hurtigt motorcyklen flytter sig, i stedet for kun at bedømme dens lille silhuet."
    },
    "practicalNote": null
  },
  "cykler-smaa": {
    "sectionId": "cykler-smaa",
    "chapterId": "koeretoejer",
    "lead": "Cykler og små køretøjer kræver, at du kigger igen og igen. De er let at skjule og kan hurtigt nå et konfliktpunkt.",
    "cards": [
      {
        "title": "Vurder ankomst, ikke kun afstand",
        "body": "En cyklist kan se langt væk ud, men nå krydset, mens du drejer. Følg udviklingen, og sammenlign jeres forventede ankomst til samme punkt. Et enkelt blik på afstanden er ikke nok.\n\nCykler kan være hurtige og ustabile: Der er stor fartforskel mellem cykler. Elcykler kan nærme sig små knallerters fart. En racercykel kan være endnu hurtigere. En oprejst siddestilling er ikke bevis for lav fart. Cykler har begrænset bremseevne, og kraftig opbremsning kan give udskridning eller væltning. De er mindst stabile ved igangsætning og lav fart. Når føreren drejer hoved eller krop, kan cyklen slingre. Børn eller tung bagage øger slingren og følsomheden over for sidevind. Giv sideafstand, især når du passerer en cyklist, der sætter i gang eller kører op ad bakke.\n\nSpeed pedelec er en hurtig elcykel: En godkendt speed pedelec må yde motorhjælp op til 45 kilometer i timen, når føreren træder i pedalerne, og op til 20 kilometer i timen uden pedaltråd. Det er grænser for motorens hjælp, ikke en garanti for den faktiske fart i enhver nedkørsel. Føreren skal være mindst 15 år, bruge fastspændt cykelhjelm og have lygterne tændt hele døgnet. Førere under 18 år skal have den krævede kørekortret, mindst til lille knallert eller bil efter reglerne. Den kan ligne en almindelig cykel og være næsten lydløs. Så gentag orienteringen før sving, og bedøm dens ankomst og ikke bare udseendet.",
        "sourceIds": [
          "plan-b-1-1",
          "speed-pedelec-878",
          "speed-pedelec-fstyr"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.7-3.2.8 og 7.13; Plan B 3.2.7, pkt. 1, 3-14; Plan B 3.2.7, pkt. 2 og 5-7; BEK 878/2018 §§ 1 og 6-8, som ændret ved BEK 1035/2018; Færdselsstyrelsen »Speed pedelec«",
        "figmaIds": [
          "R3-20",
          "R3-21"
        ],
        "coverageParts": [
          {
            "title": "Vurder ankomst, ikke kun afstand",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.7-3.2.8 og 7.13",
            "figmaIds": []
          },
          {
            "title": "Cykler kan være hurtige og ustabile",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.7, pkt. 1, 3-14",
            "figmaIds": [
              "R3-20"
            ]
          },
          {
            "title": "Speed pedelec er en hurtig elcykel",
            "sourceIds": [
              "plan-b-1-1",
              "speed-pedelec-878",
              "speed-pedelec-fstyr"
            ],
            "sourceLocator": "Plan B 3.2.7, pkt. 2 og 5-7; BEK 878/2018 §§ 1 og 6-8, som ændret ved BEK 1035/2018; Færdselsstyrelsen »Speed pedelec«",
            "figmaIds": [
              "R3-21"
            ]
          }
        ]
      },
      {
        "title": "Små trafikanter forsvinder bag små ting",
        "body": "En stolpe, en parkeret bil eller en spejlramme kan skjule en cyklist eller knallert i flere sekunder. Bevæg hovedet, skift synsvinkel, og søg igen fra førerpladsen. Gør det især, før du krydser en cykelsti eller et fortov.\n\nCyklister ser ikke altid bagud: En cyklist har i udgangspunktet godt udsyn. Men et bagudblik kræver en ubekvem drejning af hoved og krop, og det kan påvirke styringen. Derfor undlades det ofte. En stor hætte kan begrænse bagudblikket yderligere. Regn eller sne kan få cyklisten til at knibe øjnene sammen eller vende ansigtet fra vejen. Forvent derfor ikke, at cyklisten har set din bil bagfra. Hold plads til en uventet sidebevægelse.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.1.3, 3.2.7-3.2.8 og 7.13; Plan B 3.2.7, pkt. 15-17",
        "figmaIds": [
          "R3-22"
        ],
        "coverageParts": [
          {
            "title": "Små trafikanter forsvinder bag små ting",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.1.3, 3.2.7-3.2.8 og 7.13",
            "figmaIds": []
          },
          {
            "title": "Cyklister ser ikke altid bagud",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.7, pkt. 15-17",
            "figmaIds": [
              "R3-22"
            ]
          }
        ]
      },
      {
        "title": "Gentag kontrollen efter standsning",
        "body": "Mens du holder for andre, fortsætter cyklister og små køretøjer med at bevæge sig. Kig derfor efter igen, lige før du sætter i gang eller drejer. Det gælder, selv om området var frit, da bilen standsede.\n\nElløbehjul og selvbalancerende køretøjer: Lovlige motoriserede løbehjul, elektriske skateboards og selvbalancerende køretøjer må højst køre 20 kilometer i timen på egen motorkraft. Det er ikke nok, at føreren lover at køre langsomt på en hurtigere model. De følger som udgangspunkt cyklistreglerne om placering, tegngivning, signaler og skiltning. Der kræves fastspændt cykelhjelm. Føreren skal normalt være fyldt 15 år. Under 15 år kræves ledsagelse og kontrol af en myndig person. Der er desuden en undtagelse for kørsel på skiltede lege- og opholdsområder. Selvbalancerende køretøjer styres med kropsvægt, stilling og balance. Unge førere kan mangle rutine, og orienteringen bagud kan være lige så vanskelig som på cykel. Selvbalancerende køretøjer og motoriserede skateboards må kun køre på cykelsti eller på vej i tættere bebygget område, hvor der ikke er cykelsti, og fartgrænsen højst er 50 kilometer i timen.\n\nEn fodgængers silhuet kan komme hurtigt: En fører på elløbehjul eller et selvbalancerende køretøj kan på afstand ligne en fodgænger. Du undervurderer nemt farten, især før et sving i et kryds. Vær også forberedt på, at nogle bruger fortove, gangstier og fodgængerfelter forkert. Det er en faremulighed, ikke en tilladelse til at køre der. Søg efter bevægelsen, og vær klar til at holde tilbage, også når den anden trafikant begår en fejl.",
        "sourceIds": [
          "plan-b-1-1",
          "elloeb-fstyr",
          "forsoeg-fstyr",
          "smaa-koeretoejer-9115",
          "elloeb-hjelm-55",
          "balance-hjelm-56",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.7-3.2.8 og 7.13; Plan B 3.2.8, pkt. 1-4 og 7; BEK 40/2019 §§ 1, 3 og 10 samt § 10 a som indsat ved BEK 55/2021; BEK 41/2019 §§ 1-4 og 11-12 samt § 12 a som indsat ved BEK 56/2021; Færdselsstyrelsen »Motoriserede (el-)løbehjul« og »Forsøgsordninger«; CIR1H 9115/2022, afsnit 4.2; Plan B 3.2.8, pkt. 5-6; Færdselsloven § 3",
        "figmaIds": [
          "R3-23",
          "R3-24"
        ],
        "coverageParts": [
          {
            "title": "Gentag kontrollen efter standsning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.7-3.2.8 og 7.13",
            "figmaIds": []
          },
          {
            "title": "Elløbehjul og selvbalancerende køretøjer",
            "sourceIds": [
              "plan-b-1-1",
              "elloeb-fstyr",
              "forsoeg-fstyr",
              "smaa-koeretoejer-9115",
              "elloeb-hjelm-55",
              "balance-hjelm-56"
            ],
            "sourceLocator": "Plan B 3.2.8, pkt. 1-4 og 7; BEK 40/2019 §§ 1, 3 og 10 samt § 10 a som indsat ved BEK 55/2021; BEK 41/2019 §§ 1-4 og 11-12 samt § 12 a som indsat ved BEK 56/2021; Færdselsstyrelsen »Motoriserede (el-)løbehjul« og »Forsøgsordninger«; CIR1H 9115/2022, afsnit 4.2",
            "figmaIds": [
              "R3-23"
            ]
          },
          {
            "title": "En fodgængers silhuet kan komme hurtigt",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 3.2.8, pkt. 5-6; Færdselsloven § 3",
            "figmaIds": [
              "R3-24"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Ved højresving har du set en cyklist bagude. Men cyklisten forsvinder bag en parkeret varebil, mens du venter.",
      "action": "Bliv holdende. Find cyklisten igen fra en bedre synsvinkel, og sving først, når den forventede bane er fri.",
      "why": "Cyklisten kan stadig bevæge sig mod krydset bag varebilen. Så kan den nå højresvingsområdet, før bilen er gennem svinget.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.7 og 7.13; Færdselsloven §§ 3 og 26"
    },
    "recall": {
      "prompt": "Hvorfor skal du søge efter cyklisten igen, når den forsvinder bag en forhindring?",
      "answer": "Fordi skjul ikke stopper cyklisten. Personen kan være nået tættere på konfliktpunktet uden at være synlig."
    },
    "practicalNote": "Du skal øve kig ved sving og ved krydsning af cykelsti i rigtig trafik med din kørelærer."
  },
  "laes-trailer": {
    "sectionId": "laes-trailer",
    "chapterId": "koeretoejer",
    "lead": "Læs og trailer ændrer bilens bevægelse, udsyn og lovlige rammer. Tjek det, før kombinationen sættes i gang.",
    "cards": [
      {
        "title": "Last skal blive, hvor den er placeret",
        "body": "Last, der kan flytte sig ved sving eller bremsning, ændrer bilens balance. Den kan ramme personer eller vejen. Fordel og fastgør lasten efter dens vægt og form, og tjek sikringen igen under en længere tur.\n\nTre fartegenskaber: Fartegenskaber er accelerationsevne, tophastighed og bremseevne. Accelerationsevne fortæller, hvor hurtigt et køretøj kommer op i fart. Tophastighed er, hvor hurtigt det kan køre. Den er ikke en tilladelse til at overskride fartgrænsen. Bremseevne fortæller, hvor hurtigt køretøjet kan komme ned i fart. Vurder alle tre, når du vælger afstand eller et hul i trafikken.\n\nTre styreegenskaber: Styrevillighed er, hvor hurtigt køretøjet reagerer, når rattet eller styret drejes. Retningsstabilitet er, hvor støt det holder kursen ved ligeudkørsel. Sidevindsfølsomhed er, hvor meget det påvirkes af sidevind. Egenskaberne varierer med konstruktion, belæsning og dæktryk, så et køretøj kan reagere anderledes efter læsning eller ved kraftig vind.\n\nVægt på forhjul og baghjul: Stor vægt på baghjulene giver som regel mere styrevillighed med tendens til overstyring, mere sidevindsfølsomhed og mindre retningsstabilitet. Stor vægt på forhjulene giver som regel mindre styrevillighed med tendens til understyring, mindre sidevindsfølsomhed og mere retningsstabilitet. Belæsning kan forstærke tendenserne, og forkert dæktryk kan ændre dem. Det er generelle tendenser, ikke en sikker beskrivelse af enhver moderne bil. Følg bilens anvisninger for last og dæktryk.\n\nElbilens acceleration kan overraske: Mange almindelige elbiler har større accelerationsevne end tilsvarende almindelige benzin- og dieselbiler. En bil, der ser helt almindelig ud, kan derfor nå et konfliktpunkt hurtigere, end du forventer. Vurder udviklingen i fart og afstand frem for bilens udseende, især ved igangsætning, overhaling og valg af vognbane før et kryds.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.3 og 6.2.7; Færdselsloven § 82; Plan B 3.1.1, pkt. 1a-c; Plan B 3.1.2, pkt. 1-6; Plan B 3.1.2, pkt. 2-6; Plan B 3.2.1, pkt. 2-5",
        "figmaIds": [
          "R3-1",
          "R3-2",
          "R3-3",
          "R3-6"
        ],
        "coverageParts": [
          {
            "title": "Last skal blive, hvor den er placeret",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.3 og 6.2.7; Færdselsloven § 82",
            "figmaIds": []
          },
          {
            "title": "Tre fartegenskaber",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.1.1, pkt. 1a-c",
            "figmaIds": [
              "R3-1"
            ]
          },
          {
            "title": "Tre styreegenskaber",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.1.2, pkt. 1-6",
            "figmaIds": [
              "R3-2"
            ]
          },
          {
            "title": "Vægt på forhjul og baghjul",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.1.2, pkt. 2-6",
            "figmaIds": [
              "R3-3"
            ]
          },
          {
            "title": "Elbilens acceleration kan overraske",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.1, pkt. 2-5",
            "figmaIds": [
              "R3-6"
            ]
          }
        ]
      },
      {
        "title": "Traileren følger en anden kurve",
        "body": "I et sving følger trailerens hjul ofte en snævrere linje end bilens. Giv ekstra plads ved hjørner og kantsten. Kig i spejlene gennem svinget, så du opdager en afvigelse, før den bliver fastlåst.\n\nPåhæng ændrer fart og stabilitet: En bil med påhængskøretøj har ofte ringere acceleration, lavere tilladt hastighed og ringere bremseevne end uden påhæng. Kombinationen kan slingre, og selv en lastbils store retningsstabilitet kan blive dårligere. På glat vej eller ved kraftig opbremsning ned ad bakke kan påhængskøretøjet skride og svinge på tværs af kørebanen. Giv plads ved møde og overhaling. Et stort påhængskøretøj kan kræve lige så meget plads til manøvrer som en stor lastbil.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.3 og 9.1; Plan B 3.2.3, pkt. 1-5 og 7-9",
        "figmaIds": [
          "R3-10"
        ],
        "coverageParts": [
          {
            "title": "Traileren følger en anden kurve",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 3.2.3 og 9.1",
            "figmaIds": []
          },
          {
            "title": "Påhæng ændrer fart og stabilitet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.3, pkt. 1-5 og 7-9",
            "figmaIds": [
              "R3-10"
            ]
          }
        ]
      },
      {
        "title": "Kombinationen skal passe sammen",
        "body": "Tjek registreringsoplysningerne for bil og trailer før afgang. Bilens tilladte påhængsvægt, trailerens tilladte totalvægt, den faktiske belastning og din førerret skal passe sammen. Én tilladt værdi afgør ikke hele kombinationen. Selve koblingen og udstyret tjekkes efter fabrikantens anvisninger.\n\nCampingvognen begrænser udsynet: En personbil med campingvogn har meget begrænsede muligheder for at se sig omkring, især bagud. Føreren kan have svært ved at opdage dig tæt bagved eller langs siderne, ligesom ved en lastbil. Hold afstand, så du både har eget udsyn og er lettere at opdage. Forvent ikke et baneskift eller en reaktion, som kræver, at føreren allerede har set dig.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.10, 1.3.1, pkt. 2-5; 6.1.3, pkt. 2-3; Plan B 3.2.3, pkt. 10 og afsnittet om reaktion på orienteringsvilkår",
        "figmaIds": [
          "R3-11"
        ],
        "coverageParts": [
          {
            "title": "Kombinationen skal passe sammen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.10, 1.3.1, pkt. 2-5; 6.1.3, pkt. 2-3",
            "figmaIds": []
          },
          {
            "title": "Campingvognen begrænser udsynet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 3.2.3, pkt. 10 og afsnittet om reaktion på orienteringsvilkår",
            "figmaIds": [
              "R3-11"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Efter læsning hænger traileren korrekt på bilen. Men en tung genstand kan glide frit på ladet ved opbremsning.",
      "action": "Undlad at køre. Placér og fastgør genstanden forsvarligt, og tjek, at registreringsoplysninger, førerret og faktisk belastning passer sammen.",
      "why": "En korrekt kobling forhindrer ikke løs last i at forskyde balancen eller skabe fare under turen.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 1.3.1, pkt. 2-5; 6.1.3, pkt. 2-3; Færdselsloven § 82"
    },
    "recall": {
      "prompt": "Hvorfor er trailerens tilladte totalvægt ikke det eneste, du skal tjekke?",
      "answer": "Fordi bilens trækevne, den faktiske belastning, koblingen, registreringsdataene og førerens kørekortret også indgår i den lovlige og sikre kombination."
    },
    "practicalNote": "Skal du senere køre med trailer, bør du lære kobling, tjek og kørsel på den konkrete kombination. Denne lektion giver ikke den praktiske instruktion. Den er heller ikke et gennemført kategori B-krav."
  },
  "opfattelse": {
    "sectionId": "opfattelse",
    "chapterId": "foereren",
    "lead": "Sikker kørsel kræver, at du opdager tegn, forstår dem og handler, før situationen bliver akut.",
    "cards": [
      {
        "title": "At se er ikke det samme som at opdage",
        "body": "Øjnene kan være rettet mod vejen, uden at den relevante fare bliver bearbejdet. Søg systematisk efter ændringer, kanter, sideveje og mennesker, og spørg dig selv, hvad der kan bevæge sig ind i din bane.\n\nOpfattelse er en føreropgave: Sikker kørsel afhænger mindst lige så meget af, hvordan du opfatter og bedømmer trafikken, som af din tekniske beherskelse af bilen. Mangelfuld opmærksomhed, fejlopfattelse og fejlbedømmelse spiller en væsentlig rolle ved de fleste færdselsuheld.\n\nSynet bærer orienteringen: De fleste oplysninger om færdslen kommer gennem synet. Vær opmærksom på øjenfejl og svækket syn, fordi de kan gøre faretegn sværere at opdage og bedømme i tide.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.1-4.1.4; Plan B 4.1.1, pkt. 1-2; Plan B 4.1.1, pkt. 3",
        "figmaIds": [
          "R4-1",
          "R4-2"
        ],
        "coverageParts": [
          {
            "title": "At se er ikke det samme som at opdage",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.1-4.1.4",
            "figmaIds": []
          },
          {
            "title": "Opfattelse er en føreropgave",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.1.1, pkt. 1-2",
            "figmaIds": [
              "R4-1"
            ]
          },
          {
            "title": "Synet bærer orienteringen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.1.1, pkt. 3",
            "figmaIds": [
              "R4-2"
            ]
          }
        ]
      },
      {
        "title": "Fart forkorter beslutningen",
        "body": "Når farten stiger, kører du længere, mens du opdager, vurderer og reagerer. Tilpas derfor farten før komplekse steder. Så kan du omsætte observationerne til en rolig handling i stedet for en sen nødbeslutning.\n\nReaktionstiden varierer: Reaktionstid er tiden fra et faretegn kan opfattes, til du begynder at handle. Den er ikke fast. Den varierer fra brøkdele af et sekund til mange sekunder, afhængigt af situation, opmærksomhed og forudseenhed. En rigtig, sikker reaktion er vigtigere end en hurtig forkert reaktion.\n\nBegrænset plads i opmærksomheden: Normalt kan du højst opfatte og reagere på 2 til 3 enkeltheder eller signaler per sekund. Kun en lille del af synsfeltet er skarp nok til alle detaljer. Tilpas farten, og flyt blikket regelmæssigt, så et enkelt punkt ikke får al opmærksomheden.\n\nAfstande over 50 meter: Afstande under omkring 50 meter bedømmes normalt nogenlunde korrekt, mens større afstande ofte overvurderes. Små køretøjer kan se længere væk ud, end de er. I usigtbart vejr udviskes perspektivets holdepunkter. Skab derfor ekstra tid, før du vælger at krydse deres bane.\n\nFartblindhed: Stille biler, god affjedring og få synlige holdepunkter kan få egen hastighed til at virke lavere. Efter nogen tids høj fart er det let at undervurdere farten, når grænsen sænkes. Brug speedometeret og sænk farten i tide.\n\nAndres fart er svær at bedømme: Hastighed under omkring 50 kilometer i timen bedømmes normalt nogenlunde korrekt. Højere hastighed undervurderes ofte. De fleste kan ikke bedømme farten nogenlunde korrekt på et køretøj over 200 meter væk. Vent på en tydelig, sikker mulighed i stedet for at stole på første indtryk.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.2-4.1.4; Færdselsloven § 3; Plan B 4.1.2, pkt. 1-3; Plan B 4.1.3, pkt. 1-3; Plan B 4.3.1, pkt. 1-3; Plan B 4.3.2, pkt. 1-3; Plan B 4.3.3, pkt. 1-2",
        "figmaIds": [
          "R4-3",
          "R4-4",
          "R4-12",
          "R4-13",
          "R4-14"
        ],
        "coverageParts": [
          {
            "title": "Fart forkorter beslutningen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.2-4.1.4; Færdselsloven § 3",
            "figmaIds": []
          },
          {
            "title": "Reaktionstiden varierer",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.1.2, pkt. 1-3",
            "figmaIds": [
              "R4-3"
            ]
          },
          {
            "title": "Begrænset plads i opmærksomheden",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.1.3, pkt. 1-3",
            "figmaIds": [
              "R4-4"
            ]
          },
          {
            "title": "Afstande over 50 meter",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.3.1, pkt. 1-3",
            "figmaIds": [
              "R4-12"
            ]
          },
          {
            "title": "Fartblindhed",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.3.2, pkt. 1-3",
            "figmaIds": [
              "R4-13"
            ]
          },
          {
            "title": "Andres fart er svær at bedømme",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.3.3, pkt. 1-2",
            "figmaIds": [
              "R4-14"
            ]
          }
        ]
      },
      {
        "title": "Forudseenhed bygger på tegn",
        "body": "En bold ved vejkanten, et åbent bildørhåndtag eller et hjul, der drejer, kan varsle næste bevægelse. Brug sådanne tegn til at skabe plads og være klar til at bremse. Antag dog ikke, at det varslede helt sikkert sker.\n\nSe efter det vigtige: Noget usædvanligt eller iøjnefaldende kan fange blikket, mens et vigtigere faretegn overses. Kendskab til typiske ulykkesårsager hjælper dig med at prioritere de tegn, der varsler, hvad andre kan gøre om lidt.\n\nBlikket gennem et sving: Du er tilbøjelig til at styre i den retning, du ser. I sving uden midterlinje kan du lade blikket følge den inderste vejkant fremad gennem svinget. I venstresving med midterlinje kan blikket følge midterlinjen. Flyt samtidig blikket væk fra noget, du risikerer at køre ind i.\n\nAlder og trafikantart: Undervisningsplanen fremhæver mange ulykker blandt gående på 5 til 10 år, cyklister på 10 til 15 år, knallertførere på 15 til 19 år, motorcyklister på 18 til 22 år og bilister på 18 til 24 år. Det gælder også ældre gående og cyklister. Tallene er grupper, der kræver særlig opmærksomhed. De er ikke en forudsigelse om den enkelte trafikant.\n\nSmå børn ved vejen: Børn under omkring 5 til 6 år mangler endnu forudsætninger for selv at færdes sikkert. Selv et forsigtigt barn kan handle impulsivt eller snuble. Når et lille barn færdes alene ved vejen, skal du sænke farten til et minimum og være klar til at bremse med det samme. Brug horn med omtanke. Lyden kan udløse panik.\n\nSkolebørns vurdering: Børn på omkring 6 til 10 år kender ofte reglerne. Men de kan tro sig sikre i fodgængerfelt eller ved grønt lys. De kan miste opmærksomheden, bruge lang tid på at orientere sig og have svært ved at bedømme fart, afstand og en fare, der endnu ikke er tydelig. Giv dem ekstra tid og plads.\n\nÆldre trafikanter: Nogle ældre ser, hører eller reagerer langsommere og kan have svært ved at gå. De kan føle sig sikre i et fodgængerfelt eller ved grønt lys uden at orientere sig tilstrækkeligt. En bil, der nærmer sig hurtigt, kører tæt forbi eller bremser brat, kan forskrække dem. Sæt farten ned, og giv rolig plads.\n\nLæs tegn på hensigt og behov: Se efter tegn på alder, højde, kropsholdning, gang, blik, kropsretning, mobilbrug og tegn på, om den anden trafikant har opdaget dig. En hvid stok eller et blindemærke viser behov for særligt hensyn. Brug tegnene til at forudse mulige handlinger, ikke til at antage, at du kender personens næste skridt.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.3-4.1.4 og 4.2; Plan B 4.1.4, pkt. 1-2; Plan B 4.2.1, pkt. 1-5; Plan B 4.5.1, pkt. 1-2; Plan B 4.5.2, pkt. 1-4; 4.6.2, pkt. 1; Plan B 4.5.2, pkt. 5-8; Plan B 4.5.2, pkt. 19-23; Plan B 4.6.1, pkt. 1-5; Færdselsloven § 3, stk. 2",
        "figmaIds": [
          "R4-5",
          "R4-11",
          "R4-24",
          "R4-25",
          "R4-26",
          "R4-28",
          "R4-29"
        ],
        "coverageParts": [
          {
            "title": "Forudseenhed bygger på tegn",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.3-4.1.4 og 4.2",
            "figmaIds": []
          },
          {
            "title": "Se efter det vigtige",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.1.4, pkt. 1-2",
            "figmaIds": [
              "R4-5"
            ]
          },
          {
            "title": "Blikket gennem et sving",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.2.1, pkt. 1-5",
            "figmaIds": [
              "R4-11"
            ]
          },
          {
            "title": "Alder og trafikantart",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.5.1, pkt. 1-2",
            "figmaIds": [
              "R4-24"
            ]
          },
          {
            "title": "Små børn ved vejen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.5.2, pkt. 1-4; 4.6.2, pkt. 1",
            "figmaIds": [
              "R4-25"
            ]
          },
          {
            "title": "Skolebørns vurdering",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.5.2, pkt. 5-8",
            "figmaIds": [
              "R4-26"
            ]
          },
          {
            "title": "Ældre trafikanter",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.5.2, pkt. 19-23",
            "figmaIds": [
              "R4-28"
            ]
          },
          {
            "title": "Læs tegn på hensigt og behov",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 4.6.1, pkt. 1-5; Færdselsloven § 3, stk. 2",
            "figmaIds": [
              "R4-29"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "En bold ruller ud fra en række parkerede biler. Der er endnu ingen person synlig.",
      "action": "Sænk farten med det samme, skab sideafstand, og vær klar til at standse, mens du søger efter et barn bag bilerne.",
      "why": "Bolden er et tidligt tegn på mulig bevægelse. Handler du, før barnet bliver synligt, får du mere plads og reaktionstid.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.3-4.1.4 og 4.2; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvordan adskiller forudseenhed sig fra at gætte?",
      "answer": "Forudseenhed kobler synlige tegn til mulige risici og skaber sikkerhedsmargin. Den behandler ikke muligheden som et sikkert faktum."
    },
    "practicalNote": null
  },
  "distraktion": {
    "sectionId": "distraktion",
    "chapterId": "foereren",
    "lead": "Distraktion kan flytte blikket, hænderne eller tankerne væk fra det, trafikken kræver lige nu.",
    "cards": [
      {
        "title": "Opmærksomhed kan være væk med øjnene fremme",
        "body": "En samtale eller besked kan optage din hjerne, selv når blikket peger mod vejen. Tegn kan blive set uden at blive forstået. Skær de sekundære opgaver ned, før trafikken bliver kompleks.\n\nOpgaver inde i bilen: At lede efter ting, læse, spise, drikke eller tale med en passager kan tage opmærksomhed fra trafikken. Lad en passager betjene udstyret, når det er muligt. Ellers brug et lovligt stop, før opgaven kræver dit blik eller dine hænder.\n\nFølelser påvirker kørslen: Stærk ophidselse, sorg eller bekymring kan trække opmærksomheden væk fra trafikken. Vurder, om du kan køre fuldt betryggende, og giv dig tid eller vælg anden transport, hvis sindstilstanden står i vejen.\n\nHvor ofte opmærksomheden flytter sig: Undervisningsplanen beskriver distraktion i omkring en tredjedel af køretiden. Den anslår, at omkring to tredjedele af årsagerne til uopmærksomhed findes inde i bilen. Det understreger, hvor vigtigt det er at rydde opgaver væk, før og under kørslen.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.5-4.1.7; Plan B 4.1.6, pkt. 4-6; Plan B 4.1.6, pkt. 7; 4.4.3, pkt. 5; Færdselsloven § 54, stk. 2; Plan B 8.2.1, pkt. 1-3",
        "figmaIds": [
          "R4-9",
          "R4-10",
          "R4-38"
        ],
        "coverageParts": [
          {
            "title": "Opmærksomhed kan være væk med øjnene fremme",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.5-4.1.7",
            "figmaIds": []
          },
          {
            "title": "Opgaver inde i bilen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.1.6, pkt. 4-6",
            "figmaIds": [
              "R4-9"
            ]
          },
          {
            "title": "Følelser påvirker kørslen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 4.1.6, pkt. 7; 4.4.3, pkt. 5; Færdselsloven § 54, stk. 2",
            "figmaIds": [
              "R4-10"
            ]
          },
          {
            "title": "Hvor ofte opmærksomheden flytter sig",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.2.1, pkt. 1-3",
            "figmaIds": [
              "R4-38"
            ]
          }
        ]
      },
      {
        "title": "Håndholdt udstyr er forbudt under kørsel",
        "body": "Færdselsloven forbyder føreren at bruge håndholdt teleudstyr og andre håndholdte kommunikationsapparater under kørsel. Håndfri betjening gør ikke automatisk enhver brug forsvarlig. Den generelle pligt til opmærksom og hensynsfuld kørsel gælder stadig.\n\nHåndholdt udstyr og opmærksomhed: Under kørsel må du ikke bruge håndholdt teleudstyr eller andre håndholdte kommunikationsapparater. Det gælder for eksempel mobiltelefon, smartwatch, tablet og GPS. Også en håndfri samtale eller at lytte til beskeder optager en del af opmærksomheden. Det kan forlænge reaktionstiden. Afbryd samtalen, hvis den forstyrrer kørslen.\n\nSanktioner for håndholdt brug: Håndholdt brug under kørsel i almindelig bil kan give bøde og ét klip i kørekortet. Frakendelse kan også følge, hvis du tilsidesætter væsentlige hensyn til færdselssikkerheden og derved forvolder personskade eller tingsskade eller skaber fare for det. Almindelig ulempe alene er ikke denne frakendelsesgrund.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.5-4.1.7; Færdselsloven §§ 3 og 55 a; Færdselsloven § 55 a, stk. 1; Plan B 4.1.5, pkt. 1-6; Færdselsloven §§ 3, 55 a, 118, 125, stk. 1, nr. 1, og stk. 2, nr. 1; Plan B 4.1.7, pkt. 1-2",
        "figmaIds": [
          "R4-7",
          "R4-8"
        ],
        "coverageParts": [
          {
            "title": "Håndholdt udstyr er forbudt under kørsel",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.5-4.1.7; Færdselsloven §§ 3 og 55 a",
            "figmaIds": []
          },
          {
            "title": "Håndholdt udstyr og opmærksomhed",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven § 55 a, stk. 1; Plan B 4.1.5, pkt. 1-6",
            "figmaIds": [
              "R4-7"
            ]
          },
          {
            "title": "Sanktioner for håndholdt brug",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 3, 55 a, 118, 125, stk. 1, nr. 1, og stk. 2, nr. 1; Plan B 4.1.7, pkt. 1-2",
            "figmaIds": [
              "R4-8"
            ]
          }
        ]
      },
      {
        "title": "Planlæg et sikkert stop",
        "body": "Hvis navigationen, en besked eller en genstand kræver din opmærksomhed, så find et lovligt sted, og stop kørslen, før du betjener udstyret i hånden. Håndholdt brug er også ulovlig, mens du holder for rødt eller i kø, fordi du stadig regnes for kørende.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.5-4.1.7; Færdselsloven § 55 a; Nordjyllands Politi, dom af 10. januar 2025, omtalt 14. januar 2025"
      }
    ],
    "case": {
      "context": "Navigationen mister ruten lige før et kompliceret kryds. Telefonen ligger løst på passagersædet.",
      "action": "Kør videre efter skiltningen uden at række efter telefonen. Find senere et lovligt sted at stoppe, og ændr ruten.",
      "why": "Krydset kræver kig og valg. En håndholdt opgave tager blik og tanker væk netop dér, hvor situationen udvikler sig hurtigt.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 4.1.5-4.1.7; Færdselsloven §§ 3 og 55 a"
    },
    "recall": {
      "prompt": "Hvorfor kan håndfri betjening stadig være distraherende?",
      "answer": "Fordi samtalen eller opgaven kan optage din forståelse og beslutningsevne, selv om begge hænder er på rattet."
    },
    "practicalNote": null
  },
  "traet-medicin": {
    "sectionId": "traet-medicin",
    "chapterId": "foereren",
    "lead": "Du skal lade bilen stå, når træthed, sygdom eller påvirkende midler gør, at du ikke kan køre fuldt betryggende.",
    "cards": [
      {
        "title": "Vurder dig selv, før du kører",
        "body": "Gentagne koncentrationssvigt, oversete tegn eller svært ved at holde opmærksomheden er relevante advarsler. De er ikke noget, du skal afprøve i trafikken. Vurder din køreevne ærligt, før turen, og på ny, hvis din tilstand ændrer sig.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4.3 og 8.1; Færdselsloven § 54"
      },
      {
        "title": "Medicin kan ændre køreevnen",
        "body": "Et lægemiddel kan påvirke opmærksomhed, reaktion eller dømmekraft, og virkningen kan variere. Følg præparatets advarsler og den faglige information, du har fået. Kør ikke, hvis du ikke kan føre bilen fuldt betryggende.\n\nRød trekant på medicin: Medicin, der kan nedsætte opmærksomhed eller reaktionsevne, er ofte mærket med en rød advarselstrekant. Fravær af trekanten er ikke en garanti for sikker kørsel. Du må ikke føre eller forsøge at føre bilen, hvis sygdom, træthed eller medicin gør dig ude af stand til at køre fuldt betryggende.\n\nMedicin sammen med alkohol: Alkohol kan forstærke medicins sløvende virkning kraftigt. Spørg lægen eller apoteket, hvordan netop din medicin påvirker køreevnen, især ved ny behandling eller ændret dosis. Kør kun, når du kan gøre det fuldt betryggende.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4.3 og 8.1; Færdselsloven § 54; Plan B 4.4.3, pkt. 1-4; Færdselsloven § 54, stk. 2; Plan B 4.4.3, pkt. 2-4; Færdselsloven § 54, stk. 2",
        "figmaIds": [
          "R4-22",
          "R4-23"
        ],
        "coverageParts": [
          {
            "title": "Medicin kan ændre køreevnen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4.3 og 8.1; Færdselsloven § 54",
            "figmaIds": []
          },
          {
            "title": "Rød trekant på medicin",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 4.4.3, pkt. 1-4; Færdselsloven § 54, stk. 2",
            "figmaIds": [
              "R4-22"
            ]
          },
          {
            "title": "Medicin sammen med alkohol",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 4.4.3, pkt. 2-4; Færdselsloven § 54, stk. 2",
            "figmaIds": [
              "R4-23"
            ]
          }
        ]
      },
      {
        "title": "Tjek køreevnen efter en pause",
        "body": "At stoppe kan give dig mulighed for at vurdere din tilstand igen. Men en kort pause garanterer ikke, at køreevnen er kommet tilbage. Fortsæt kun, hvis du reelt kan køre fuldt betryggende. Ellers skal turen ikke fortsætte.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4.3 og 8.1; Færdselsloven § 54"
      }
    ],
    "case": {
      "context": "På en aftentur opdager du, at du har overset to vejvisninger. Du har svært ved at fastholde opmærksomheden.",
      "action": "Find et sikkert og lovligt sted at stoppe, og fortsæt ikke, medmindre du igen kan køre fuldt betryggende.",
      "why": "De gentagne svigt viser, at vigtig information ikke bliver bearbejdet. Presser du videre, kan næste oversete forhold blive farligt.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4.3 og 8.1; Færdselsloven § 54"
    },
    "recall": {
      "prompt": "Hvorfor er det ikke nok at vurdere træthed ud fra, om du stadig kan holde bilen på vejen?",
      "answer": "Fordi sikker kørsel også kræver, at du opdager og bearbejder tegn, risici og ændringer i tide."
    },
    "practicalNote": null
  },
  "alkohol-stoffer": {
    "sectionId": "alkohol-stoffer",
    "chapterId": "foereren",
    "lead": "Alkohol og andre påvirkende stoffer svækker netop de evner, du bruger til at vurdere din egen sikkerhed.",
    "cards": [
      {
        "title": "Påvirkning og selvvurdering hænger dårligt sammen",
        "body": "Alkohol kan forringe opmærksomhed, reaktion og dømmekraft, samtidig med at du føler dig mere sikker. Planlæg derfor transporten, før du drikker eller tager noget. Lad ikke en senere følelse afgøre, om bilen bruges.\n\nAlkohol og ulykkesrisiko: Selv små mængder alkohol kan forringe opfattelses- og reaktionsevnen. Undervisningsplanens risikotal angiver, at 0,5 til 0,8 promille kan øge ulykkesrisikoen op til 10 gange, 0,8 til 1,2 promille op til 30 gange og over 1,2 promille op til 200 gange. Det er størrelsesordener for risiko, ikke et sikkert mål for en bestemt tur.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4.1-4.4.2 og 8.1; Færdselsloven § 53; Plan B 8.1.1, pkt. 7-9; Plan B 4.4.1, pkt. 1",
        "figmaIds": [
          "R4-34"
        ],
        "coverageParts": [
          {
            "title": "Påvirkning og selvvurdering hænger dårligt sammen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4.1-4.4.2 og 8.1; Færdselsloven § 53",
            "figmaIds": []
          },
          {
            "title": "Alkohol og ulykkesrisiko",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.1, pkt. 7-9; Plan B 4.4.1, pkt. 1",
            "figmaIds": [
              "R4-34"
            ]
          }
        ]
      },
      {
        "title": "Lovgrænsen er ikke et personligt mål",
        "body": "Den almindelige grænse er overskredet, når alkoholkoncentrationen er over 0,50 promille i blodet, eller over 0,25 milligram per liter udåndingsluft. I de første tre år, efter du har fået retten til kategori B, gælder over 0,20 promille eller over 0,10 milligram per liter. Spirituskørsel kan også straffes under talgrænsen, hvis alkoholen hindrer betryggende kørsel.\n\nDen lavere grænse ved B-kørsel: Den lavere promillegrænse i de første tre år efter første B-førerret gælder ved kørsel i almindelig bil, altså kategori B.\n\nFørstegangssanktioner for alkohol: Ved over 0,50 og højst 2,00 promille er førstegangssanktionen normalt en stor bøde. Højere promille kan give fængsel. Over 0,50 og højst 1,20 promille medfører normalt betinget frakendelse, men en ny fører kan få kørselsforbud. Over 1,20 promille medfører normalt ubetinget frakendelse i mindst tre år. Gentagelser skærper følgerne.\n\nKonfiskation og generhvervelse: Ved spirituskørsel over 2,00 promille skal køretøjet som udgangspunkt konfiskeres. Også ved en lavere promille kan det konfiskeres, hvis lovens øvrige betingelser er opfyldt. Det kan for eksempel være ved gentagen spirituskørsel. Ved kørsel over 2,00 promille kan konfiskationen også omfatte en andens bil. Loven undtager dog tilfælde, hvor det ville være uforholdsmæssigt for ejeren. Efter spirituskørsel med betinget eller ubetinget frakendelse eller kørselsforbud kræves ANT-kursus for at bevare eller få førerretten tilbage. Der kræves normalt også en kontrollerende køreprøve. Nogle omfattes desuden af alkolås.\n\nFrivillig og obligatorisk alkolås: I den frivillige alkolåsordning kan du efter nærmere betingelser søge om at køre med alkolås i frakendelsestiden. I den obligatoriske ordning må du i de første to år efter frakendelsestidens udløb kun køre i køretøjer med godkendt alkolås. Vælger du ikke ordningen, kan du først få førerretten tilbage efter de to år.\n\nPolitiets kontrol og overladelse: Politiet kan til enhver tid kræve en udåndingsprøve af en fører. Du må ikke overlade et køretøj til en person, der på grund af alkohol eller anden påvirkning ikke kan føre det fuldt betryggende.\n\nHvad er en genstand?: Én genstand er 12 gram ren alkohol. Det svarer til omtrent 33 centiliter almindelig øl, 12 centiliter vin, 8 centiliter hedvin eller 4 centiliter spiritus. Styrke og portionsstørrelse kan variere, så et glas er ikke automatisk én genstand.\n\nAlkohol forbrændes i sit eget tempo: Som undervisningsmæssig tommelfingerregel bruger en person på 60 kilo halvanden til 2 timer på at forbrænde én genstand. Promillen kan fortsat stige i 30 til 90 minutter efter sidste genstand. Kaffe, søvn og motion øger ikke alkoholforbrændingen. Brug ikke en beregning som bevis på, at du kan køre.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "fstyr-alkolaas"
        ],
        "sourceLocator": "Færdselsloven § 53, stk. 1-3; Undervisningsplan kategori B v1.1, 4.4.1, pkt. 3-6; Færdselsloven § 53, stk. 1-3, især stk. 2; Plan B 4.4.1, pkt. 5; Færdselsloven §§ 117, 125-128; Plan B 4.4.1, pkt. 7-12; Færdselsloven §§ 60 a, stk. 2, 60 b, stk. 1, 60 c, stk. 2, og 133 a, stk. 1-3; Plan B 4.4.1, pkt. 11, 13 og 16; Færdselsloven §§ 60 a, stk. 3-4 og 132 a; Plan B 4.4.1, pkt. 17-19; Færdselsstyrelsen, Alkolås; Færdselsloven §§ 54, stk. 4 og 55, stk. 1; Plan B 4.4.1, pkt. 14-15; Plan B 8.1.1, pkt. 12; Plan B 8.1.1, pkt. 4, 6 og 14-16",
        "figmaIds": [
          "R4-15",
          "R4-16",
          "R4-17",
          "R4-18",
          "R4-19",
          "R4-35",
          "R4-36"
        ],
        "coverageParts": [
          {
            "title": "Lovgrænsen er ikke et personligt mål",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Færdselsloven § 53, stk. 1-3; Undervisningsplan kategori B v1.1, 4.4.1, pkt. 3-6",
            "figmaIds": []
          },
          {
            "title": "Den lavere grænse ved B-kørsel",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven § 53, stk. 1-3, især stk. 2; Plan B 4.4.1, pkt. 5",
            "figmaIds": [
              "R4-15"
            ]
          },
          {
            "title": "Førstegangssanktioner for alkohol",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 117, 125-128; Plan B 4.4.1, pkt. 7-12",
            "figmaIds": [
              "R4-16"
            ]
          },
          {
            "title": "Konfiskation og generhvervelse",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 60 a, stk. 2, 60 b, stk. 1, 60 c, stk. 2, og 133 a, stk. 1-3; Plan B 4.4.1, pkt. 11, 13 og 16",
            "figmaIds": [
              "R4-17"
            ]
          },
          {
            "title": "Frivillig og obligatorisk alkolås",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1",
              "fstyr-alkolaas"
            ],
            "sourceLocator": "Færdselsloven §§ 60 a, stk. 3-4 og 132 a; Plan B 4.4.1, pkt. 17-19; Færdselsstyrelsen, Alkolås",
            "figmaIds": [
              "R4-18"
            ]
          },
          {
            "title": "Politiets kontrol og overladelse",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 54, stk. 4 og 55, stk. 1; Plan B 4.4.1, pkt. 14-15",
            "figmaIds": [
              "R4-19"
            ]
          },
          {
            "title": "Hvad er en genstand?",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.1, pkt. 12",
            "figmaIds": [
              "R4-35"
            ]
          },
          {
            "title": "Alkohol forbrændes i sit eget tempo",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.1, pkt. 4, 6 og 14-16",
            "figmaIds": [
              "R4-36"
            ]
          }
        ]
      },
      {
        "title": "Andre stoffer kan også udelukke kørsel",
        "body": "Euforiserende stoffer og andre påvirkende midler kan gøre kørsel ulovlig eller uforsvarlig. Kombinationer og eftervirkninger er ikke noget, du bør teste bag rattet. Vælg en transportform uden egen kørsel.\n\nKørsel med bevidsthedspåvirkende stoffer: Det er forbudt at føre eller forsøge at føre et motordrevet køretøj med visse bevidsthedspåvirkende stoffer i blodet. Det gælder dog ikke, hvis stoffet er taget i overensstemmelse med en lovlig recept. Kørsel uden for receptens anvisning er også ulovlig. Uden lovlig recept kan en førstegangsovertrædelse med andre stoffer end THC give bøde og ubetinget frakendelse. Overskridelse af en lovlig recept bedømmes særskilt og kan medføre betinget frakendelse. THC har egne niveauer. Uanset recept må du ikke køre, hvis du ikke kan gøre det fuldt betryggende.\n\nTHC har tre sanktionsniveauer: Ved THC-kørsel uden lovlig recept kan et niveau over 0,001 og højst 0,003 milligram per kilo blod ved førstegangstilfælde give bøde og klip. Over 0,003 og højst 0,009 kan give bøde og betinget frakendelse. Over 0,009 kan give bøde og ubetinget frakendelse i mindst tre år. THC indtaget ud over en lovlig recept er også ulovligt. Men grænsen for ubetinget frakendelse anvendes ikke på samme måde. Gentagelse skærper følgerne. Politiet kan til enhver tid kræve spyt- eller svedprøve.\n\nAndre stoffers ulykkesrisiko: Undervisningsplanen angiver op til tre gange højere ulykkesrisiko ved cannabis, op til 10 gange ved kokain eller heroin og op til 30 gange ved amfetamin. Kombinationen af alkohol og andre stoffer kan øge risikoen op til 200 gange. Tallene beskriver risiko på gruppeniveau og gør ikke en enkelt tur sikker.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4 og 8.1; Færdselsloven § 54; Færdselsloven §§ 54, stk. 1-2, 117, 125, stk. 1, nr. 6 og 126, stk. 1, nr. 2; Plan B 4.4.2, pkt. 3-6; Færdselsloven §§ 54, 55, 117, 125-128; Plan B 4.4.2, pkt. 6-10; Plan B 8.1.2, pkt. 2-5",
        "figmaIds": [
          "R4-20",
          "R4-21",
          "R4-37"
        ],
        "coverageParts": [
          {
            "title": "Andre stoffer kan også udelukke kørsel",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4 og 8.1; Færdselsloven § 54",
            "figmaIds": []
          },
          {
            "title": "Kørsel med bevidsthedspåvirkende stoffer",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 54, stk. 1-2, 117, 125, stk. 1, nr. 6 og 126, stk. 1, nr. 2; Plan B 4.4.2, pkt. 3-6",
            "figmaIds": [
              "R4-20"
            ]
          },
          {
            "title": "THC har tre sanktionsniveauer",
            "sourceIds": [
              "fl-2026",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven §§ 54, 55, 117, 125-128; Plan B 4.4.2, pkt. 6-10",
            "figmaIds": [
              "R4-21"
            ]
          },
          {
            "title": "Andre stoffers ulykkesrisiko",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.2, pkt. 2-5",
            "figmaIds": [
              "R4-37"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Efter en fest siger en ven, at du virker upåvirket, og foreslår, at du kører den korte vej hjem.",
      "action": "Lad bilen stå, og brug den transportløsning, der blev planlagt uden egen kørsel.",
      "why": "Vennens indtryk og turens længde siger ikke, om din opmærksomhed og reaktion er sikre. Heller ikke, om loven er overholdt.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 4.4 og 8.1; Færdselsloven §§ 53-54"
    },
    "recall": {
      "prompt": "Hvorfor er følelsen af at være upåvirket et usikkert grundlag for at beslutte?",
      "answer": "Fordi påvirkningen kan svække både køreevnen og evnen til at bedømme, at du er svækket."
    },
    "practicalNote": null
  },
  "holdning": {
    "sectionId": "holdning",
    "chapterId": "foereren",
    "lead": "Din holdning viser sig i den sikkerhedsmargin, du vælger, når der er tidspres, irritation eller gruppepres.",
    "cards": [
      {
        "title": "Vaner og risikovurdering",
        "body": "Når en risikabel vane gentages uden uheld, kan den begynde at føles sikker. Men at intet er sket, er ikke bevis for god kørsel. Vurder handlingen ud fra risiko og regler, ikke ud fra tidligere held.\n\nRisikoblindhed: Når en risikabel handling gentages uden uheld, virker den ufarlig. Det gælder også uændret fart i dårligt vejr og ekstra opgaver under kørslen. Bedøm risikoen ud fra de forhold, du har nu, selv om tidligere ture gik godt.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.7 og 8.2; Plan B 4.7.4; 8.2.1",
        "figmaIds": [
          "R4-33"
        ],
        "coverageParts": [
          {
            "title": "Vaner og risikovurdering",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.7 og 8.2",
            "figmaIds": []
          },
          {
            "title": "Risikoblindhed",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.7.4; 8.2.1",
            "figmaIds": [
              "R4-33"
            ]
          }
        ]
      },
      {
        "title": "Tilpas farten trods tidspres",
        "body": "Forsinkelse kan få dig til at forkorte afstande og acceptere usikre huller. Anerkend presset. Bevar den nødvendige margin, og lad ankomsttiden ændre sig i stedet for at flytte risikoen over på andre.\n\nUnge førere: Undervisningsplanen siger, at unge har den bedst udviklede opfattelses- og reaktionsevne, men også er den mest uheldsudsatte gruppe. Manglende erfaring og risikable holdninger kan gøre det svært at tilpasse farten, vurdere egne manøvrer og forudse andres fejl. Det er en beskrivelse af en gruppe. Din egen kørsel afhænger også af din erfaring og holdning. Bevar sikkerhedsmargenen, selv om du reagerer hurtigt.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.7 og 8.2; Færdselsloven § 3; Plan B 4.5.2, pkt. 14-18",
        "figmaIds": [
          "R4-27"
        ],
        "coverageParts": [
          {
            "title": "Tilpas farten trods tidspres",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.7 og 8.2; Færdselsloven § 3",
            "figmaIds": []
          },
          {
            "title": "Unge føreres erfaring",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.5.2, pkt. 14-18",
            "figmaIds": [
              "R4-27"
            ]
          }
        ]
      },
      {
        "title": "Defensiv kørsel giver plads til andres fejl",
        "body": "Du kan følge reglerne og stadig møde en trafikant, der overser dig. Afstand, moderat fart og tydelig kommunikation giver dig handlemuligheder, når andre gør noget uventet. Du behøver ikke afgøre, hvem der har skyld, lige i øjeblikket.\n\nEgne begrænsninger: Kend dine egne begrænsninger, og vær kritisk over for dit første indtryk af trafikken. Vælg en køremåde med god tid og afstand, så du har flere handlemuligheder.\n\nHjælp gennem køremåden: Vis tålmodighed over for folk, der mangler rutine eller kender området dårligt. Giv tid, plads og tydelige signaler, så de kan finde en sikker løsning. Lad ikke andres fejl få dig til selv at køre usikkert.\n\nNår nogen leder efter vej: En fører, der søger en adresse eller vej, kan sætte farten ned og skifte placering. Hold afstand, undgå pres, og giv plads til et sikkert vognbaneskifte eller en anden placering. Det gælder, selv om den søgende fører har pligt til at sikre manøvren. Hold ekstra afstand til usikre førere. Ved vejarbejdere vælger du særlig lav fart og god afstand.\n\nUndgå unødig uro: Brug ikke horn eller lyssignal for at presse en langsom fører i gang. Skæld heller ikke ud med horn, lys, fagter eller tilråb, når en fører kører ind foran dig og mindsker din afstand. Skab selv afstand igen. Giv dog en nødvendig fareadvarsel med horn eller lyssignal. Undgå uro, der bare forstyrrer andre. I lygtetændingstiden bruger du lyssignal i stedet for horn, medmindre faren er overhængende.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.7 og 8.2; Plan B 4.1.4, pkt. 3-4; Plan B 4.7.1, pkt. 1 og 4-5; Plan B 4.7.1, pkt. 8-9; Plan B 4.7.2, pkt. 1-2; Plan B 4.7.2, pkt. 3 og 5-7; færdselsloven § 7, stk. 2, og § 41, stk. 2, nr. 12; Plan B 4.7.2, pkt. 8-10; Færdselsloven § 32, stk. 1",
        "figmaIds": [
          "R4-6",
          "R4-30",
          "R4-31",
          "R4-32"
        ],
        "coverageParts": [
          {
            "title": "Defensiv kørsel giver plads til andres fejl",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 4.7 og 8.2",
            "figmaIds": []
          },
          {
            "title": "Egne begrænsninger og sikkerhedsmargin",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.1.4, pkt. 3-4",
            "figmaIds": [
              "R4-6"
            ]
          },
          {
            "title": "Hjælp gennem køremåden",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.7.1, pkt. 1 og 4-5; Plan B 4.7.1, pkt. 8-9",
            "figmaIds": [
              "R4-30"
            ]
          },
          {
            "title": "Når nogen leder efter vej",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 4.7.2, pkt. 1-2; Plan B 4.7.2, pkt. 3 og 5-7; færdselsloven § 7, stk. 2, og § 41, stk. 2, nr. 12",
            "figmaIds": [
              "R4-31"
            ]
          },
          {
            "title": "Undgå unødig uro",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 4.7.2, pkt. 8-10; Færdselsloven § 32, stk. 1",
            "figmaIds": [
              "R4-32"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "En utålmodig passager vil have dig til at tage et lille hul i tæt trafik, fordi I er forsinkede.",
      "action": "Vent på et tydeligt sikkert hul. Accepter forsinkelsen, og diskuter ikke beslutningen midt i manøvren.",
      "why": "Passagerens tidspres ændrer ikke trafikkens bevægelser. Sikkerhedsmarginen giver dig plads til at håndtere andres uventede handlinger.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 4.7 og 8.2; Færdselsloven § 3"
    },
    "recall": {
      "prompt": "Hvordan kan mange ture uden uheld gøre en dårlig vane farligere?",
      "answer": "De kan få dig til at forveksle held med sikkerhed, så du gradvist accepterer mindre margin."
    },
    "practicalNote": null
  },
  "vaadt-glat": {
    "sectionId": "vaadt-glat",
    "chapterId": "vej-vejr",
    "lead": "Våd eller glat vej gør det svært at bremse, styre og ændre fart på samme tid.",
    "cards": [
      {
        "title": "Vejgreb ved acceleration, bremsning og sving",
        "body": "Dækkene bruger vejgreb til både sideføring og bremsning. En kraftig opbremsning midt i et sving kræver begge dele på én gang. Sænk derfor farten før kurven. Styr og skift fart så roligt, som forholdene kræver.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.1-5.2.4 og 9.1"
      },
      {
        "title": "Tilpas før den glatte del",
        "body": "Broer, skyggepartier, blade, vand eller skiftende belægning kan ændre vejgrebet lokalt. Opdag tegnene tidligt. Sænk farten og øg afstanden, mens bilen stadig har godt greb. Reager ikke brat, når du er kommet ind i området.\n\nPletvis glat ved temperaturskift: I overgangen mellem efterår og vinter og mellem vinter og forår kan kørebanen være glat få steder, selv om resten har greb. Vær især opmærksom ved skov, moser, lavninger, søer og strand, langs jordvolde og på eller under broer, når temperaturen nærmer sig frysepunktet.\n\nNår belægningen bliver fedtet: Jord fra traktorer ved markarbejde gør ofte vejene fedtede om foråret og efteråret. Nedfaldne blade kan gøre det samme om efteråret. En regnbyge efter en tør periode blander vand med støv og olierester og kan pludselig svække vejgrebet.\n\nBelægningens greb skifter: Grov asfalt med ru småsten giver normalt det bedste greb. Jord og grus giver ringere greb og kræver lavere fart i sving og ved bremsning. Brosten kan hurtigt blive glatte i regn. Ved hedebølge kan asfalt blive blød og glat.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.3-5.2.4 og 9.1; Plan B 5.2.2, pkt. 5-6 og 9; Plan B 5.2.2, pkt. 7-8 og 10-11; 5.2.3, pkt. 32; Plan B 5.2.3, pkt. 27-30 og 33",
        "figmaIds": [
          "R5-3",
          "R5-4",
          "R5-10"
        ],
        "coverageParts": [
          {
            "title": "Tilpas før den glatte del",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.3-5.2.4 og 9.1",
            "figmaIds": []
          },
          {
            "title": "Pletvis glat ved temperaturskift",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.2, pkt. 5-6 og 9",
            "figmaIds": [
              "R5-3"
            ]
          },
          {
            "title": "Når belægningen bliver fedtet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.2, pkt. 7-8 og 10-11; 5.2.3, pkt. 32",
            "figmaIds": [
              "R5-4"
            ]
          },
          {
            "title": "Belægningens greb skifter",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 27-30 og 33",
            "figmaIds": [
              "R5-10"
            ]
          }
        ]
      },
      {
        "title": "Dækkene kan ikke ophæve forholdene",
        "body": "Korrekt dæktryk og nok mønster støtter kontakten med vejen, men fjerner ikke risikoen ved vand, sne eller is. Du skal stadig tilpasse fart, afstand og bevægelser til det greb, der faktisk er.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 1.2.7, 5.2 og 9.1; Færdselsloven § 41"
      }
    ],
    "case": {
      "context": "Regnen tiltager før en kurve, og vand samler sig i sporene. Bilen foran sænker farten.",
      "action": "Slip speederen roligt, øg afstanden og vælg en fart før kurven, så du ikke skal bremse kraftigt i svinget.",
      "why": "Vand kan svække dækkenes kontakt. Store styre- og bremsekrav på samme tid bruger mere af det begrænsede vejgreb.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2 og 9.1; Færdselsloven § 41"
    },
    "recall": {
      "prompt": "Hvorfor er det bedre at sænke farten før en glat kurve end midt i den?",
      "answer": "Fordi dækkene så ikke samtidig skal levere stor bremsekraft og den sidekraft, der holder bilen i kurven."
    },
    "practicalNote": "Vejgreb og den rigtige reaktion på glat føre skal opleves i praktisk kørsel, også på et køreteknisk anlæg."
  },
  "sigt": {
    "sectionId": "sigt",
    "chapterId": "vej-vejr",
    "lead": "Dårlig sigt ændrer, hvor tidligt du kan opdage en fare, og dermed hvilken fart og afstand der er forsvarlig.",
    "cards": [
      {
        "title": "Du skal kunne reagere inden for det synlige",
        "body": "Tåge, mørke, regn eller blænding forkorter den strækning, du kan overskue. Tilpas farten, så du når at reagere sikkert på ny information. Øg afstanden til bilen foran.\n\nVejlys fjerner ikke mørkets risiko: I mørke er ulykkesrisikoen langt større på veje uden belysning end på belyste veje. Selv med vejlys kan regn og mange reflekser gøre det svært at orientere sig. Se efter forhindringer og gående, og vælg en fart, der passer til det, du faktisk kan se.\n\nMørke gør andre sværere at bedømme: I mørke er fart og afstand svære at vurdere, fordi der er færre holdepunkter. Dine egne lygter rækker kun et stykke, og modkørende kan blænde. Parkerede biler, mørkklædte gående og cyklister uden lys kan først blive synlige sent.\n\nKantpæle og vejens forløb: Kantpæle har gul refleks i højre side af vejen og hvid refleks i venstre. Brug også kørebanestriber og anden reflekterende afmærkning til at følge vejen i mørke. Sørg for, at bilen kan standse inden for den strækning, lygterne lyser op.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4 og 7.19; Færdselsloven §§ 3 og 41; Plan B 5.2.3, pkt. 42-44; Plan B 7.19.2, pkt. 1-6; Plan B 7.19.3, pkt. 1-2; BEK 425/2023 § 48, N 41",
        "figmaIds": [
          "R5-12",
          "R5-18",
          "R5-19"
        ],
        "coverageParts": [
          {
            "title": "Du skal kunne reagere inden for det synlige",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4 og 7.19; Færdselsloven §§ 3 og 41",
            "figmaIds": []
          },
          {
            "title": "Vejlys fjerner ikke mørkets risiko",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 42-44",
            "figmaIds": [
              "R5-12"
            ]
          },
          {
            "title": "Mørke gør andre sværere at bedømme",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.19.2, pkt. 1-6",
            "figmaIds": [
              "R5-18"
            ]
          },
          {
            "title": "Kantpæle og vejens forløb",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.19.3, pkt. 1-2; BEK 425/2023 § 48, N 41",
            "figmaIds": [
              "R5-19"
            ]
          }
        ]
      },
      {
        "title": "Lysvalg påvirker både dig og andre",
        "body": "Brug den belysning, forholdene kræver, og skift i tide, så andre ikke bliver blændet. Mere lys er ikke altid bedre. I tåge og nedbør kan lyset blive sendt tilbage og gøre kontraster sværere at se.\n\nNærlys, fjernlys og positionslys: Nærlys er normalt lys på belyste veje. På en mørk vej skal du bruge fjernlys, hvis nærlys ikke giver nok synsvidde til sikker kørsel ved den valgte fart. Men kun når andre ikke bliver blændet. Positionslys alene er ikke til kørsel. Ved standsning og parkering bruger du positionslys efter forholdene og reglerne.\n\nSkift til nærlys før mødet: Undervisningsplanens omtrentlige afstande er 200 til 300 meter før møde med bil eller motorcykel og 100 til 150 meter før møde med cykel eller knallert. Skift også til nærlys, hvis fjernlyset kan blænde en forankørende i spejlene eller en lokofører. Tilpas farten til nærlysets kortere rækkevidde før skiftet.\n\nTågelygter i tåge og kraftig nedbør: Tågeforlygter og tågebaglygter må efter gældende regel bruges i tåge og kraftig nedbør. Men lygterne må ikke blænde andre førere. Tågebaglygten er kraftig. Sluk den, når sigten bliver god, eller når den generer en tæt bagvedkørende. Brug ikke tågebaglygten som almindeligt ekstra lys i klart vejr. Uden for lygtetændingstiden må tågeforlygter bruges i stedet for nærlys, også i klart dagslys. Den undtagelse gælder forlygterne og giver ikke ret til at blænde andre.\n\nHvornår lygtetændingstiden gælder: Lygtetændingstiden går fra solnedgang til solopgang. Den gælder også om dagen, når mørke, tåge, dis, regn eller lignende gør lygter nødvendige for at se eller blive set. Kørelys alene opfylder ikke kravene i lygtetændingstiden. Tjek, at både for- og baglys er tændt.\n\nLys i dagsregn og lav sol: Ved tåge, dis, regn eller anden dårlig sigt om dagen bruger du nærlys som normalt lys, ikke kun positionslys. Tågeforlygter kan erstatte nærlys i tåge eller kraftig nedbør. Tænd også nærlys, når solen står lavt bag dig, så modkørende lettere kan se bilen.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "fstyr-vehicle-faq"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 6.2.5 og 7.19; Færdselsloven § 33; Plan B 7.19.4, pkt. 1-4; færdselsloven §§ 33 og 35; Plan B 7.19.4, pkt. 7-8 og 12; færdselsloven § 33, stk. 3-4; Færdselsloven § 33, stk. 5-6; Færdselsstyrelsen Spørgsmål og svar om krav til køretøjer, afsnit om tågefor- og tågebaglygter; Plan B 7.19.4, pkt. 3 og 6 (nærmere begrænsning af baglys er ikke gældende lov); færdselsloven § 33 a, stk. 1; Plan B 7.19.5, pkt. 1-2; færdselsloven § 2, nr. 12, og § 33; Plan B 7.19.4, pkt. 20-22; færdselsloven §§ 33 og 33 a",
        "figmaIds": [
          "R5-20",
          "R5-21",
          "R5-23",
          "R5-24",
          "R5-25"
        ],
        "coverageParts": [
          {
            "title": "Lysvalg påvirker både dig og andre",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 6.2.5 og 7.19; Færdselsloven § 33",
            "figmaIds": []
          },
          {
            "title": "Nærlys, fjernlys og positionslys",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.19.4, pkt. 1-4; færdselsloven §§ 33 og 35",
            "figmaIds": [
              "R5-20"
            ]
          },
          {
            "title": "Skift til nærlys før mødet",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.19.4, pkt. 7-8 og 12; færdselsloven § 33, stk. 3-4",
            "figmaIds": [
              "R5-21"
            ]
          },
          {
            "title": "Tågelygter i tåge og kraftig nedbør",
            "sourceIds": [
              "fl-2026",
              "fstyr-vehicle-faq",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsloven § 33, stk. 5-6; Færdselsstyrelsen Spørgsmål og svar om krav til køretøjer, afsnit om tågefor- og tågebaglygter; Plan B 7.19.4, pkt. 3 og 6 (nærmere begrænsning af baglys er ikke gældende lov); færdselsloven § 33 a, stk. 1",
            "figmaIds": [
              "R5-23"
            ]
          },
          {
            "title": "Hvornår lygtetændingstiden gælder",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.19.5, pkt. 1-2; færdselsloven § 2, nr. 12, og § 33",
            "figmaIds": [
              "R5-24"
            ]
          },
          {
            "title": "Lys i dagsregn og lav sol",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.19.4, pkt. 20-22; færdselsloven §§ 33 og 33 a",
            "figmaIds": [
              "R5-25"
            ]
          }
        ]
      },
      {
        "title": "Efter blænding har du brug for ny margin",
        "body": "Når en modkørendes lys forringer synet et øjeblik, skal blikket søge mod vejens højre begrænsning uden at låse sig fast i lyset. Sænk farten efter behov. Synet giver ikke straks de samme detaljer som før.\n\nNår lysene blænder: Ved møde på en smal, helt mørk vej siger undervisningsplanen højst 40 kilometer i timen som øvelsesmål. Hvis en modkørendes lys blænder så kraftigt, at du slet ikke kan se, skal du standse. Se frem langs vejens højre begrænsning i stedet for ind i lyset.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4, 6.2.5 og 7.19; Plan B 7.19.3, pkt. 6; 7.19.4, pkt. 9-10; færdselsloven § 41",
        "figmaIds": [
          "R5-22"
        ],
        "coverageParts": [
          {
            "title": "Efter blænding kræves ny sikkerhedsmargin",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4, 6.2.5 og 7.19",
            "figmaIds": []
          },
          {
            "title": "Når lysene blænder",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.19.3, pkt. 6; 7.19.4, pkt. 9-10; færdselsloven § 41",
            "figmaIds": [
              "R5-22"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "I tæt tåge kan du kun se få vejmarkeringer frem. Bilen foran kører dog videre med uændret fart.",
      "action": "Sænk farten jævnt, øg afstanden, brug det rigtige lys, og brug ikke den forankørendes tempo som målestok.",
      "why": "Den anden førers valg udvider ikke dit udsyn. Din fart skal give dig tid til at reagere på det, du selv kan se.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4, 6.2.5 og 7.19; Færdselsloven §§ 3 og 41"
    },
    "recall": {
      "prompt": "Hvorfor kan det være farligt bare at følge baglygterne foran i tåge?",
      "answer": "Fordi den forankørende kan køre for hurtigt, og lysene kan trække dit blik væk fra farer i dit eget synsfelt."
    },
    "practicalNote": "Kørsel i mørke trænes i den obligatoriske mørkelektion. Tåge, regn, blænding og anden nedsat sigt indgår som risikoforhold. Mikrolektionen dokumenterer ingen praktisk erfaring med disse forhold."
  },
  "kurver-bakker": {
    "sectionId": "kurver-bakker",
    "chapterId": "vej-vejr",
    "lead": "Kurver og bakker skjuler det næste stykke vej. Vælg farten ud fra det, du kan se, ikke ud fra det, du håber er frit.",
    "cards": [
      {
        "title": "Den skjulte del kan allerede være optaget",
        "body": "Bag en kurve eller bakketop kan der stå et køretøj, være kø eller ligge en forhindring. Kør ind med en fart og en placering, der giver dig handlemuligheder inden for den synlige, frie strækning.\n\nSteder med kort varsel: Kryds er de steder på vejen, hvor der sker flest uheld. Et enkelt skarpt sving på en ellers lettoverskuelig vej kan overraske. Bakketoppe, jernbaneoverkørsler uden bomme og vejindsnævringer kræver også tidlig observation og tilpasset fart.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4, 7.3 og 7.9; Færdselsloven § 3; Plan B 5.2.4, pkt. 1, 8-9, 13 og 17-19",
        "figmaIds": [
          "R5-13"
        ],
        "coverageParts": [
          {
            "title": "Den skjulte del kan allerede være optaget",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4, 7.3 og 7.9; Færdselsloven § 3",
            "figmaIds": []
          },
          {
            "title": "Steder med særligt kort varsel",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.4, pkt. 1, 8-9, 13 og 17-19",
            "figmaIds": [
              "R5-13"
            ]
          }
        ]
      },
      {
        "title": "Vælg farten før kurven",
        "body": "Tidlig farttilpasning giver ro til at se gennem kurven og styre stabilt. En sen, kraftig opbremsning kan flytte opmærksomheden fra vejforløbet og kræve mere vejgreb, netop mens bilen skal dreje.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.4 og 7.9"
      },
      {
        "title": "Overhaling kræver dokumenteret udsyn",
        "body": "Før en overhaling skal hele den nødvendige strækning kunne overskues. Ved bakketop eller uoverskuelig kurve kan en modkørende være skjult. En kort strækning, der ser fri ud, er derfor ikke et sikkert hul.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.9 og 7.11; Færdselsloven § 23"
      }
    ],
    "case": {
      "context": "En langsom traktor kører foran dig lige før en bakketop. Der er ingen synlig modkørende.",
      "action": "Bliv bag traktoren med afstand, og vent med at overhale, til den modgående strækning kan overskues.",
      "why": "At du ikke kan se en bil, betyder ikke, at banen er fri, når bakketoppen skjuler den del, overhalingen kræver.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 7.9 og 7.11; Færdselsloven § 23"
    },
    "recall": {
      "prompt": "Hvad er forskellen på en vejstrækning, der ser tom ud, og en, du kan overskue som fri?",
      "answer": "Den første kan skjule trafik. Den anden er synlig langt nok til, at manøvren kan afsluttes sikkert."
    },
    "practicalNote": "Valg af fart, placering og gear i kurver og bakker skal øves med kørelæreren."
  },
  "vejmiljoe": {
    "sectionId": "vejmiljoe",
    "chapterId": "vej-vejr",
    "lead": "Omgivelserne ved vejen viser, hvem der kan dukke op, og hvor stor en margin du skal have.",
    "cards": [
      {
        "title": "Miljøet ændrer forventningen",
        "body": "Skole, butikker, boliger, busstoppesteder eller parkerede biler peger på forskellige bevægelser. Brug omgivelserne til at lede efter relevante trafikanter og skjul, før nogen træder ud, kører ud eller bevæger sig ind i din bane.\n\nByens ulykkessteder: En meget stor del af færdselsulykkerne sker i byområder. Risikoen er særlig høj i butiksgader og på boligveje, især i kryds. For små børn som fodgængere sker de fleste ulykker på boligveje mellem krydsene. Søg derfor også efter børn på strækninger, hvor der ikke er et kryds.\n\nUden fortov eller cykelsti: Når der ikke er fortov, kan gående gå i kørebanens højre side. I mørke kan de være svære at se uden refleks. Undervisningsplanen siger, at risikoen for at påkøre cyklister er omtrent dobbelt så høj på veje uden cykelsti som på veje med cykelsti. Giv plads, og vælg en fart, der passer til dit udsyn.\n\nGenkend cykelsti og cykelfelt: En cykelsti vises normalt med skiltet D 21, medmindre vejens indretning tydeligt viser stien. Den kan også vises med det hvide cykelsymbol V 21 i en bane, der er afgrænset af en ubrudt kantlinje, Q 46. Et cykelfelt, S 21, i et kryds markeres med en bred punkteret linje eller blå farve og skal have cykelsymbolet V 21. Cyklister og førere af lille knallert bruger dem som hovedregel, medmindre skiltningen siger noget andet.\n\nCykeltrafik begge veje: Skiltet D 21 sammen med undertavlen UD 21,1 viser en dobbeltrettet cykelsti. Forvent cyklister fra begge retninger ved krydsning, indkørsel og højresving. UD 21,2 viser, at den dobbeltrettede trafik ophører.\n\nGående nær fodgængerfeltet: På strækninger lige før og efter et fodgængerfelt er risikoen for at påkøre krydsende gående større end på sammenlignelige strækninger uden felt. Nogle går over tæt ved feltet i stedet for i det. Søg derfor langs begge sider, før hele passagen.\n\nRundkørslens forskellige risici: Rundkørsler sænker ulykkesrisikoen for motorkøretøjer væsentligt i forhold til almindelige vigepligtskryds. Det giver ikke samme sikkerhedsgevinst for cyklister, som ofte rammes af biler på vej ind i eller ud af rundkørslen. Tjek cykeltrafikken ved begge passager.\n\nTæt og blandet trafik: Der sker flest uheld på veje med tæt trafik. Risikoen i forhold til trafikmængden stiger, når flere trafikantarter blandes. Ved skoler, stationer, busstoppesteder, legepladser, sportspladser og forlystelser kan uopmærksomme personer pludselig komme ud mod vejen.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.2 og 5.2.5; Plan B 5.2.2, pkt. 1-4; Plan B 5.2.3, pkt. 1-2 og 9; Plan B 5.2.3, pkt. 3 og 5-6; BEK 425/2023 D 21, S 21, V 21 og Q 46; færdselsloven § 49; Plan B 5.2.3, pkt. 7; BEK 425/2023 D 21 og UD 21,1-2; Plan B 5.2.3, pkt. 10-11 og 14; Plan B 5.2.4, pkt. 7; Plan B 5.2.5, pkt. 1-3",
        "figmaIds": [
          "R5-2",
          "R5-5",
          "R5-6",
          "R5-7",
          "R5-8",
          "R5-14",
          "R5-16"
        ],
        "coverageParts": [
          {
            "title": "Miljøet ændrer forventningen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.2 og 5.2.5",
            "figmaIds": []
          },
          {
            "title": "Byens ulykkessteder",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.2, pkt. 1-4",
            "figmaIds": [
              "R5-2"
            ]
          },
          {
            "title": "Uden fortov eller cykelsti",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 1-2 og 9",
            "figmaIds": [
              "R5-5"
            ]
          },
          {
            "title": "Genkend cykelsti og cykelfelt",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 3 og 5-6; BEK 425/2023 D 21, S 21, V 21 og Q 46; færdselsloven § 49",
            "figmaIds": [
              "R5-6"
            ]
          },
          {
            "title": "Cykeltrafik begge veje",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 7; BEK 425/2023 D 21 og UD 21,1-2",
            "figmaIds": [
              "R5-7"
            ]
          },
          {
            "title": "Gående nær fodgængerfeltet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 10-11 og 14",
            "figmaIds": [
              "R5-8"
            ]
          },
          {
            "title": "Rundkørslens forskellige risici",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.4, pkt. 7",
            "figmaIds": [
              "R5-14"
            ]
          },
          {
            "title": "Tæt og blandet trafik",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.5, pkt. 1-3",
            "figmaIds": [
              "R5-16"
            ]
          }
        ]
      },
      {
        "title": "Parkerede biler skaber flere risici",
        "body": "En parkeret bil kan skjule gående, begynde at køre eller åbne en dør. Skab sideafstand, se efter personer, lys og hjulretning, og tilpas farten, så du kan reagere på en begyndende bevægelse.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 4.2, 5.2.2 og 5.2.5"
      },
      {
        "title": "Vejens udformning er ikke hele reglen",
        "body": "Bred belægning kan føles som en invitation til høj fart, selv hvor sideveje og mennesker gør situationen kompleks. Lad risiko, udsyn og gældende regulering styre farten, ikke vejens visuelle rummelighed alene.\n\nVejens hjælp har grænser: En bred og velindrettet vej gør ikke den højeste tilladte hastighed rigtig i alle situationer. Vejtekniske sikkerhedsforanstaltninger kan virke dårligere i bestemte vejrforhold. De afhænger af andre trafikanters adfærd og kan svigte. Vælg fart efter den aktuelle risiko.\n\nStriber giver retning i mørke: Vognbanelinjer, spærrelinjer og kantlinjer hjælper med placering og manøvrer, især i dårligt lys og i mørke. Undervisningsplanen beskriver øget ulykkesrisiko på veje uden afstribning uden for bymæssig bebyggelse. Vær særlig omhyggelig ved møde, overhaling og sving.\n\nKør langsomt over bump: Et vejbump bør højst passeres med den gældende eller angivne fart. Forholdene kan kræve endnu mindre. For høj fart kan give ubehag, rygskader og skader på bilen. Store lastbiler og busser skal køre væsentligt langsommere over bump end personbiler, for at undgå store gener.\n\nVejtypen læses på afmærkningen: Kend skiltene motorvej E 42, motortrafikvej E 43, hovedvej B 16, område med fartdæmpning E 53, gågade E 49, cykelgade E 47 og opholds- og legeområde E 51. Tunnel varsles med A 44. Læs også eventuelle undertavler og lokal afmærkning, før du vælger fart og placering.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.2 og 5.2.5; Færdselsloven §§ 3 og 41; Plan B 5.1.2, pkt. 1-2; færdselsloven § 41; Plan B 5.2.3, pkt. 16-18; Plan B 5.2.3, pkt. 38-41; Plan B 5.2.6, pkt. 1-8; BEK 425/2023 A 44, B 16, E 42, E 43, E 47, E 49, E 51 og E 53",
        "figmaIds": [
          "R5-1",
          "R5-9",
          "R5-11",
          "R5-17"
        ],
        "coverageParts": [
          {
            "title": "Vejens udformning er ikke hele reglen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.2 og 5.2.5; Færdselsloven §§ 3 og 41",
            "figmaIds": []
          },
          {
            "title": "Vejens hjælp har grænser",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 5.1.2, pkt. 1-2; færdselsloven § 41",
            "figmaIds": [
              "R5-1"
            ]
          },
          {
            "title": "Striber giver retning i mørke",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 16-18",
            "figmaIds": [
              "R5-9"
            ]
          },
          {
            "title": "Passér bump langsomt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 5.2.3, pkt. 38-41",
            "figmaIds": [
              "R5-11"
            ]
          },
          {
            "title": "Vejtypen læses på afmærkningen",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 5.2.6, pkt. 1-8; BEK 425/2023 A 44, B 16, E 42, E 43, E 47, E 49, E 51 og E 53",
            "figmaIds": [
              "R5-17"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du kører på en bred bygade ved et busstoppested. En bus skjuler fortovet, og flere passagerer er steget af.",
      "action": "Sænk farten, skab afstand til bussen, og vær klar til at standse, hvis en person kommer frem foran den.",
      "why": "Den brede vej ændrer ikke, at bussen skjuler gående. De kan nå kørebanen med meget kort varsel.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 5.2.2 og 5.2.5; Færdselsloven §§ 3 og 27"
    },
    "recall": {
      "prompt": "Hvordan kan et busstoppested ændre din kørsel, selv når ingen person står i kørebanen?",
      "answer": "Det gør det mere sandsynligt, at gående dukker op skjult. Tilpas derfor søgning, fart og bremseberedskab, før en konflikt opstår."
    },
    "practicalNote": null
  },
  "tunnel-jernbane": {
    "sectionId": "tunnel-jernbane",
    "chapterId": "vej-vejr",
    "lead": "Tunneler og jernbaneoverkørsler kræver tidlig observation, en fri udvej og respekt for særlige signaler og lidt plads.",
    "cards": [
      {
        "title": "Tilpas lys og afstand ved tunnelmundingen",
        "body": "Overgangen fra dagslys til tunnel kan gøre dit syn midlertidigt dårligere. Sikr før indkørslen, at nærlyset og dermed baglyset er tændt. Øg opmærksomheden, og hold længere afstand, så en langsommere kø ikke først opdages inde i det mørkere rum.\n\nFør tunnelmundingen: Sænk farten, så øjnene får tid til at vænne sig til det ændrede lys. Tag solbriller af, og sørg for, at nærlys og baglys er tændt. Et rødt blinksignal, Z 72,1, før tunnelen kræver stop før stoplinjen. Er der ingen stoplinje, standser du i en betryggende afstand før signalet. Men er du allerede så tæt på, når signalet tænder, at standsning vil skabe fare, gælder kravet om standsning ikke.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.20.2, pkt. 2-3; 7.20.4, pkt. 1, 3 og 6; Plan B 7.20.2, pkt. 2-3; 7.20.3, pkt. 1 og 7; 7.20.4, pkt. 1-4; BEK 425/2023 Z 72,1; BEK 425/2023 § 69, Z 72,1",
        "figmaIds": [
          "R5-26"
        ],
        "coverageParts": [
          {
            "title": "Lys og afstand ændres ved tunnelmundingen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 7.20.2, pkt. 2-3; 7.20.4, pkt. 1, 3 og 6",
            "figmaIds": []
          },
          {
            "title": "Før tunnelmundingen",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.20.2, pkt. 2-3; 7.20.3, pkt. 1 og 7; 7.20.4, pkt. 1-4; BEK 425/2023 Z 72,1; BEK 425/2023 § 69, Z 72,1",
            "figmaIds": [
              "R5-26"
            ]
          }
        ]
      },
      {
        "title": "Tunnelen begrænser flugtveje",
        "body": "Standsning, vending og bakning i en tunnel kan skabe særlig fare. Plads, udsyn og adgang for hjælp er begrænset. Følg signaler og anvisninger, og hold den afstand, der giver mulighed for en sikker standsning.\n\nSignaler over tunnelbanerne: Y 17 viser status for hver vognbane. Et rødt kryds forbyder kørsel i banen. Skifter signalet til rødt, skal du snarest over i en åben bane. Er ingen bane åben, skal du standse. En gul blinkende skrå pil betyder, at du snarest skal skifte til den bane, pilen peger mod. En grøn pil viser, at banen er åben, hvis anden regulering ikke forbyder det. Rødt kryds over alle baner betyder derfor, at du ikke må køre videre.\n\nStandsning eller brand i tunnel: Hold længere afstand til bilen foran i tunnelen. Hvis trafikken stopper, tænd havariblinket, mens du bremser. Stands med god afstand, og sluk derefter motoren. Ved brand: stands motoren, forlad bilen, og søg mod nærmeste udgang eller redningsvej.\n\nNødudstyr og alarmer: Ved motorstop eller andet havari bør du så vidt muligt standse ved en nødtelefon. Brug nødtelefonen i stedet for mobilen, hvis du skal kontakte alarmcentralen. Åbnes et alarmskab, kan der i mange tunneler automatisk komme rødt kryds over højre vognbane. Følg det viste signal.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.20; Plan B 7.20.3, pkt. 8; BEK 425/2023 § 68, Y 17; Plan B 7.20.4, pkt. 6-8; Plan B 7.20.3, pkt. 9-11; 7.20.4, pkt. 9; BEK 425/2023 § 68, Y 17",
        "figmaIds": [
          "R5-27",
          "R5-28",
          "R5-29"
        ],
        "coverageParts": [
          {
            "title": "Tunnelen begrænser flugtveje",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 7.20",
            "figmaIds": []
          },
          {
            "title": "Signaler over tunnelbanerne",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.20.3, pkt. 8; BEK 425/2023 § 68, Y 17",
            "figmaIds": [
              "R5-27"
            ]
          },
          {
            "title": "Standsning eller brand i tunnel",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.20.4, pkt. 6-8",
            "figmaIds": [
              "R5-28"
            ]
          },
          {
            "title": "Nødudstyr og alarmer",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.20.3, pkt. 9-11; 7.20.4, pkt. 9; BEK 425/2023 § 68, Y 17",
            "figmaIds": [
              "R5-29"
            ]
          }
        ]
      },
      {
        "title": "Kør kun over sporet med fri udgang",
        "body": "Ved jernbaneoverkørsel skal du vise særlig forsigtighed og sikre, at du kan komme over uden unødigt ophold. Kør ikke ind, hvis køen foran kan efterlade bilen på sporet, selv om bommen er oppe.\n\nBomme er hjælp, ikke garanti: En overkørsel med bomme er sikrere end en med kun lys- og lydsignal, men teknikken kan svigte. En overkørsel uden bomme har særlig høj ulykkesrisiko. Undersøg sporet og den frie udgang, og følg signaler og bomme, uanset hvad du forventer.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Undervisningsplan kategori B v1.1, 7.3.3, pkt. 59; 7.3.4, pkt. 13-15; Færdselsloven § 5; Plan B 5.2.4, pkt. 17-18; færdselsloven § 5",
        "figmaIds": [
          "R5-15"
        ],
        "coverageParts": [
          {
            "title": "Kør kun over sporet med fri udgang",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Undervisningsplan kategori B v1.1, 7.3.3, pkt. 59; 7.3.4, pkt. 13-15; Færdselsloven § 5",
            "figmaIds": []
          },
          {
            "title": "Bomme er hjælp, ikke garanti",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 5.2.4, pkt. 17-18; færdselsloven § 5",
            "figmaIds": [
              "R5-15"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Bommen er oppe, men bilkøen efter overkørslen står så tæt, at der ikke er plads til din bil på den anden side.",
      "action": "Bliv før sporet. Kør først frem, når der er fri plads til at passere hele overkørslen uden ophold.",
      "why": "Et åbent signal fjerner ikke risikoen for at blive fanget på sporet. Den frie udgang skal være sikret først.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Undervisningsplan kategori B v1.1, 7.3.3, pkt. 59; 7.3.4, pkt. 13-15; Færdselsloven § 5"
    },
    "recall": {
      "prompt": "Hvorfor er en åben bom ikke alene nok til at begynde at køre over en jernbaneoverkørsel?",
      "answer": "Fordi der også skal være plads til at komme helt fri af sporet uden unødigt ophold."
    },
    "practicalNote": "Praktisk tunnelkørsel er kun obligatorisk, når en lektion på mindst 45 minutter kan rumme turen til, gennem og tilbage fra en angivet tunnel. Ellers undervises færdighederne i teorilokalet. Der dokumenteres heller ingen praktisk passage af en jernbaneoverkørsel."
  },
  "anvisninger": {
    "sectionId": "anvisninger",
    "chapterId": "grundregler",
    "lead": "Når anvisninger strider mod hinanden, skal du først afgøre, hvilken der står højest.",
    "cards": [
      {
        "title": "Rækkefølgen",
        "body": "En politibetjents anvisning går forud for signaler, tavler, vejafmærkning og almindelige regler. Et fungerende lyssignal går forud for modstridende vigepligtstavler. Rækkefølgen forhindrer i praksis, at to samtidige beskeder styrer den samme bevægelse på forskellige måder. Du skal følge færdselstavler, signaler og afmærkning på vejen eller cykelstien. Også andre personer med lovlig bemyndigelse til at regulere færdslen skal du adlyde.\n\nHvor reglerne gælder: Færdselsloven gælder på gader, veje, cykelstier, fortove, pladser, broer, tunneller, passager, stier og lignende steder, der bruges til almindelig færdsel. Det afgørende er brugen, også når arealet er privat. En bil skal som hovedregel bruge den del af vejen, der er bestemt for motorkøretøjer og store knallerter.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 6.1.2, pkt. 1-4; 7.11.3, pkt. 37-41; Færdselsloven § 4; Plan B 6.1.1, pkt. 1-2; Færdselsloven §§ 1-2 og § 14, stk. 1",
        "figmaIds": [
          "R6-3",
          "R6-4",
          "R6-1",
          "R6-2"
        ],
        "coverageParts": [
          {
            "title": "Rækkefølgen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.1.2, pkt. 1-4; 7.11.3, pkt. 37-41; Færdselsloven § 4",
            "figmaIds": [
              "R6-3",
              "R6-4"
            ]
          },
          {
            "title": "Hvor reglerne gælder",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.1.1, pkt. 1-2; Færdselsloven §§ 1-2 og § 14, stk. 1",
            "figmaIds": [
              "R6-1",
              "R6-2"
            ]
          }
        ]
      },
      {
        "title": "Når signalet svigter",
        "body": "Et slukket eller tydeligt defekt lyssignal giver ikke fri bane. Se efter tavler og hajtænder. Findes ingen vigepligtsafmærkning, gælder de almindelige regler, typisk højre vigepligt. Sænk farten, fordi andre kan være i tvivl.\n\nHvad almindeligt B giver ret til: Kategori B omfatter person- og varebiler med en tilladt totalvægt på højst 3.500 kilo og højst otte passagerpladser ud over føreren. B giver også ret til lille og stor knallert. I Danmark giver det desuden ret til trehjulet motorcykel og trehjulet bil samt traktor og motorredskab. En trehjulet motorcykel over 15 kilowatt kræver, at du er fyldt 21 år. En ATV er ikke sin egen kørekortkategori. B gælder kun, hvis dens godkendelse, registrering og vægt hører under B-retten. De særlige nationale rettigheder kan ikke uden videre bruges i udlandet.\n\nTrailer med almindeligt B: Med almindeligt B må bilen trække en trailer med tilladt totalvægt på højst 750 kilo. Er traileren tungere end 750 kilo, må bilens og trailerens tilladte totalvægte tilsammen højst være 3.500 kilo. Grænsen beregnes efter de tilladte totalvægte, ikke efter dagens læs. For B-kørekort udstedt før 1. maj 2009 og fornyelser af dem findes en særregel, der kun gælder ved kørsel i Danmark. Ved beregningen kan påhængets registrerede totalvægt erstattes af den eventuelt lavere fastsatte totalvægt i bilens registreringsgrundlag. Det er stadig en fastsat vægt, ikke bare dagens faktiske læs. Bilens godkendte trækvægt, koblingen og de øvrige vægtgrænser skal også overholdes. B med kode 96 og BE er udvidelser med egne krav.\n\nDen særlige grænse på 4.250 kilo: Kun i Danmark kan en fører, der har haft B i mindst to år, føre en bil til godstransport med alternativt brændstof og tilladt totalvægt over 3.500 kilo, men højst 4.250 kilo. Hele overvægten skal skyldes det tungere fremdriftssystem sammenlignet med en tilsvarende benzin- eller dieselbil. Nyttelasten må ikke være øget. Der må ikke kobles trailer til under denne særregel. Bilen følger lastbilreglerne, herunder lastbilens hastighedsregler og de relevante regler om takograf. En eventuel undtagelse fra takografkravet skal vurderes særskilt. Det er ikke en generel 4.250 kilo-ret for almindeligt B.\n\nAnsvarsforsikring og erstatning: Ejeren eller den faste bruger skal sørge for den lovpligtige ansvarsforsikring. Selskabet hæfter direkte over for den skadelidte. Ved personskade kan skadelidtes forsætlige medvirken føre til, at erstatningen nedsættes eller bortfalder. Grov uagtsomhed kan føre til nedsættelse og kun i særlige tilfælde til bortfald. Ved tingsskade kan også almindelig uagtsom medvirken få betydning. Regres er selskabets krav om at få udbetalte penge tilbage. En aftale om regres på grund af uagtsomhed har efter færdselsloven kun virkning, når adfærden kan betegnes som grov hensynsløshed. Det er ikke det samme som enhver grov uagtsomhed.",
        "sourceIds": [
          "plan-b-1-1",
          "kort-718",
          "alt-b-fstyr",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 41 og 46-47; Plan B 6.1.3, pkt. 1 og 4; BEK 718/2026 § 20, stk. 1 og § 37, nr. 1-4; § 44, stk. 2; Plan B 6.1.3, pkt. 2-3; BEK 718/2026 § 20, stk. 1, nr. 2-3 og stk. 2 og § 138; Plan B 6.1.3, pkt. 5; BEK 718/2026 § 37, nr. 5; Færdselsstyrelsens vejledning om varebilslignende køretøjer med alternative brændstoffer; Plan B 6.2.10, pkt. 1-4, med præcisering efter Færdselsloven § 101, stk. 2-3, §§ 105-106 og § 108, stk. 1-2",
        "figmaIds": [
          "R6-9",
          "R6-10",
          "R6-11",
          "R6-39"
        ],
        "coverageParts": [
          {
            "title": "Når signalet svigter",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 41 og 46-47",
            "figmaIds": []
          },
          {
            "title": "Hvad almindeligt B giver ret til",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718"
            ],
            "sourceLocator": "Plan B 6.1.3, pkt. 1 og 4; BEK 718/2026 § 20, stk. 1 og § 37, nr. 1-4; § 44, stk. 2",
            "figmaIds": [
              "R6-9"
            ]
          },
          {
            "title": "Trailer med almindeligt B",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718"
            ],
            "sourceLocator": "Plan B 6.1.3, pkt. 2-3; BEK 718/2026 § 20, stk. 1, nr. 2-3 og stk. 2 og § 138",
            "figmaIds": [
              "R6-10"
            ]
          },
          {
            "title": "Den særlige grænse på 4.250 kg",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718",
              "alt-b-fstyr"
            ],
            "sourceLocator": "Plan B 6.1.3, pkt. 5; BEK 718/2026 § 37, nr. 5; Færdselsstyrelsens vejledning om varebilslignende køretøjer med alternative brændstoffer",
            "figmaIds": [
              "R6-11"
            ]
          },
          {
            "title": "Ansvarsforsikring og erstatning",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.10, pkt. 1-4, med præcisering efter Færdselsloven § 101, stk. 2-3, §§ 105-106 og § 108, stk. 1-2",
            "figmaIds": [
              "R6-39"
            ]
          }
        ]
      },
      {
        "title": "Grønt er betinget",
        "body": "Grønt betyder kør, hvis vejen er fri. Du må ikke køre ind, hvis køen forhindrer dig i at komme ud, før tværtrafikken får grønt. Grønt fritager dig heller ikke for at holde tilbage for krydsende gående og cyklister, når du svinger.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 37 b; Færdselsloven § 26, stk. 6-7 og § 27",
        "figmaIds": [],
        "coverageParts": [
          {
            "title": "Grønt er betinget",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 37 b; Færdselsloven § 26, stk. 6-7 og § 27",
            "figmaIds": []
          }
        ]
      }
    ],
    "case": {
      "context": "Lyset i et kryds er mørkt. Du ser B 11 og hajtænderne foran din bane, mens en bil nærmer sig på den tværgående vej.",
      "action": "Sænk farten og hold tilbage efter den afmærkning, du kan se.",
      "why": "Det defekte signal ophæver ikke B 11. Tværtrafikken må ikke tvinges til at bremse.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.11.3, pkt. 41"
    },
    "recall": {
      "prompt": "Hvad gør du først, når et lyssignal er ude af drift?",
      "answer": "Find den gældende tavle eller vejafmærkning. Uden den følger du de almindelige vigepligtsregler."
    },
    "practicalNote": null
  },
  "hensyn": {
    "sectionId": "hensyn",
    "chapterId": "grundregler",
    "lead": "Reglerne sætter rammerne, men din agtpågivenhed afgør, om handlingen faktisk er sikker.",
    "cards": [
      {
        "title": "Fare og ulempe",
        "body": "Alle skal vise hensyn og være agtpågivende, så der ikke opstår fare, skade eller ulempe. Andre må heller ikke unødigt hindres eller forstyrres. En lovlig placering kan stadig være forkert, hvis den presser en sårbar trafikant.\n\nSærligt hensyn: Vis hensyn til dem, der bor eller færdes ved vejen. Vær særligt hensynsfuld over for børn, skolepatruljer, ældre og personer med et synligt handicap. Sænk farten, og giv tid og plads. De kan have svært ved at se dig, bedømme din fart eller reagere hurtigt.\n\nFare, ulempe og unødig ulempe: Fare er en nærliggende mulighed for et uheld. Ulempe kan være, at en anden må bremse, vente eller ændre placering, uden at der opstår fare. Unødig ulempe er en påvirkning, som kunne undgås. Ved nogle manøvrer skal du undgå enhver ulempe. Ved andre står der unødig ulempe. Ved igangsætning fra vejkanten skal det ske uden fare eller unødig ulempe. Ved vending og bakning kræves derimod, at det sker uden fare eller ulempe. Den forskel er ikke en automatisk tilladelse til at presse andre. Orientering, vigepligt og det konkrete sikkerhedskrav gælder stadig.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Færdselsloven § 3, stk. 1; Plan B 6.2.1, pkt. 1; Plan B 6.2.1, pkt. 2-3; Færdselsloven § 3, stk. 2-3; Plan B 6.2.2, pkt. 1-3; Færdselsloven § 3, § 18, stk. 1-2 og § 26",
        "figmaIds": [
          "R6-12",
          "R6-13",
          "R6-14"
        ],
        "coverageParts": [
          {
            "title": "Fare og ulempe",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Færdselsloven § 3, stk. 1; Plan B 6.2.1, pkt. 1",
            "figmaIds": [
              "R6-12"
            ]
          },
          {
            "title": "Særligt hensyn",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.1, pkt. 2-3; Færdselsloven § 3, stk. 2-3",
            "figmaIds": [
              "R6-13"
            ]
          },
          {
            "title": "Fare, ulempe og unødig ulempe",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.2, pkt. 1-3; Færdselsloven § 3, § 18, stk. 1-2 og § 26",
            "figmaIds": [
              "R6-14"
            ]
          }
        ]
      },
      {
        "title": "Vis hensyn selv om du har forkørselsret",
        "body": "At en anden har vigepligt, giver dig ikke ret til at tvinge dig igennem. Tegn på fejl, usikkerhed eller manglende opmærksomhed skal få dig til at øge afstanden og sænke farten. Målet er at undgå sammenstødet, ikke at bevise reglen.\n\nPersoner og seler: Brug som hovedregel sikkerhedssele, hvor der er sele. Der må som udgangspunkt ikke være flere passagerer på for- eller bagsædet, end der er selepladser dér. Loven har en særregel for ældre biler med lovlige sæder uden seler. Du skal sikre, at børn under 15 år bruger den foreskrevne sele eller det krævede børneudstyr. Voksne passagerer har selv ansvaret for deres sele. Selepligten har snævre undtagelser, blandt andet under bakning og kørsel på parkeringsområde, servicestation eller værkstedsområde.\n\nBørn under 135 centimeter: Hovedreglen er, at et barn under 135 centimeter skal bruge godkendt sikkerhedsudstyr, der passer til barnets højde og vægt. Et barn under tre år må som udgangspunkt kun medtages med det krævede børneudstyr. En bagudvendt barnestol må aldrig stå foran en aktiv frontairbag. Der findes snævre undtagelser. I taxi uden egnet børneudstyr skal et barn under tre år sidde på et andet sæde end forsædet. Et barn på mindst tre år skal dér bruge sele på et andet sæde end forsædet. Taxisærregelen er ikke en almindelig tilladelse til at køre privat uden barnestol. Du skal sørge for, at reglerne om børneudstyr overholdes.\n\nHvem du overlader bilen til: Overlad ikke føringen til en person, der ikke lovligt må føre netop den bil eller det vogntog. Tjek, at førerretten er gyldig, og at den har den nødvendige kategori og eventuelle påtegninger. En bilnøgle og et tidligere kørekort er ikke nok. Lovlig øvelseskørsel følger særskilte regler og er ikke almindeligt udlån.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "sele-324"
        ],
        "sourceLocator": "Plan B 6.2.1-6.2.2 og 7.11.2; Plan B 6.2.7, pkt. 1 og 4-5; Færdselsloven § 80, stk. 1-2 og 4; § 80 b, stk. 1-2 og 4; Plan B 6.2.7, pkt. 2-3 og 5; Færdselsloven § 80 a, stk. 1-3, 5-6; BEK 324/2006 § 4; Plan B 6.2.11, pkt. 1; Færdselsloven § 65, stk. 2; §§ 56 og 64",
        "figmaIds": [
          "R6-23",
          "R6-24",
          "R6-40"
        ],
        "coverageParts": [
          {
            "title": "Ret er ikke fripas",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 6.2.1-6.2.2 og 7.11.2",
            "figmaIds": []
          },
          {
            "title": "Personer og seler",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 1 og 4-5; Færdselsloven § 80, stk. 1-2 og 4; § 80 b, stk. 1-2 og 4",
            "figmaIds": [
              "R6-23"
            ]
          },
          {
            "title": "Børn under 135 cm",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "sele-324"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 2-3 og 5; Færdselsloven § 80 a, stk. 1-3, 5-6; BEK 324/2006 § 4",
            "figmaIds": [
              "R6-24"
            ]
          },
          {
            "title": "Hvem du overlader bilen til",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.11, pkt. 1; Færdselsloven § 65, stk. 2; §§ 56 og 64",
            "figmaIds": [
              "R6-40"
            ]
          }
        ]
      },
      {
        "title": "Sikkerhedsmargin",
        "body": "Planlæg med plads til, at andre kan reagere sent eller forkert. En sikkerhedsmargin består af tid, afstand og en mulig flugtvej. Jo dårligere udsyn eller vejgreb er, desto større margin bør du skabe, før manøvren.\n\nBilens størrelse og vægt: For en almindelig B-bil er grænserne normalt højst 2,55 meter i bredden, 12 meter i længden og 4 meter i højden, også med læs. Lasten tæller med i målene. Afmærkning giver ikke ret til at overskride dem. Den faktiske vægt af bil, personer og gods må ikke overstige bilens tilladte totalvægt på registreringsattesten. Overhold også akseltryk og bilens øvrige godkendelser.\n\nSikker placering af gods: Personer og gods må ikke hindre dit udsyn eller din mulighed for at styre og betjene bilen. Lasten må ikke skjule lygter, reflekser eller nummerplade. Den må ikke slæbe på vejen, støje unødigt eller kunne falde af og skade andre. Fastgør lasten, så den ikke forskyder sig eller falder af ved bremsning, sving og ujævnheder. Læg tungt gods lavt og fremme mod en egnet afskærmning, og respekter akseltryk og lastsikringspunkter.\n\nNår cykler eller last dækker bagenden: Dækker lasten bilens krævede baglygter eller reflekser, skal en korrekt monteret lygtebom vise de krævede lys og reflekser. Dækkes nummerpladen, skal en lovlig tredje nummerplade være synlig bagpå, normalt på lygtebommen. Nummerpladen skal kunne læses og have korrekt nummerpladelys i lygtetændingstiden. En hjemmelavet papplade erstatter ikke en godkendt nummerplade.\n\nAfmærkning af udstikkende gods: Gods, der rager mere end 1 meter foran eller bag bilens eller vogntogets yderste punkt, eller mere end 15 centimeter ud til siden, skal afmærkes ved den yderste del. Brug en hvid cylinder, mindst 30 centimeter høj og mindst 10 centimeter i diameter, med mindst to røde reflekterende bånd. Ved privat transport uden for lygtetændingstiden kan en lys klud eller anden tydelig afmærkning bruges. I lygtetændingstiden kræves cylinderen også ved privat transport. Bagudragende gods har rødt lys bagud, fremadragende gods hvidt lys fremad, og sideudragende gods begge dele. Sæt afmærkningen så lavt som muligt, dog mindst 35 centimeter over vejen, uden at skabe fare eller hindre udsynet. Rager godset mere end 2 meter frem, skal en ledsager om nødvendigt hjælpe og advare ved vanskelige passager. Alle almindelige dimensionsgrænser gælder stadig.\n\nTabt gods og ulovligt påhæng: Taber eller spilder du noget på vejen, der er til fare eller ulempe for færdslen, skal det straks fjernes. Kan det ikke lade sig gøre, skal du advare andre med afmærkning eller på anden egnet måde. Gør det uden selv at skabe ny fare. Hæng ikke en slæde, trækvogn eller lignende efter bilen. Træk aldrig personer på ski, skøjter, rulleskøjter eller lignende under kørslen.\n\nKun ét påhængskøretøj: En almindelig bil må kun have ét påhængskøretøj tilkoblet, og kun hvis bilen er godkendt til det. Både bil, kobling og trailer skal passe sammen. Kørekortets ret til en bestemt kombination erstatter ikke bilens tekniske godkendelse eller trækvægt.",
        "sourceIds": [
          "plan-b-1-1",
          "dimensioner-1447",
          "fl-2026",
          "gods-125"
        ],
        "sourceLocator": "Plan B 4.7.1-4.7.4 og 6.2.2; Plan B 6.2.7, pkt. 8; BEK 1447/2025 §§ 3, 6, 8, 12 og § 38, stk. 2 og 4 (højde: BEK 1331/2024 § 13 gælder til 31.12.2026); Plan B 6.2.7, pkt. 9-14; Færdselsloven § 82, stk. 1-3; Plan B 6.2.7, pkt. 14-15; Færdselsloven § 82, stk. 1 og 3; Plan B 6.2.7, pkt. 16, præciseret efter BEK 125/1977 §§ 1-6; Plan B 6.2.7, pkt. 18-19; Færdselsloven § 6, stk. 2 og § 87, stk. 2; Plan B 6.2.7, pkt. 20; Færdselsloven § 70",
        "figmaIds": [
          "R6-25",
          "R6-26",
          "R6-27",
          "R6-28",
          "R6-29",
          "R6-30"
        ],
        "coverageParts": [
          {
            "title": "Sikkerhedsmargin",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 4.7.1-4.7.4 og 6.2.2",
            "figmaIds": []
          },
          {
            "title": "Bilens størrelse og vægt",
            "sourceIds": [
              "plan-b-1-1",
              "dimensioner-1447"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 8; BEK 1447/2025 §§ 3, 6, 8, 12 og § 38, stk. 2 og 4 (højde: BEK 1331/2024 § 13 gælder til 31.12.2026)",
            "figmaIds": [
              "R6-25"
            ]
          },
          {
            "title": "Sikker placering af gods",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 9-14; Færdselsloven § 82, stk. 1-3",
            "figmaIds": [
              "R6-26"
            ]
          },
          {
            "title": "Når cykler eller last dækker bagenden",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 14-15; Færdselsloven § 82, stk. 1 og 3",
            "figmaIds": [
              "R6-27"
            ]
          },
          {
            "title": "Afmærkning af udstikkende gods",
            "sourceIds": [
              "plan-b-1-1",
              "gods-125"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 16, præciseret efter BEK 125/1977 §§ 1-6",
            "figmaIds": [
              "R6-28"
            ]
          },
          {
            "title": "Tabt gods og ulovligt påhæng",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 18-19; Færdselsloven § 6, stk. 2 og § 87, stk. 2",
            "figmaIds": [
              "R6-29"
            ]
          },
          {
            "title": "Kun ét påhængskøretøj",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.7, pkt. 20; Færdselsloven § 70",
            "figmaIds": [
              "R6-30"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du har forkørselsret, men en ældre cyklist fra sidevejen ser ikke mod dig og ruller frem.",
      "action": "Slip speederen, øg afstanden og vær klar til at standse.",
      "why": "Din ret ændrer ikke pligten til at forebygge fare, når fejlen er synlig. Den lave fart giver dig tid til at undgå sammenstødet.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Færdselsloven § 3; Plan B 6.2.2"
    },
    "recall": {
      "prompt": "Hvorfor kan en manøvre, der er lovlig, stadig være forkert?",
      "answer": "Fordi den konkrete udførelse kan skabe fare eller unødig ulempe. Grundreglen kræver, at du undgår det."
    },
    "practicalNote": null
  },
  "tegn": {
    "sectionId": "tegn",
    "chapterId": "grundregler",
    "lead": "Tegn viser, hvad du vil. De betyder ikke, at manøvren allerede kan gennemføres.",
    "cards": [
      {
        "title": "Tegn før handling",
        "body": "Blink i passende afstand, så andre kan forstå og bruge oplysningen. Et meget sent tegn giver ingen planlægningstid. Et for tidligt tegn kan forveksles med en anden vej. Tjek stadig spejle og blind vinkel, før du ændrer retning. Giv tegnet tydeligt, og stop tegngivningen, når manøvren er afsluttet.\n\nHvornår du skal blinke: Giv tegn, før du sætter i gang fra vejkanten, vender eller svinger. På motorvejen skal du altid blinke ved vognbaneskift, også ved ind- og udkørsel. På andre veje gives der tegn ved vognbaneskift eller anden væsentlig sideændring, når det er nødvendigt for at vejlede andre. Blinket skal komme, før bevægelsen begynder, og efter at du har orienteret dig.\n\nBlink i rundkørslen: Skal du ud ad første vej, blinker du til højre allerede før indkørslen. Ved en senere udkørsel begynder højreblinket som hovedregel, når du er ud for midten af den sidste sidevej før din udkørsel. Ved den sidste udkørsel kan et venstreblink før indkørslen gøre hensigten tydelig, hvis det hjælper andre. Det erstatter aldrig højreblinket før udkørslen. Orienter dig stadig efter cyklister og andre ved udkørslen.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 6.2.4, pkt. 6-7; Færdselsloven § 32, stk. 5; Plan B 6.2.4, pkt. 1-2; Færdselsloven § 32, stk. 2 og 5; Plan B 6.2.4, pkt. 3; Færdselsloven § 32, stk. 2 og 5",
        "figmaIds": [
          "R6-18",
          "R6-16",
          "R6-17"
        ],
        "coverageParts": [
          {
            "title": "Tegn før handling",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.4, pkt. 6-7; Færdselsloven § 32, stk. 5",
            "figmaIds": [
              "R6-18"
            ]
          },
          {
            "title": "Hvornår du skal blinke",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.4, pkt. 1-2; Færdselsloven § 32, stk. 2 og 5",
            "figmaIds": [
              "R6-16"
            ]
          },
          {
            "title": "Blink i rundkørslen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.4, pkt. 3; Færdselsloven § 32, stk. 2 og 5",
            "figmaIds": [
              "R6-17"
            ]
          }
        ]
      },
      {
        "title": "Blink giver ingen ret",
        "body": "Blinklyset fortæller om en hensigt, men det flytter ikke vigepligten. Ved vognbaneskift skal du stadig sikre, at manøvren kan ske uden fare eller unødig ulempe. Vent, hvis trafikken i den nye bane ikke giver plads.\n\nHavariblink ved pludselig fare: På motorvejen skal du bruge havariblink til at advare bagfrakommende ved uventet kø eller anden umiddelbar fare. På andre veje uden for tættere bebygget område må du bruge havariblink til samme advarsel. Havariblink giver hverken ret til en manøvre eller fritagelse fra reglerne om standsning, parkering og advarselstrekant.",
        "sourceIds": [
          "plan-b-1-1",
          "advarsel-723"
        ],
        "sourceLocator": "Plan B 6.2.4 og 7.4.5; Plan B 6.2.4, pkt. 5; BEK 723/2003 § 3",
        "figmaIds": [
          "R6-19"
        ],
        "coverageParts": [
          {
            "title": "Blink giver ingen ret",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 6.2.4 og 7.4.5",
            "figmaIds": []
          },
          {
            "title": "Havariblink ved pludselig fare",
            "sourceIds": [
              "plan-b-1-1",
              "advarsel-723"
            ],
            "sourceLocator": "Plan B 6.2.4, pkt. 5; BEK 723/2003 § 3",
            "figmaIds": [
              "R6-19"
            ]
          }
        ]
      },
      {
        "title": "Signal kun ved behov",
        "body": "Horn og blink med forlygterne er advarselssignaler. De er ikke et middel til at kræve plads eller vise irritation. Brug signalet kort, når det er nødvendigt for at afværge fare, og kombiner det med lavere fart og sikker placering. I lygtetændingstiden skal du advare med lys i stedet for horn, medmindre faren er overhængende. Brug ellers ikke hornet.\n\nKørelys og lygtetændingstid: I dagslys skal bilen vise nærlys, godkendt kørelys eller tågeforlygter. Tjek selv lysene. Kørelys tænder ikke nødvendigvis baglygterne. I lygtetændingstiden, fra solnedgang til solopgang, og når mørke, tåge, dis, regn eller lignende gør lys nødvendigt, bruges som hovedregel mindst nærlys og de øvrige påbudte lygter. Fjernlys bruges, når det er nødvendigt og kan ske uden at blænde. I tåge eller kraftig nedbør kan tågeforlygter efter særreglen erstatte de foreskrevne forlygter. Tågebaglys bruges kun, når det kan ske uden at blænde.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 6.2.3, pkt. 1-3; Færdselsloven § 32, stk. 1; Plan B 6.2.5, pkt. 1-2; Færdselsloven § 33, stk. 1-6 og § 33 a",
        "figmaIds": [
          "R6-15",
          "R6-20"
        ],
        "coverageParts": [
          {
            "title": "Signal kun ved behov",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.3, pkt. 1-3; Færdselsloven § 32, stk. 1",
            "figmaIds": [
              "R6-15"
            ]
          },
          {
            "title": "Kørelys og lygtetændingstid",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.5, pkt. 1-2; Færdselsloven § 33, stk. 1-6 og § 33 a",
            "figmaIds": [
              "R6-20"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du blinker for at skifte bane, men en bil ligger stadig tæt ved siden af dig.",
      "action": "Bliv i banen, afbryd tegnet om nødvendigt, og vent på et sikkert ophold.",
      "why": "Blinket viser din hensigt. Det pålægger ikke den anden bil at give plads.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.4.4-7.4.5"
    },
    "recall": {
      "prompt": "Hvilke to ting skal fortsat være opfyldt efter dit blink?",
      "answer": "Du skal have orienteret dig, og manøvren skal kunne ske uden fare eller unødig ulempe."
    },
    "practicalNote": null
  },
  "udrykning": {
    "sectionId": "udrykning",
    "chapterId": "grundregler",
    "lead": "Fri passage skabes med rolig koordinering, ikke ved at skabe en ny nødsituation.",
    "cards": [
      {
        "title": "Se hele situationen",
        "body": "Når et udrykningskøretøj nærmer sig med særligt lyd- eller lyssignal, skal du først finde det og se, hvad andre gør. Sæt farten ned, og skab tydeligt plads, uden at skabe en ny fare. Pludselig opbremsning eller et uvarslet sideskift kan blokere mere, end det hjælper. Hold vejen åben, og stands om nødvendigt, så udrykningen kan komme frem.\n\nGrupper, kolonner og udrykning: Hold vejen åben for en gruppe børn under opsyn, en militærkolonne, en kolonne af køretøjer fra redningsberedskabet, et ligtog eller et andet sluttet optog. Stands om nødvendigt, og undgå at køre gennem gruppen eller kolonnen. Til et udrykningskøretøj med særligt lys- eller lydsignal skal du også give fri passage på en sikker og forudsigelig måde.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Færdselsloven § 7, stk. 2; Plan B 6.2.6; Plan B 6.2.6, pkt. 1-2; Færdselsloven § 7, stk. 2 og 6",
        "figmaIds": [
          "R6-21"
        ],
        "coverageParts": [
          {
            "title": "Se hele situationen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Færdselsloven § 7, stk. 2; Plan B 6.2.6",
            "figmaIds": []
          },
          {
            "title": "Grupper, kolonner og udrykning",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.6, pkt. 1-2; Færdselsloven § 7, stk. 2 og 6",
            "figmaIds": [
              "R6-21"
            ]
          }
        ]
      },
      {
        "title": "Rødt er stadig rødt",
        "body": "Et udrykningskøretøj bag dig ændrer ikke dit røde signal til grønt. Flyt kun bilen, hvis det kan ske lovligt og sikkert. Ellers bliver du forudsigeligt holdende, så udrykningsføreren kan vælge en anden passage.\n\nUheldssted og opmærksomhedsblink: Kør ikke så tæt på et uheldssted eller redningsarbejde, at du hindrer hjælpen eller skaber risiko. Røde opmærksomhedsblink kan bruges af Færdselsstyrelsens kontrolkøretøjer. Grønne opmærksomhedsblink kan gøre opmærksom på livreddende førstehjælp. Blinkene er ikke blå udrykningssignaler. De giver ikke føreren af køretøjet en særlig ret til at bryde færdselsreglerne, og de pålægger ikke andre en særlig pligt til at give fri passage. Vis fortsat almindeligt hensyn, og giv plads, når det kan ske sikkert.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "groen-209"
        ],
        "sourceLocator": "Plan B 6.2.6 og 7.11.3, pkt. 37; Plan B 6.2.6, pkt. 3-5; Færdselsloven § 7, stk. 5; BEK 209/2026 §§ 2 og 4",
        "figmaIds": [
          "R6-22"
        ],
        "coverageParts": [
          {
            "title": "Rødt er stadig rødt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 6.2.6 og 7.11.3, pkt. 37",
            "figmaIds": []
          },
          {
            "title": "Uheldssted og opmærksomhedsblink",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "groen-209"
            ],
            "sourceLocator": "Plan B 6.2.6, pkt. 3-5; Færdselsloven § 7, stk. 5; BEK 209/2026 §§ 2 og 4",
            "figmaIds": [
              "R6-22"
            ]
          }
        ]
      },
      {
        "title": "Efter passagen",
        "body": "Når udrykningen er forbi, skal du tjekke spejle, blinde vinkler og anden trafik, før du vender tilbage til normal placering. Flere udrykningskøretøjer kan følge efter, og andre trafikanter kan have flyttet sig uventet.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 6.2.6 og 7.4.3-7.4.4",
        "figmaIds": [],
        "coverageParts": [
          {
            "title": "Efter passagen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 6.2.6 og 7.4.3-7.4.4",
            "figmaIds": []
          }
        ]
      }
    ],
    "case": {
      "context": "Du holder for rødt i højre bane. En ambulance nærmer sig bagfra med fri passage i venstre bane.",
      "action": "Bliv roligt holdende og undgå at køre over stoplinjen.",
      "why": "Ambulancen har allerede en sikker vej. En ulovlig fremkørsel skaber krydsende fare.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Plan B 6.2.6 og 7.11.3"
    },
    "recall": {
      "prompt": "Hvad er målet, når du giver fri passage?",
      "answer": "At skabe en tydelig, sikker vej for udrykningen uden at bringe andre eller dig selv i ny fare."
    },
    "practicalNote": "Placering ved udrykning skal øves og drøftes med kørelæreren i rigtige, lovlige trafiksituationer."
  },
  "uheld": {
    "sectionId": "uheld",
    "chapterId": "grundregler",
    "lead": "Ved uheld kommer folks sikkerhed før trafikken og skader på ting.",
    "cards": [
      {
        "title": "Stands og skab overblik",
        "body": "Hvis du er involveret i et færdselsuheld, skal du standse. Vurder først fare fra trafik, brand og ustabile køretøjer. Sikr stedet, så langt det kan ske uden at udsætte dig selv eller andre for mere risiko. Du skal standse med det samme, også selv om du mener, at du er uden skyld. Oplys på anmodning dit navn og din bopæl til en anden, der er involveret, eller hvis ejendom er beskadiget. Har du forvoldt mere end ubetydelig personskade, skal politiet snarest underrettes. Ved død eller alvorlig personskade må spor og forhold af betydning for undersøgelsen ikke ændres. Men et køretøj skal flyttes, hvis dets placering er til fare for færdslen.\n\nSkadet afmærkning og andres ting: Har du flyttet eller beskadiget en færdselstavle eller anden afmærkning, skal du om muligt sætte den i orden igen. Kan du ikke det, skal du snarest underrette politiet og om nødvendigt advare andre trafikanter. Har du beskadiget en andens ejendom, og der ikke er nogen til stede, der kan modtage dit navn og din bopæl, skal du snarest underrette ejeren eller politiet. Oplysningspligten gælder også ved skade på en parkeret bil.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 6.2.9, pkt. 11-12; Færdselsloven § 9, stk. 1-3; Plan B 6.2.9, pkt. 10 og 13; Færdselsloven § 8 og § 9, stk. 2, nr. 4 og 6",
        "figmaIds": [
          "R6-35",
          "R6-38"
        ],
        "coverageParts": [
          {
            "title": "Stands og skab overblik",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.9, pkt. 11-12; Færdselsloven § 9, stk. 1-3",
            "figmaIds": [
              "R6-35"
            ]
          },
          {
            "title": "Skadet afmærkning og andres ting",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.9, pkt. 10 og 13; Færdselsloven § 8 og § 9, stk. 2, nr. 4 og 6",
            "figmaIds": [
              "R6-38"
            ]
          }
        ]
      },
      {
        "title": "Hjælp og oplysninger",
        "body": "Hjælp personer, der kan være kommet til skade, og tilkald den nødvendige hjælp. De involverede skal kunne udveksle relevante identitets- og køretøjsoplysninger. Forlad ikke stedet, før dine pligter er håndteret forsvarligt. Ved alvorlig personskade eller akut fare ringer du 112. Fortæl præcist, hvor uheldet er, hvad der er sket, hvor mange der er kommet til skade, om nogen er i livsfare, og hvor du ringer fra. Nævn særlige farer som brand eller farligt gods, og følg alarmcentralens instruktioner. Afmærk og beskyt stedet, så andre ikke kører ind i uheldet.\n\nBrandfare og farligt gods: Stands om muligt motorerne på de forulykkede køretøjer, hvis det kan ske uden fare. Undgå rygning og åben ild, især ved spildt brændstof. Orange skilte kan betyde transport af farligt gods. Hold sikker afstand, gå ikke ind i røg, dampe eller spild, og oplys alarmcentralen om skiltene. Forsøg ikke at undersøge stoffet selv.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 6.2.9, pkt. 4-9; Færdselsloven § 9, stk. 2, nr. 1-2; Plan B 6.2.9, pkt. 2-3; Færdselsloven § 9, stk. 2, nr. 1-2",
        "figmaIds": [
          "R6-36",
          "R6-37"
        ],
        "coverageParts": [
          {
            "title": "Hjælp og oplysninger",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.9, pkt. 4-9; Færdselsloven § 9, stk. 2, nr. 1-2",
            "figmaIds": [
              "R6-36"
            ]
          },
          {
            "title": "Brandfare og farligt gods",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.9, pkt. 2-3; Færdselsloven § 9, stk. 2, nr. 1-2",
            "figmaIds": [
              "R6-37"
            ]
          }
        ]
      },
      {
        "title": "Havari er en ny risiko",
        "body": "Ved motorstop eller havari skal bilen så vidt muligt væk fra den kørende trafik. Advar andre, søg et sikkert opholdssted, og vurder, om professionel hjælp er nødvendig. Reparation tæt ved hurtig trafik kan være farligere end selve fejlen. Er et tvunget stop sket et sted, hvor standsning er forbudt, så flyt bilen snarest muligt. Tag samtidig hensyn til reglerne om at bevare spor efter alvorlige uheld. Er bilen til fare eller ulempe, og kan den ikke straks fjernes, skal du opstille en godkendt advarselstrekant i samme vejside. Trekanten skal stå med fronten mod den trafik, der nærmer sig, mindst 50 meter før bilen på almindelig vej og mindst 100 meter på motorvej. Havariblinket er et supplement og erstatter ikke trekanten.\n\nSikkert væk fra bilen: En refleksvest gør dig lettere at se, og den anbefales ved havari. Den er ikke et generelt lovkrav i en almindelig dansk personbil. Stig om muligt ud i den side, der vender væk fra trafikken, og få alle hen til et sikkert sted uden for kørebanen, helst bag et autoværn. Vælg kun en flugtvej, der faktisk er sikker. Stå ikke mellem bilen og den kørende trafik.\n\nAlmindelig privat slæbning: En havareret bil må kun slæbes med egnet og sikkert udstyr, og kun når bilens fabrikant tillader det. Ved almindelig slæbning med solidt tov eller stang skal styring og bremser virke. Afstanden må højst være 4 meter. En forbindelse over 2 meter skal afmærkes tydeligt. Er forbindelsen over 2 meter og en stiv stang, afmærkes den med gule og sorte striber. Brug havariblinket på den slæbte bil, medmindre den har den foreskrevne lygtebom. Afbryd blinket kortvarigt for påbudt tegngivning, og tænd det igen bagefter. Føreren i den slæbte bil skal have kørekort til bilen, og der må ikke være passagerer i den. Den slæbte bil må ikke veje mere end det dobbelte af den trækkende bils faktiske vægt. Farten er højst 30 kilometer i timen eller en lavere fabrikantgrænse. Bagpå skal der være et skilt med den tilladte slæbehastighed. Den slæbte bil skal have lovlige nummerplader eller lovlige prøveskilte og prøvemærker, og forsikringspligten skal være opfyldt. Almindelig privat slæbning er ikke tilladt på motorvej eller motortrafikvej. Lovlig bjærgning kan ske med et godkendt slæbningskøretøj eller med en bil med slæbningsredskab type 2, når de krævede hastigheds- og godkendelseskrav er opfyldt. Kortest mulig fjernelse fra kørebanen i en nødsituation følger en særregel. Brug professionel hjælp, hvis bilen eller stedet ikke opfylder betingelserne.\n\nMotorstop på jernbaneoverkørsel: Få straks alle væk fra bilen og sporene. Kan bilen ikke hurtigt fjernes fra overkørslen, skal du efter bedste evne advare lokoføreren om faren. Ved akut fare ringer du 112 og oplyser præcis, hvor overkørslen er, og hvad situationen er. Gå ikke ud på sporet foran et tog. Bliv heller ikke i bilen for at prøve at starte igen og igen.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "advarsel-723",
          "slaebning-485"
        ],
        "sourceLocator": "Plan B 6.2.8, pkt. 1-3; Færdselsloven § 31; BEK 723/2003 §§ 1-2; Plan B 6.2.8, pkt. 7; Plan B 6.2.8, pkt. 5-6; BEK 485/2016 §§ 5-7, § 10, stk. 2, § 12, § 15, §§ 16-19; Plan B 6.2.8, pkt. 4; Færdselsloven § 31, stk. 3",
        "figmaIds": [
          "R6-31",
          "R6-32",
          "R6-33",
          "R6-34"
        ],
        "coverageParts": [
          {
            "title": "Havari er en ny risiko",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "advarsel-723"
            ],
            "sourceLocator": "Plan B 6.2.8, pkt. 1-3; Færdselsloven § 31; BEK 723/2003 §§ 1-2",
            "figmaIds": [
              "R6-31"
            ]
          },
          {
            "title": "Sikkert væk fra bilen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 6.2.8, pkt. 7",
            "figmaIds": [
              "R6-32"
            ]
          },
          {
            "title": "Almindelig privat slæbning",
            "sourceIds": [
              "plan-b-1-1",
              "slaebning-485"
            ],
            "sourceLocator": "Plan B 6.2.8, pkt. 5-6; BEK 485/2016 §§ 5-7, § 10, stk. 2, § 12, § 15, §§ 16-19",
            "figmaIds": [
              "R6-33"
            ]
          },
          {
            "title": "Motorstop på jernbaneoverkørsel",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.8, pkt. 4; Færdselsloven § 31, stk. 3",
            "figmaIds": [
              "R6-34"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Efter et mindre sammenstød holder begge biler midt på en mørk landevej. Ingen virker skadet.",
      "action": "Stands, skab overblik, advar trafikken, og flyt kun bilerne, hvis det er sikkert, og pligterne kan opfyldes.",
      "why": "Et lille uheld må ikke udvikle sig til en påkørsel.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Plan B 6.2.8-6.2.9; Færdselsloven § 9"
    },
    "recall": {
      "prompt": "Hvilken rækkefølge styrer de første handlinger ved et uheld?",
      "answer": "Stands, vurder og begræns ny fare, hjælp tilskadekomne, tilkald hjælp og opfyld oplysningspligterne."
    },
    "practicalNote": null
  },
  "tavler-signaler": {
    "sectionId": "tavler-signaler",
    "chapterId": "grundregler",
    "lead": "Afmærkning fortæller både, hvad du skal gøre, og hvor tidligt du skal begynde at gøre det.",
    "cards": [
      {
        "title": "B 11 og B 13",
        "body": "B 11 og hajtænder betyder ubetinget vigepligt, men ikke automatisk fuldt stop. B 13, stoptavlen, kræver derimod fuld standsning ved stoplinjen. Bagefter består den ubetingede vigepligt, så udsyn og trafik skal vurderes på ny.\n\nIndkørsel, kørsel og ensretning: C 19, indkørsel forbudt, forbyder indkørsel fra den side, hvor tavlen står. Den gør ikke i sig selv vejen ensrettet. C 21, kørsel i begge retninger forbudt, forbyder kørsel med køretøjer fra begge sider. E 19, ensrettet færdsel, viser med pilen den tilladte kørselsretning. Se altid efter undertavler og lovlige undtagelser for bestemte trafikanter.\n\nC 22,1 og undertavler: C 22,1 forbyder kørsel med motorkøretøj, traktor, motorredskab og stor knallert. En undertavle, U 4, kan afgrænse hovedtavlen til den viste færdselsart. U 5 angiver en undtagelse for den viste færdselsart. U 6 betyder, at hovedtavlen gælder en tilstødende vej. Læs derfor hovedtavle og undertavle sammen. Et symbol betyder ikke altid, at netop den trafik er forbudt.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 19, 32 og 36; BEK 425/2023 § 16, B 11/B 13 og § 59, S 11/S 13; Plan B 6.1.2, pkt. 5-7; BEK 425/2023 § 19, C 19/C 21 og § 27, E 19; Plan B 6.1.2, pkt. 8-9; BEK 425/2023 § 9, U 4-U 6 og § 19, C 22,1",
        "figmaIds": [
          "R6-5",
          "R6-6"
        ],
        "coverageParts": [
          {
            "title": "B 11 og B 13",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 19, 32 og 36; BEK 425/2023 § 16, B 11/B 13 og § 59, S 11/S 13",
            "figmaIds": []
          },
          {
            "title": "Indkørsel, kørsel og ensretning",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 6.1.2, pkt. 5-7; BEK 425/2023 § 19, C 19/C 21 og § 27, E 19",
            "figmaIds": [
              "R6-5"
            ]
          },
          {
            "title": "C 22,1 og undertavler",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 6.1.2, pkt. 8-9; BEK 425/2023 § 9, U 4-U 6 og § 19, C 22,1",
            "figmaIds": [
              "R6-6"
            ]
          }
        ]
      },
      {
        "title": "Påbud og hastighed",
        "body": "En påbudstavle viser en handling eller retning, som du skal følge. En hastighedstavle angiver den højst tilladte fart, men giver aldrig krav på at køre så hurtigt. Udsyn, føre og trafik kan kræve væsentligt lavere hastighed.\n\nFarligt gods og miljøzone: C 23,3 forbyder kørsel med køretøjer, der medbringer farligt gods, som det er defineret i reglerne om vejtransport af farligt gods. En undertavle kan præcisere tidsperiode og kategorier af farligt gods. E 68,9 angiver en miljøzone. E 69,9 viser, at zonen slutter. Inde i zonen skal bilen opfylde de gældende miljøkrav eller have en gyldig undtagelse. Miljøzonen er ikke et forbud mod alle biler.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.2-7.3 og 7.11.3, pkt. 29; BEK 425/2023 § 19, C 55 og § 23, D 15; Plan B 6.1.2, pkt. 10-12; BEK 425/2023 § 19, C 23,3 og § 27, E 68,9/E 69,9",
        "figmaIds": [
          "R6-7"
        ],
        "coverageParts": [
          {
            "title": "Påbud og hastighed",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.2-7.3 og 7.11.3, pkt. 29; BEK 425/2023 § 19, C 55 og § 23, D 15",
            "figmaIds": []
          },
          {
            "title": "Farligt gods og miljøzone",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 6.1.2, pkt. 10-12; BEK 425/2023 § 19, C 23,3 og § 27, E 68,9/E 69,9",
            "figmaIds": [
              "R6-7"
            ]
          }
        ]
      },
      {
        "title": "Gul afmærkning",
        "body": "Midlertidig gul vejafmærkning bruges blandt andet ved vejarbejde, og den går foran modstridende hvid afmærkning. Følg den gule linjeføring tidligt, sænk farten, og forvent smallere baner, flyttede svingpunkter og arbejdere tæt på kørearealet.\n\nVariable og midlertidige tavler: Variable tavler kan være lavet med lyskilder eller prismer og kan derfor se anderledes ud end faste tavler. De skal stadig forstås og følges efter deres aktuelle visning. Midlertidige tavler består af den aktuelle hovedtavle, eventuelt med undertavle, sat på en gul baggrundsplade med sort kant. Skeln mellem denne bagplade og gul vejafmærkning. Det er den midlertidige gule vejafmærkning, der går foran modstridende hvid vejafmærkning.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 6.1.2, pkt. 1-2; BEK 425/2023 § 54, stk. 1; Plan B 6.1.2, pkt. 14-15; BEK 425/2023 §§ 5-6 og § 54, stk. 1",
        "figmaIds": [
          "R6-3",
          "R6-8"
        ],
        "coverageParts": [
          {
            "title": "Gul afmærkning",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 6.1.2, pkt. 1-2; BEK 425/2023 § 54, stk. 1",
            "figmaIds": [
              "R6-3"
            ]
          },
          {
            "title": "Variable og midlertidige tavler",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 6.1.2, pkt. 14-15; BEK 425/2023 §§ 5-6 og § 54, stk. 1",
            "figmaIds": [
              "R6-8"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Ved vejarbejde peger gule striber mod venstre, mens de gamle hvide striber fortsætter ligeud.",
      "action": "Følg den gule linjeføring med lavere fart, og tjek nabobanen.",
      "why": "Midlertidig gul afmærkning går foran den modstridende permanente hvide afmærkning. Den lavere fart giver dig tid til at opdage flyttede baner og arbejdere.",
      "sourceIds": [
        "plan-b-1-1",
        "afmaerkning"
      ],
      "sourceLocator": "Plan B 6.1.2; BEK 425 om midlertidig afmærkning"
    },
    "recall": {
      "prompt": "Hvad er forskellen på B 11 og B 13 før vigepligten?",
      "answer": "B 13 kræver fuld standsning ved stoplinjen. B 11 kræver kun standsning, når trafikken eller udsynet gør det nødvendigt."
    },
    "practicalNote": null
  },
  "ubetinget": {
    "sectionId": "ubetinget",
    "chapterId": "kryds",
    "lead": "Ubetinget vigepligt handler om den trafik, du kommer ind i eller krydser.",
    "cards": [
      {
        "title": "Hvem holdes der tilbage for?",
        "body": "Ved hajtænder eller B 11 skal du holde tilbage for al kørende trafik på den vej, du kører ind på eller over. Vælg et ophold, så de ikke tvinges til at bremse, undvige eller ændre placering. Hajtænderne hedder også S 11, vigelinjen. Et malet trekantsymbol, V 11, varsler ubetinget vigepligt ved B 11 i det næste kryds. Det er ikke et krav om at standse på selve trekanten.\n\nB 11 og varsel om stop: B 11 er trekanten med spidsen nedad, og den angiver ubetinget vigepligt. Står den sammen med UB 11,1, forvarsling for stop, varsles B 13, stoptavlen, længere fremme i den angivne afstand. Forbered fuld standsning ved den kommende stoplinje. Stands ikke automatisk ved forvarslet. Undertavlen kan også bruges ved jernbaneoverkørsel sammen med den relevante advarselstavle.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 19-20; Færdselsloven § 26, stk. 2 og 5; BEK 425/2023 § 59, S 11 og § 61, V 11; Plan B 7.11.3, pkt. 32-33; BEK 425/2023 § 16, B 11/UB 11,1",
        "figmaIds": [
          "R7-7",
          "R7-10"
        ],
        "coverageParts": [
          {
            "title": "Hvem holdes der tilbage for?",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 19-20; Færdselsloven § 26, stk. 2 og 5; BEK 425/2023 § 59, S 11 og § 61, V 11",
            "figmaIds": [
              "R7-7"
            ]
          },
          {
            "title": "B 11 og varsel om STOP",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 32-33; BEK 425/2023 § 16, B 11/UB 11,1",
            "figmaIds": [
              "R7-10"
            ]
          }
        ]
      },
      {
        "title": "Vigepligt uden tavle",
        "body": "Du har ubetinget vigepligt ved udkørsel fra et område uden for vejen, som en ejendom, en parkeringsplads, et grundstykke eller en tankstation. Også fra en sti, en markvej, en gågade eller lignende tydeligt underordnet vej. Og over et fortov, en cykelsti eller en rabat, der er hævet over kørebanen på den vej, du kører ind på. Udkørsel fra opholds- og legeområde eller cykelgade har også ubetinget vigepligt. Reglen kan gælde uden tavle eller hajtænder, når udformningen tydeligt viser det. Et belægningsskift alene beviser ikke vigepligten. Hold også tilbage for gående på fortovet.\n\nSidevejen i et T-kryds: Skal du svinge fra sidevejen i et T-kryds, venter du ved krydsets begyndelse, ved eventuelle hajtænder eller ved stoplinjen, indtil opholdet er stort nok til hele manøvren. Det er også et vigtigt sikkerhedshensyn ved højre vigepligt. Trafikanter på den gennemgående vej kan fejlagtigt tro, at du skal holde tilbage. Se efter deres reaktioner, og tving ikke din ret igennem. T-formen gør ikke i sig selv din vigepligt ubetinget.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 42-45; 7.11.4, pkt. 17; Færdselsloven § 26, stk. 3 og § 27, stk. 2; BEK 425/2023 § 27, E 48/E 50/E 52; Plan B 7.13.4, pkt. 16; 7.14.4, pkt. 20; Færdselsloven §§ 3 og 26",
        "figmaIds": [
          "R7-22",
          "R7-34"
        ],
        "coverageParts": [
          {
            "title": "Vigepligt uden tavle",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 42-45; 7.11.4, pkt. 17; Færdselsloven § 26, stk. 3 og § 27, stk. 2; BEK 425/2023 § 27, E 48/E 50/E 52",
            "figmaIds": [
              "R7-22"
            ]
          },
          {
            "title": "Sidevejen i et T-kryds",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.13.4, pkt. 16; 7.14.4, pkt. 20; Færdselsloven §§ 3 og 26",
            "figmaIds": [
              "R7-34"
            ]
          }
        ]
      },
      {
        "title": "Fremkørsel i trin",
        "body": "Fremkørsel i trin: Dårligt udsyn kan kræve, at du kører frem i flere trin. Vis tydeligt, at du vil holde tilbage. Stands om nødvendigt først ved hajtænderne og derefter igen nærmere skæringen, uden at spærre for den trafik, du skal vige for. Kør heller ikke ind i et kryds, hvor du har vigepligt, hvis kø eller manglende plads gør, at du vil blive holdende og genere tværtrafikken. Selv for grønt må du ikke køre ind, hvis du må indse, at du ikke kan nå ud, før tværtrafikken får grønt.\n\nTid til at læse krydset: Sænk farten i god tid, så du kan aflæse signaler, vognbaner og vigepligt og stadig nå at standse sikkert. For høj fart tager tiden fra orienteringen og kan gøre det umuligt at standse før krydset. En gradvis fartnedsættelse viser samtidig andre, at du vil overholde din vigepligt.\n\nSe også til den gode side: Er udsynet dårligt til den ene side, kan du komme til at bruge hele opmærksomheden dér og overse trafik fra den side med godt udsyn. Gentag derfor blikkene til begge sider, også den gode side, mens du skaffer udsyn i sikre trin. Et tidligt kig er ikke nok, hvis trafikken har ændret sig siden.\n\nVejvisere før dit valg: Pilvejviserne F 11 til 14 viser vej til mål som byer, havne, lufthavne, seværdigheder og serviceanlæg. F 11 har farverne hvid og rød og viser mål uden motorvej. F 12 har farverne grøn og hvid, når ruten går ad motorvej. F 13 har farverne hvid og blå til servicemål. F 14 er en midlertidig pilvejviser. F 16, frakørselsvejviseren, står ved banens begyndelse. F 18, tabelvejviseren, samler mål efter kørselsretning og viser afstand efter målet samt rutenummer og andre oplysninger foran det. Læs vejvisningen tidligt, så et sent rutevalg ikke fører til et farligt baneskift.\n\nOrientering og afstand: G 11, portalorienteringstavlen, viser normalt mål og retning over de enkelte vognbaner. G 14, diagramorienteringstavlen, tegner krydset. G 15, vognbaneorienteringstavlen, viser banernes retninger. G 18, tabelorienteringstavlen, samler mål efter retning før krydset. H 41, afstandstavlen, viser rutenummer og afstande til lokaliteter. E 18, blind vej, betyder, at der ikke er gennemkørsel for din bil. En tynd hvid streg kan vise, at vejen fortsætter som sti. Tavlen udelukker derfor ikke en videre forbindelse for gående eller cyklister.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.11.4, pkt. 7 og 10-14; Færdselsloven § 26, stk. 7; Plan B 7.11.2, pkt. 1 og 3; 7.11.3, pkt. 48 og 53; 7.11.4, pkt. 1; Færdselsloven § 26, stk. 1 og 5; § 41; Plan B 7.11.2, pkt. 2; 7.12.3, pkt. 10; 7.13.3, pkt. 14; 7.14.3, pkt. 12; Plan B 7.11.3, pkt. 7-9; BEK 425/2023 § 34, F 11-14/F 16/F 18; Plan B 7.11.3, pkt. 10-12; BEK 425/2023 §§ 36 og 38, G 11/G 14/G 15/G 18/H 41; § 27, E 18",
        "figmaIds": [
          "R7-25",
          "R7-1",
          "R7-2",
          "R7-3",
          "R7-4"
        ],
        "coverageParts": [
          {
            "title": "Fremkørsel i trin",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.11.4, pkt. 7 og 10-14; Færdselsloven § 26, stk. 7",
            "figmaIds": [
              "R7-25"
            ]
          },
          {
            "title": "Tid til at læse krydset",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.11.2, pkt. 1 og 3; 7.11.3, pkt. 48 og 53; 7.11.4, pkt. 1; Færdselsloven § 26, stk. 1 og 5; § 41",
            "figmaIds": [
              "R7-1"
            ]
          },
          {
            "title": "Se også til den gode side",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.11.2, pkt. 2; 7.12.3, pkt. 10; 7.13.3, pkt. 14; 7.14.3, pkt. 12",
            "figmaIds": [
              "R7-2"
            ]
          },
          {
            "title": "Vejvisere før dit valg",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 7-9; BEK 425/2023 § 34, F 11-14/F 16/F 18",
            "figmaIds": [
              "R7-3"
            ]
          },
          {
            "title": "Orientering og afstand",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 10-12; BEK 425/2023 §§ 36 og 38, G 11/G 14/G 15/G 18/H 41; § 27, E 18",
            "figmaIds": [
              "R7-4"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du kører fra en tankstation over et fortov. Ingen hajtænder eller tavle er synlige, og en cyklist kommer fra venstre.",
      "action": "Hold tilbage før du krydser fortov og cykelareal.",
      "why": "Udkørsel fra et område uden for vejen giver ubetinget vigepligt uden særskilt tavle.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.11.3, pkt. 42 og 44"
    },
    "recall": {
      "prompt": "Hvordan ved du, at et ophold er stort nok?",
      "answer": "Når du kan gennemføre uden at tvinge den trafik, du viger for, til at sænke farten eller ændre placering."
    },
    "practicalNote": "Fremkørsel og udsyn ved forskellige typer sideveje skal øves med kørelæreren på vejen."
  },
  "stop": {
    "sectionId": "stop",
    "chapterId": "kryds",
    "lead": "STOP er to beslutninger. Først standser du helt, og så vurderer du vigepligten sikkert.",
    "cards": [
      {
        "title": "Fuld standsning",
        "body": "B 13, stoptavlen, kræver, at bilen står helt stille ved stoplinjen. Findes ingen stoplinje, standser du før indkørslen i krydset. Et meget langsomt rul er ikke stop, selv når vejen ser tom ud. Ordet STOP på kørebanen, V 12, varsler stoppligt og ubetinget vigepligt ved B 13 i det næste kryds eller ved den næste jernbaneoverkørsel. Hjulene skal stå stille ved den gældende stoplinje, ikke nødvendigvis ved den malede tekst.\n\nLinjen viser stopstedet: S 13, stoplinjen, er en bred ubrudt linje på tværs af din retning. Den viser, hvor du skal standse ved STOP, rødt eller gult signal med stopbetydning, rødt blinksignal eller andet gældende stoptegn. Et gult signal har den særlige undtagelse ved farlig standsning. Hold bilen før linjen, og undgå så vidt muligt at stå i et fodgængerfelt, S 17. En cykelboks foran bilens stoplinje er ikke ekstra venteplads til bilen.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 21 og 36; BEK 425/2023 § 16, B 13; § 59, S 13; § 61, V 12; Plan B 7.11.3, pkt. 22-23; BEK 425/2023 § 59, S 13/S 17 og § 65, stk. 5; Færdselsloven § 27, stk. 8",
        "figmaIds": [
          "R7-8",
          "R7-9"
        ],
        "coverageParts": [
          {
            "title": "Fuld standsning",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 21 og 36; BEK 425/2023 § 16, B 13; § 59, S 13; § 61, V 12",
            "figmaIds": [
              "R7-8"
            ]
          },
          {
            "title": "Linjen viser stopstedet",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 22-23; BEK 425/2023 § 59, S 13/S 17 og § 65, stk. 5; Færdselsloven § 27, stk. 8",
            "figmaIds": [
              "R7-9"
            ]
          }
        ]
      },
      {
        "title": "Stop løser ikke vigepligten",
        "body": "Efter fuldt stop har du stadig ubetinget vigepligt over for kørende trafik fra begge sider. Orienter dig efter biler, cyklister og knallerter. Tjek særskilt gående, og overhold pligterne ved svingning og fodgængerfelt. Kør kun frem, når der er plads, uden at andre påvirkes.\n\nRødt og rødt med gult: Rødt lys betyder stop før stoplinjen. Mangler linjen, standser du i betryggende afstand før krydset eller den regulerede vejstrækning. Rødt og gult samtidig betyder stadig stop. Du gør dig klar, men kører først, når dit signal tillader det, og vejen er fri. Kombinationen varsler normalt grønt. Ved en jernbaneoverkørsel tæt på krydset kan signalet dog gå tilbage til rødt alene, når et tog nærmer sig.\n\nNår grønt bliver gult: Gult betyder stop og varsler rødt. Du skal dog ikke standse, hvis du i skiftet fra grønt til gult er så langt fremme, at standsningen vil medføre fare. Fortsæt da roligt, og kør over krydset. Det er ikke en tilladelse til at sætte farten op for at nå et gult signal, som du godt kunne standse sikkert for.\n\nPile gælder den viste retning: X 12, pilsignalet, med rød, gul eller grøn pil gælder for den trafik, der skal i pilens retning. Som bilist følger du derfor det signal, der regulerer netop din retning. Rød pil betyder stop. Gul har samme stopregel og fareundtagelse som almindeligt gult. Grøn pil tillader kørsel i den viste retning, når det kan ske sikkert. Tjek fortsat krydset og trafikanter, der kan være kommet sent frem.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "BEK 425/2023 § 16, B 13; Færdselsloven §§ 3, 26 og 27; Plan B 7.11.3, pkt. 19 og 36; 7.11.4, pkt. 13-14; Plan B 7.11.3, pkt. 37 a; BEK 425/2023 § 65, stk. 2-3 og § 66, X 11; Plan B 7.11.3, pkt. 37 c; 7.11.4, pkt. 22; BEK 425/2023 § 65, stk. 5; Plan B 7.11.3, pkt. 39; 7.14.3, pkt. 18-20; BEK 425/2023 §§ 65-66, X 12",
        "figmaIds": [
          "R7-16",
          "R7-18",
          "R7-20"
        ],
        "coverageParts": [
          {
            "title": "Stop løser ikke vigepligten",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "BEK 425/2023 § 16, B 13; Færdselsloven §§ 3, 26 og 27; Plan B 7.11.3, pkt. 19 og 36; 7.11.4, pkt. 13-14",
            "figmaIds": []
          },
          {
            "title": "Rødt og rødt med gult",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 37 a; BEK 425/2023 § 65, stk. 2-3 og § 66, X 11",
            "figmaIds": [
              "R7-16"
            ]
          },
          {
            "title": "Når grønt bliver gult",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 37 c; 7.11.4, pkt. 22; BEK 425/2023 § 65, stk. 5",
            "figmaIds": [
              "R7-18"
            ]
          },
          {
            "title": "Pile gælder den viste retning",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 39; 7.14.3, pkt. 18-20; BEK 425/2023 §§ 65-66, X 12",
            "figmaIds": [
              "R7-20"
            ]
          }
        ]
      },
      {
        "title": "Et ekstra stop kan være nødvendigt",
        "body": "Hvis stoplinjen ligger før et sted med frit udsyn, standser du først ved linjen og kører derefter langsomt frem. Stands igen, hvis det er nødvendigt for at orientere dig. Undgå at placere bilen i tværtrafikkens bane.\n\nRolig standsning med manuelt gear: Skal du standse, slipper du speederen i god tid og sænker farten gradvist. Kør ikke hurtigt videre for så at bremse hårdt til sidst. I en bil med manuelt gear kobler du først ud umiddelbart før standsningen, så motoren ikke går i stå. Tilpas gear og bremsning til farten og forholdene. Rådet om koblingen gælder ikke en bil uden koblingspedal.\n\nSignalregulering forude: A 19, lyssignal, advarer om signalregulering længere fremme. Den er en advarselstavle, ikke et stop- eller grøntsignal i sig selv. Tilpas fart og afstand, så du kan nå at læse og reagere på de aktuelle signaler ved krydset.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.11.4, manøvrefærdigheder ved stoplinje; Plan B 7.11.3, pkt. 53; 7.11.4, pkt. 9; Plan B 7.11.3, pkt. 25; BEK 425/2023 § 13, A 19",
        "figmaIds": [
          "R7-26",
          "R7-14"
        ],
        "coverageParts": [
          {
            "title": "Et ekstra stop kan kræves",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.11.4, manøvrefærdigheder ved stoplinje",
            "figmaIds": []
          },
          {
            "title": "Rolig standsning med manuelt gear",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 53; 7.11.4, pkt. 9",
            "figmaIds": [
              "R7-26"
            ]
          },
          {
            "title": "Signalregulering forude",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 25; BEK 425/2023 § 13, A 19",
            "figmaIds": [
              "R7-14"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du stopper korrekt ved linjen, men en hæk skjuler trafikken fra højre. En meter fremme kan du se uden at spærre.",
      "action": "Kør langsomt frem, og stands igen, før du kommer ind i tværtrafikkens bane.",
      "why": "Stopkravet er opfyldt, men vigepligten kræver fortsat sikkert udsyn.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.11.4"
    },
    "recall": {
      "prompt": "Hvorfor kan ét stop ved B 13 være utilstrækkeligt?",
      "answer": "Fordi stoplinjen opfylder stopkravet, men udsynet kan kræve en ny standsning, så du overholder den fortsatte vigepligt."
    },
    "practicalNote": "Præcis standsning og trinvis fremkørsel skal øves med kørelæreren i kryds med forskelligt udsyn."
  },
  "hoejre": {
    "sectionId": "hoejre",
    "chapterId": "kryds",
    "lead": "Højre vigepligt gælder, når ingen anden regel fordeler vigepligten i krydset.",
    "cards": [
      {
        "title": "Udgangspunktet",
        "body": "Hvor ingen af parterne har ubetinget vigepligt, skal du som hovedregel holde tilbage for kørende trafik fra højre. Kig efter tavler, hajtænder, belægningsskift og overkørsler først. De kan vise, at en anden regel gælder.\n\nFarligt kryds og uheldskryds: A 11, farligt vejkryds, viser, at den krydsende trafik har ubetinget vigepligt. Den kan have dårligt udsyn, så du skal stadig være særligt opmærksom på, om andre holder tilbage. Tavlen kan vise tilslutning fra kun én side. UA 99, uheldskryds, fortæller, at krydset er særligt belastet af uheld. Din fortrinsret erstatter ikke din egen orientering og beredskab til at bremse.\n\nHovedvej og ophør: B 16, hovedvej, angiver, at den krydsende færdsel har ubetinget vigepligt, medmindre afmærkning på hovedvejen viser noget andet. B 17, hovedvej ophører, viser, at hovedvejsreglen slutter. Du skal så læse den regulering, der gælder i det næste kryds. Hverken B 16 eller vejens størrelse giver ret til at presse andre eller ignorere signaler og politi.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 42-46; Færdselsloven § 26, stk. 3-4; Plan B 7.11.3, pkt. 24; BEK 425/2023 § 13, A 11/UA 99; Færdselsloven §§ 3 og 26; Plan B 7.11.3, pkt. 26-27; BEK 425/2023 § 16, B 16/B 17; Færdselsloven §§ 3-4 og 26",
        "figmaIds": [
          "R7-23",
          "R7-12",
          "R7-13"
        ],
        "coverageParts": [
          {
            "title": "Udgangspunktet",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 42-46; Færdselsloven § 26, stk. 3-4",
            "figmaIds": [
              "R7-23"
            ]
          },
          {
            "title": "Farligt kryds og uheldskryds",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 24; BEK 425/2023 § 13, A 11/UA 99; Færdselsloven §§ 3 og 26",
            "figmaIds": [
              "R7-12"
            ]
          },
          {
            "title": "Hovedvej og ophør",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 26-27; BEK 425/2023 § 16, B 16/B 17; Færdselsloven §§ 3-4 og 26",
            "figmaIds": [
              "R7-13"
            ]
          }
        ]
      },
      {
        "title": "Sne skjuler ikke reglen",
        "body": "Når sne skjuler vejafmærkningen, bruges højre vigepligt, hvis ingen anden regulering kan genkendes. Sænk farten ekstra, fordi andre kan tolke krydset anderledes. Samtidig kan bremselængden være større.\n\nModparter, når du kører ligeud: Ved ligeudkørsel er en typisk modpart en modkørende, der svinger til venstre uden at holde tilbage. Der kommer også bilister og tohjulede fra siderne, især fra højre, men også fra venstre. Gående kan krydse kørebanen både før og efter krydset. Fordel derfor blikkene mellem sideveje, modkørende og krydsets udgang.\n\nSmå trafikanter kan komme hurtigt: Motorcykler, knallerter, elløbehjul, elcykler og racercykler kan komme hurtigere frem, end du bedømmer på afstand. En lille trafikant kan forsvinde bag en stor bil eller fylde så lidt i synsfeltet, at du overser den. Vurder både afstand og fart, og vent med at køre, hvis udsynet eller opholdet er usikkert.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.11.3, pkt. 47; Færdselsloven §§ 3 og 26, stk. 4; Plan B 7.12.1, pkt. 1-4; 7.12.2, pkt. 3-5; Plan B 7.12.3, pkt. 4-5; 7.14.3, pkt. 5-6",
        "figmaIds": [
          "R7-23",
          "R7-27",
          "R7-29"
        ],
        "coverageParts": [
          {
            "title": "Sne skjuler ikke reglen",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 47; Færdselsloven §§ 3 og 26, stk. 4",
            "figmaIds": [
              "R7-23"
            ]
          },
          {
            "title": "Modparter, når du kører ligeud",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.12.1, pkt. 1-4; 7.12.2, pkt. 3-5",
            "figmaIds": [
              "R7-27"
            ]
          },
          {
            "title": "Små trafikanter kan komme hurtigt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.12.3, pkt. 4-5; 7.14.3, pkt. 5-6",
            "figmaIds": [
              "R7-29"
            ]
          }
        ]
      },
      {
        "title": "Ikke ved baneskift",
        "body": "Ikke ved baneskift: Højre vigepligt erstatter ikke reglerne om vognbaneskift eller sammenfletning. En bil i højre bane får ikke automatisk forrang, når baner føres sammen. Afmærkningen og manøvrens art afgør, hvem der skal tilpasse sig.\n\nLinjer før et kryds: Q 41, vognbanelinjen, og bred Q 47, punkteret kantlinje, kan krydses ved et lovligt baneskift, når det kan ske uden fare eller unødig ulempe. De giver ikke adgang til en ellers forbudt bane. Q 44, spærrelinjen, og bred Q 46, ubrudt kantlinje, må som hovedregel ikke krydses for et almindeligt sent valg af svingbane. Vælg derfor den rigtige bane, før den punkterede linje bliver ubrudt. Følg banens lovlige retning, hvis du kommer for sent.\n\nSnævre undtagelser ved ubrudte linjer: Q 44 kan undtagelsesvis krydses, når særlige forhold som vejarbejde eller et standset eller parkeret køretøj gør det nødvendigt, og kun med særlig agtpågivenhed. Q 46 mod en midterhelle eller et midterareal har en nødvendighedsundtagelse med særlig agtpågivenhed og lav fart. Andre Q 46-kantlinjer har særregler ved standsning, parkering og ind- og udkørsel. Et langsomt køretøj kan desuden krydse kortvarigt, når det er nødvendigt for at lette en overhaling, og kun mens overhalingen varer. Passage højre om en venstresvingende er kun en undtagelse, hvis arealet til højre ikke er en særlig bane. En lovlig bruger af en busbane kan krydse dens kantlinje, når det er nødvendigt for at passere et standset køretøj. Ved dobbelte linjer følger du den nærmeste linje. Kører du i en bane for modsat rettet trafik, kan du dog altid køre tilbage til højre vejside. Ingen af disse undtagelser giver en almindelig bilist ret til at klippe over linjen for at nå sin svingbane.\n\nPilene i vognbanen: R 11, vognbanepilene, viser, hvilken eller hvilke retninger du skal bruge banen til, når du kører ind i krydset. En pil tæt på symbolet U i BUS gælder kun for bus. R 13, dobbelte vognbanepile, gælder to kryds efter hinanden. R 14, vognbanepil med svingningsforbud, gælder krydset efter en sidevej, som du ikke må svinge ned ad. Pilen er derfor ikke en tilladelse til at dreje ved den første sidevej.\n\nRetningstavler og svingforbud: D 11, påbudt kørselsretning, kræver, at du følger den eller de viste retninger. C 11,1 forbyder højresving. C 11,2 forbyder venstresving og også vending. Svingforbuddet gælder det aktuelle kryds eller den aktuelle indkørsel, medmindre en undertavle angiver andet. E 11, ophængt pilafmærkning, viser retningen for banen under tavlen. E 15, vognbaner ved kryds, viser de enkelte baners retninger. Læs tavler og pile, før du vælger bane.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.4.5 og 7.11.3, pkt. 46; Færdselsloven § 18 og § 26, stk. 4; Plan B 7.11.3, pkt. 13-15; BEK 425/2023 § 55, Q 41/Q 44/Q 46/Q 47; Færdselsloven § 18, stk. 2; BEK 425/2023 § 55, Q 44 og Q 46; Færdselsloven § 22, stk. 2; Plan B 7.11.3, pkt. 16-18; BEK 425/2023 § 57, R 11/R 13/R 14; Plan B 7.11.3, pkt. 28-31; BEK 425/2023 § 19, C 11,1/C 11,2; § 23, D 11; § 27, E 11/E 15",
        "figmaIds": [
          "R7-23",
          "R7-5",
          "R7-6",
          "R7-15"
        ],
        "coverageParts": [
          {
            "title": "Ikke ved baneskift",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.4.5 og 7.11.3, pkt. 46; Færdselsloven § 18 og § 26, stk. 4",
            "figmaIds": [
              "R7-23"
            ]
          },
          {
            "title": "Linjer før et kryds",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 13-15; BEK 425/2023 § 55, Q 41/Q 44/Q 46/Q 47; Færdselsloven § 18, stk. 2",
            "figmaIds": [
              "R7-5"
            ]
          },
          {
            "title": "Snævre undtagelser ved ubrudte linjer",
            "sourceIds": [
              "afmaerkning",
              "fl-2026"
            ],
            "sourceLocator": "BEK 425/2023 § 55, Q 44 og Q 46; Færdselsloven § 22, stk. 2",
            "figmaIds": [
              "R7-5"
            ]
          },
          {
            "title": "Pilene i vognbanen",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 16-18; BEK 425/2023 § 57, R 11/R 13/R 14",
            "figmaIds": [
              "R7-6"
            ]
          },
          {
            "title": "Retningstavler og svingforbud",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 28-31; BEK 425/2023 § 19, C 11,1/C 11,2; § 23, D 11; § 27, E 11/E 15",
            "figmaIds": [
              "R7-15"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "To små veje krydser uden tavler eller hajtænder. En bil nærmer sig fra din højre side med samme fart.",
      "action": "Sænk farten, og hold tilbage, så den kan passere uden at ændre kurs eller fart.",
      "why": "Uden anden regulering gælder højre vigepligt.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.11.3, pkt. 46"
    },
    "recall": {
      "prompt": "Hvilket spørgsmål skal du stille, før du bruger højre vigepligt?",
      "answer": "Om tavler, afmærkning eller vejens udformning allerede giver en af parterne ubetinget vigepligt."
    },
    "practicalNote": "Kryds uden tydelig regulering skal øves med kørelærer, fordi vejens udformning skal aflæses i bevægelse."
  },
  "sving-cykel": {
    "sectionId": "sving-cykel",
    "chapterId": "kryds",
    "lead": "Ved sving krydser din bil ofte den linje, som cyklister og knallerter fortsætter i.",
    "cards": [
      {
        "title": "Orientering i flere tempi",
        "body": "Se tidligt i spejle og blind vinkel, før du placerer bilen, og gentag tjekket lige før svinget. En cyklist kan nå fra bag bilen og over til siden på få sekunder. Ét skulderblik langt fra krydset er derfor ikke nok.\n\nHøjresvingets modparter: Ved højresving bliver især cyklister og knallertkørere ramt, når de kommer bagfra på bilens højre side. En bil bagfra kan også påkøre den svingende bil. Der kan desuden være biler og tohjulede fra venstre eller højre, og gående på den vej, du svinger ind på. Se derfor ikke kun efter ét køretøj i ét spejl.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 7.13.3, pkt. 11-14 og 19-21; Plan B 7.13.1, pkt. 1-5; 7.13.3, pkt. 5 og 19-21",
        "figmaIds": [
          "R7-31"
        ],
        "coverageParts": [
          {
            "title": "Orientering i flere tempi",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.13.3, pkt. 11-14 og 19-21",
            "figmaIds": []
          },
          {
            "title": "Højresvingets modparter",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.13.1, pkt. 1-5; 7.13.3, pkt. 5 og 19-21",
            "figmaIds": [
              "R7-31"
            ]
          }
        ]
      },
      {
        "title": "Placering ved højresving med cyklister",
        "body": "Placer bilen tydeligt til højre, før du svinger, når forholdene tillader det, så der ikke skabes en farlig smal åbning. Er en cyklist allerede ved siden af, bliver du bagved og lader cyklisten fortsætte først. Kan du ikke overhale en cyklist eller knallertkører forsvarligt og i god tid før placeringen, kører du ind bagved. Brug blinklys i passende afstand, og tjek spejle og blind vinkel ved hoveddrejning, før du flytter dig. Klem aldrig en trafikant, der allerede er ved siden af bilen, ind mod kanten.\n\nPlacering efter din retning: Uden andre anvisninger, og med flere baner i samme retning, vælger du banen længst til højre før højresving. Før venstresving vælger du banen længst til venstre. Til ligeud vælger du den bedst egnede bane ud fra trafikken og din videre rute. Før højresving placerer du dig så langt til højre, som du kan uden at bringe andre i fare. Før venstresving placerer du dig ved midten af en tovejs kørebane. På en ensrettet vej placerer du dig ved venstre kant. Pile og andre anvisninger kan bestemme en anden lovlig placering.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.13.3, pkt. 12-13 og 19; 7.13.4, pkt. 1-4; Færdselsloven § 16, stk. 2-3 og § 32, stk. 2 og 5; Plan B 7.11.4, pkt. 3-6; Færdselsloven § 16, stk. 1-4",
        "figmaIds": [
          "R7-32",
          "R7-24"
        ],
        "coverageParts": [
          {
            "title": "Placering uden fælde",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.13.3, pkt. 12-13 og 19; 7.13.4, pkt. 1-4; Færdselsloven § 16, stk. 2-3 og § 32, stk. 2 og 5",
            "figmaIds": [
              "R7-32"
            ]
          },
          {
            "title": "Placering efter din retning",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.11.4, pkt. 3-6; Færdselsloven § 16, stk. 1-4",
            "figmaIds": [
              "R7-24"
            ]
          }
        ]
      },
      {
        "title": "Dobbeltrettet cykelsti",
        "body": "En dobbeltrettet cykelsti kan sende cyklister mod din forventede retning. Se efter undertavlen, og tjek begge retninger ved ind- og udkørsel. Hold tilbage, hvis svinget ellers tvinger cyklisten til at bremse eller standse. Ved højresving holder du tilbage for cyklister og knallertkørere, der fortsætter ligeud fra cykelstien. Du holder også tilbage for dem, der er kommet op på bilens højre side, og for modkørende på en dobbeltrettet cykelsti. En grøn pil erstatter ikke tjekket af, om nogen fortsætter trods deres røde signal.\n\nUndertavler om krydsende spor: UB 11,2, dobbeltrettet cykelsti, under B 11 eller B 13 fortæller, at cykelstien på den krydsende vej har lovlig trafik i begge retninger. UB 11,3, letbane, under B 11 fortæller, at letbanekøretøjer kan komme fra begge sider. Se og hold tilbage efter den gældende vigepligt. Forvent ikke, at alle følger den retning, du først kiggede i.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.13.3, pkt. 1, 5-7 og 21-26; 7.13.4, pkt. 10-12; Færdselsloven § 26, stk. 6 og § 3; Plan B 7.11.3, pkt. 34-35; BEK 425/2023 § 16, UB 11,2/UB 11,3",
        "figmaIds": [
          "R7-33",
          "R7-11"
        ],
        "coverageParts": [
          {
            "title": "Dobbeltrettet cykelsti",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.13.3, pkt. 1, 5-7 og 21-26; 7.13.4, pkt. 10-12; Færdselsloven § 26, stk. 6 og § 3",
            "figmaIds": [
              "R7-33"
            ]
          },
          {
            "title": "Undertavler om krydsende spor",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 34-35; BEK 425/2023 § 16, UB 11,2/UB 11,3",
            "figmaIds": [
              "R7-11"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du vil svinge til højre. En cyklist er skjult ved bilens højre baghjørne, mens cykelstien fortsætter ligeud.",
      "action": "Bliv bag cyklisten, og fuldfør først svinget, når stien er fri.",
      "why": "Dit sving må ikke tvinge den ligeudkørende cyklist til at bremse.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.13.4, pkt. 10-12"
    },
    "recall": {
      "prompt": "Hvorfor skal orienteringen gentages lige før højresvinget?",
      "answer": "Fordi en cyklist kan være kommet frem i blind vinkel siden første tjek."
    },
    "practicalNote": "Spejl, blindvinkeltjek, placering og lav svingfart øves samlet med kørelæreren i praktisk krydstræning."
  },
  "venstresving": {
    "sectionId": "venstresving",
    "chapterId": "kryds",
    "lead": "Et sikkert venstresving kræver, at du fordeler opmærksomheden mellem modkørende, sideveje og udkørslen.",
    "cards": [
      {
        "title": "Placering og bagfrakommende",
        "body": "Giv tegn i passende afstand, tjek spejle og blind vinkel til venstre, og placer bilen i venstre del af din egen kørselsretning eller den anviste svingbane. Bagfrakommende motorcyklister kan forsøge at overhale netop dér.\n\nVenstresvingets ulykkesrisiko: Der sker mange venstresvingsulykker med unge bilister. Den typiske modpart er en modkørende, som den svingende ikke har holdt tilbage for. Det er især en bil, men også motorcykler og cykler. Små køretøjer kan nærme sig hurtigere, end deres størrelse får dig til at tro. Bedøm fart og afstand i stedet for at satse på et lille ophold.\n\nVent med hjulene ligeud: Venter du midt på vejen for at svinge til venstre, lader du forhjulene pege ligeud, indtil svingningen begynder. Er hjulene allerede drejet til venstre, kan en påkørsel bagfra skubbe bilen ind i de modkørendes bane. Det gælder især ved venteplacering uden særskilt svingbane og midterrabat.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 7.14.3, pkt. 1 og 11; 7.14.4, pkt. 1-2; Plan B 7.14.4, pkt. 1-2; Færdselsloven § 16 og § 32, stk. 2 og 5; Plan B 7.14.1, pkt. 1-3; 7.14.3, pkt. 5-6; Plan B 7.14.4, pkt. 19; 7.14.2, pkt. 8",
        "figmaIds": [
          "R7-36",
          "R7-35",
          "R7-37"
        ],
        "coverageParts": [
          {
            "title": "Placering og bagfrakommende",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.14.3, pkt. 1 og 11; 7.14.4, pkt. 1-2; Plan B 7.14.4, pkt. 1-2; Færdselsloven § 16 og § 32, stk. 2 og 5",
            "figmaIds": [
              "R7-36"
            ]
          },
          {
            "title": "Venstresvingets ulykkesrisiko",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.14.1, pkt. 1-3; 7.14.3, pkt. 5-6",
            "figmaIds": [
              "R7-35"
            ]
          },
          {
            "title": "Vent med hjulene ligeud",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.14.4, pkt. 19; 7.14.2, pkt. 8",
            "figmaIds": [
              "R7-37"
            ]
          }
        ]
      },
      {
        "title": "Modkørende bestemmer opholdet",
        "body": "Hold tilbage for modkørende, der fortsætter ligeud eller svinger til højre. Bedøm både afstand og hastighed, især for små og hurtige køretøjer. Et grønt hovedsignal uden grøn venstrepil betyder ikke fri bane gennem de modkørende.\n\nFrem til en lovlig venteplads: Når regulering, trafik og plads tillader det, kører du frem til krydsets midte eller til afslutningen af den anviste svingbane. Der venter du på et sikkert ophold. Hold tilbage for modkørende og for gående på den kørebane, du vil ind på, samt cyklister og knallertkørere fra de relevante stier. Har du selv ubetinget vigepligt, venter du ved hajtænderne eller stoplinjen, indtil du lovligt kan køre frem. En anvist venteplads i krydset kan give etaper. Kør ikke bare til midten foran tværtrafikken. Afslut svinget uden unødigt ophold, når der er fri bane, og følg eventuel svingbane.\n\nRømning i lyskrydset: Ved lovlig fremkørsel for grønt kan du vente i krydsets midte eller ved svingbanens afslutning, så du kan orientere dig grundigt. Når dit signal skifter til gult, eller en grøn venstrepil tænder, tjekker du, at de modkørende faktisk holder tilbage, og at krydset er frit. Kør så igennem uden unødigt ophold. Et farveskift alene garanterer ikke fri bane. Følg kun en anden venstresvingende frem, hvis du vurderer, at du også kan fuldføre svinget, før tværtrafikken får grønt. Hold stadig tilbage for gående og andre, der kommer sent eller går over for rødt.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.14.2, pkt. 4 og 9; 7.14.3, pkt. 5-7 og 18-21; Plan B 7.14.4, pkt. 4-10 og 14-18; Færdselsloven §§ 16, 26 og 27; Plan B 7.14.3, pkt. 18-21; 7.14.4, pkt. 21-23; Færdselsloven § 26, stk. 6-7 og § 27; BEK 425/2023 § 65, stk. 2 og 4-5",
        "figmaIds": [
          "R7-36",
          "R7-39"
        ],
        "coverageParts": [
          {
            "title": "Modkørende bestemmer opholdet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.14.2, pkt. 4 og 9; 7.14.3, pkt. 5-7 og 18-21",
            "figmaIds": []
          },
          {
            "title": "Frem til en lovlig venteplads",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.14.4, pkt. 4-10 og 14-18; Færdselsloven §§ 16, 26 og 27",
            "figmaIds": [
              "R7-36"
            ]
          },
          {
            "title": "Rømning i lyskrydset",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.14.3, pkt. 18-21; 7.14.4, pkt. 21-23; Færdselsloven § 26, stk. 6-7 og § 27; BEK 425/2023 § 65, stk. 2 og 4-5",
            "figmaIds": [
              "R7-39"
            ]
          }
        ]
      },
      {
        "title": "Se udgangen før du kører",
        "body": "Vent, hvis en modkørende venstresvinger skjuler trafikken bag sig. Før afslutningen skal du også se efter gående og cyklister ved den vej, du svinger ind på, og sikre plads i den valgte bane. Følg ikke blindt bilen foran ind i krydset. Tjek selv, om trafik fra siderne respekterer vigepligt og signaler, og se efter gående ved udkørslen. En andens fremkørsel eller din egen fortrinsret beviser ikke, at vejen er fri.\n\nMinusgrønt hjælper orienteringen: X 13, minusgrøntsignalet, har røde og gule lysåbninger og ingen grøn. Ved ventende venstresving midt i krydset giver det information om de modkørendes signal, især hvor de kan have grønt længere end din retning. Hjælpesignalet skifter til gult og rødt samtidig med eller senere end de modkørendes signaler. Det er hverken en nedtælling eller en garanti for, at de faktisk er standset. Bedøm selv de modkørende, gående og din udgang, før du fuldfører svinget. Læs ikke det røde hjælpesignal som et nyt stopkrav ved den stoplinje, du allerede lovligt har passeret.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.12.2, pkt. 1-5; 7.14.3, pkt. 7-10 og 14-17; 7.14.4, pkt. 9; Færdselsloven § 3; Plan B 7.11.3, pkt. 38; 7.14.3, pkt. 20-21; BEK 425/2023 § 66, X 13 og § 65, stk. 2",
        "figmaIds": [
          "R7-28",
          "R7-38",
          "R7-19"
        ],
        "coverageParts": [
          {
            "title": "Se udgangen før du kører",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.12.2, pkt. 1-5; 7.14.3, pkt. 7-10 og 14-17; 7.14.4, pkt. 9; Færdselsloven § 3",
            "figmaIds": [
              "R7-28",
              "R7-38"
            ]
          },
          {
            "title": "Minusgrønt hjælper orienteringen",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.11.3, pkt. 38; 7.14.3, pkt. 20-21; BEK 425/2023 § 66, X 13 og § 65, stk. 2",
            "figmaIds": [
              "R7-19"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du har grønt, men ingen venstrepil. En varebil modsat venter også på venstresving og skjuler en motorcykel bag sig.",
      "action": "Vent med at fuldføre svinget, til udsynet og opholdet er sikkert.",
      "why": "Grønt ophæver ikke pligten over for modkørende, og varebilen skjuler en væsentlig risiko.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.14.3, pkt. 7 og 18-21"
    },
    "recall": {
      "prompt": "Hvilke tre retninger skal din opmærksomhed dække i et venstresving?",
      "answer": "Bagud til venstre, mod modkørende og tværgående trafik samt frem mod gående, cyklister og plads på den nye vej."
    },
    "practicalNote": "Venteposition, udsyn og rømning ved signalskift skal øves i flere typer kryds med kørelæreren."
  },
  "fodgaenger-rund": {
    "sectionId": "fodgaenger-rund",
    "chapterId": "kryds",
    "lead": "I rundkørsler flytter risikoen sig fra indkørslen til siden og udkørslen.",
    "cards": [
      {
        "title": "Frem mod feltet",
        "body": "Nærm dig et fodgængerfelt med en fart, så du kan standse. Se efter personer, der er på vej ud i feltet, ikke kun dem, der allerede går der. Bagfrakommende trafik ændrer ikke dette ansvar.\n\nGrønt kræver stadig et blik: Stir ikke kun på signalet, når du får grønt. Se efter gående, der stadig er på kørebanen, eller som er ved at krydse sent, og efter tværgående biler, der når frem i sidste øjeblik. Vent eller brems om nødvendigt for at undgå fare. Grønt er ikke en garanti for, at alle andre allerede er væk.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.6 og 7.15.3, pkt. 5; Plan B 7.12.3, pkt. 20-22; 7.11.4, pkt. 23-25; Færdselsloven §§ 3 og 27, stk. 6",
        "figmaIds": [
          "R7-30"
        ],
        "coverageParts": [
          {
            "title": "Frem mod feltet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.6 og 7.15.3, pkt. 5",
            "figmaIds": []
          },
          {
            "title": "Grønt kræver stadig et blik",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 7.12.3, pkt. 20-22; 7.11.4, pkt. 23-25; Færdselsloven §§ 3 og 27, stk. 6",
            "figmaIds": [
              "R7-30"
            ]
          }
        ]
      },
      {
        "title": "Ind i rundkørslen",
        "body": "Læs vognbaner, signaler og vigepligt, før du kører ind. Bedøm især cyklister og knallerter fra venstre, som du let undervurderer. Lavere fart giver tid til at tjekke både rundkørslen og eventuelle krydsende stier.\n\nRundkørslens ulykkestyper: Den almindeligste ulykkestype med bilister i rundkørsler er sammenstød mellem en trafikant, der allerede kører i rundkørslen, og en, der er på vej ind. Der sker også mange ulykker ved ind- og udkørsel, hvor bilister ikke holder tilbage for cyklister og knallertkørere. Gående ved udkørslerne er endnu en risiko. Se derfor ikke kun på, om der er et hul mellem bilerne.\n\nRundkørslens tavler: A 16, rundkørsel, advarer om rundkørsel forude. B 11 og S 11, hajtænder, betyder, at du før indkørslen skal holde tilbage for den kørende trafik i rundkørslen. D 11, påbudt kørselsretning til højre, eller D 12, påbudt kørselsretning i rundkørsel, viser den påbudte ensrettede retning rundt om midten. Retningstavlen alene er ikke det samme som en vigepligtstavle. Følg signaler, banepile og den konkrete afmærkning, også i en signalreguleret rundkørsel.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.15.2 og 7.15.3, pkt. 2 og 6-10; Plan B 7.15.1, pkt. 1-3; Plan B 7.15.3, pkt. 6-10; BEK 425/2023 § 13, A 16; § 16, B 11; § 23, D 11/D 12; § 59, S 11",
        "figmaIds": [
          "R7-40",
          "R7-41"
        ],
        "coverageParts": [
          {
            "title": "Ind i rundkørslen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.15.2 og 7.15.3, pkt. 2 og 6-10",
            "figmaIds": []
          },
          {
            "title": "Rundkørslens ulykkestyper",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.15.1, pkt. 1-3",
            "figmaIds": [
              "R7-40"
            ]
          },
          {
            "title": "Rundkørslens tavler",
            "sourceIds": [
              "plan-b-1-1",
              "afmaerkning"
            ],
            "sourceLocator": "Plan B 7.15.3, pkt. 6-10; BEK 425/2023 § 13, A 16; § 16, B 11; § 23, D 11/D 12; § 59, S 11",
            "figmaIds": [
              "R7-41"
            ]
          }
        ]
      },
      {
        "title": "Udkørslen",
        "body": "Giv tegn til højre før udkørslen, men brug ikke blinket som erstatning for orientering. Tjek bagud til højre og frem mod gående, cyklister og knallerter, der krydser udkørslen. Hold tilbage, hvis din vej skærer deres.\n\nUd ad første sidevej: Skal du ud ad første sidevej, blinker du til højre allerede før indkørslen og placerer dig i forhold til cyklister og knallerter som ved et højresving. Uden andre baneanvisninger bliver du normalt i den højre bane, så tæt på kørebanekanten som muligt uden at klemme nogen. Fortsæt tegnet gennem udkørslen. Hold tilbage for cyklister og knallertkørere som ved højresving, og om nødvendigt for krydsende gående eller personer på vej ud i et fodgængerfelt.\n\nUd ad sidste sidevej: Skal du ud ad sidste sidevej, placerer du dig som til venstresving. I en rundkørsel med flere baner vælger du normalt venstre bane, medmindre en anden bane er anvist. Du kan give venstreblink til vejledning for andre. Før udkørsel skifter du normalt fra en indre bane til højre eller til den anviste bane efter reglerne om vognbaneskift. Det kræver orientering og ingen fare eller unødig ulempe. Højreblinket begynder ud for midten af sidevejen før din udkørsel. Tjek og hold tilbage ved udkørslen som ved et højresving. Kan du ikke nå et lovligt skift, må du opgive den planlagte udkørsel og følge banens lovlige forløb. Pres dig ikke ud. Andre baneanvisninger, for eksempel et ført baneforløb gennem rundkørslen, går forud for dette normale forløb.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.15.2, pkt. 5; 7.15.4 om udkørsel; Plan B 6.2.4, pkt. 3; 7.15.4, pkt. 2 og 7-10; Færdselsloven §§ 16, 26-27 og 32; Plan B 6.2.4, pkt. 3; 7.15.4, pkt. 3-4 og 11-14; Færdselsloven § 18, stk. 2, §§ 26-27 og § 32",
        "figmaIds": [
          "R7-42",
          "R7-43"
        ],
        "coverageParts": [
          {
            "title": "Udkørslen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.15.2, pkt. 5; 7.15.4 om udkørsel",
            "figmaIds": []
          },
          {
            "title": "Ud ad første sidevej",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.4, pkt. 3; 7.15.4, pkt. 2 og 7-10; Færdselsloven §§ 16, 26-27 og 32",
            "figmaIds": [
              "R7-42"
            ]
          },
          {
            "title": "Ud ad sidste sidevej",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 6.2.4, pkt. 3; 7.15.4, pkt. 3-4 og 11-14; Færdselsloven § 18, stk. 2, §§ 26-27 og § 32",
            "figmaIds": [
              "R7-43"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du er på vej ud af rundkørslen. En gående nærmer sig feltet, og en cyklist fortsætter på stien rundt om rundkørslen.",
      "action": "Sænk farten og hold tilbage før deres krydsning.",
      "why": "Udkørslen skærer deres linjer, og blinket ændrer ikke din pligt til sikker passage.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.15.3-7.15.4"
    },
    "recall": {
      "prompt": "Hvorfor er et højreblink alene ikke nok ved udkørsel?",
      "answer": "Det viser kun hensigten. Du skal stadig opdage og holde tilbage for trafikanter, hvis linje du krydser."
    },
    "practicalNote": "Indplacering, orientering og udkørsel skal øves i rundkørsler med forskellig størrelse og cykelføring."
  },
  "placering-fart": {
    "sectionId": "placering-fart",
    "chapterId": "vejmanoevrer",
    "lead": "Placering og fart skal give udsyn, plads og mulighed for at standse før det forventelige.",
    "cards": [
      {
        "title": "Placering i højre side af vejen",
        "body": "Hold normalt så langt til højre, som vej, føre og øvrig trafik tillader. Brug normalt højre vognbane. Kør ikke så tæt på kanten, parkerede biler eller cyklister, at sikkerhedsmarginen forsvinder. Se så vidt muligt 8 til 12 sekunder frem, men hold øjnene i bevægelse, og tjek også siderne og spejlene. Det giver tid til at opdage sving, bakker og ændringer i trafikken.\n\nKantlinjer og 2 minus 1-vej: En smal kantlinje markerer normalt en kant, hvor der ikke er plads til gående og cyklister udenfor. En bred linje bruges blandt andet, hvor der er plads til dem, og ved særlige baner. På en 2 minus 1-vej deler bilerne midtersporet mellem brede punkterede kantlinjer. Før et møde sænker du farten og ser efter gående, cyklister og knallerter, før du bruger kantbanen. Kryds kun linjen uden fare eller unødig ulempe. Vent, hvis der ikke er plads.\n\nSpærreflade og helle: En spærreflade, Q 45, er et skraveret eller helt hvidt areal, hvor du ikke må køre, standse eller parkere. Kør forbi skraveringen på den side, den peger frem mod. Hvor afgrænsningen er afbrudt af en punkteret linje, må du dog køre over fra denne side under svingning. Heller og hellefyr passeres til højre, medmindre afmærkning tillader andet, eller kørebanen er ensrettet. D 15 påbyder den viste side. D 16 tillader valg af side.\n\nKrybespor: E 37, krybespor, angiver et spor for køretøjer, der kører langsommere end hastigheden for den øvrige kørebane. Kør ind, hvis du ikke kan holde den angivne hastighed, og forlad sporet igen, hvis du kører hurtigere. Ved udkørsel gælder reglen om vognbaneskift. Manøvren skal kunne ske uden fare eller unødig ulempe. Viser afmærkningen sammenfletning, følger du i stedet den regel.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.2.3, pkt. 12-17 og 7.2.4, pkt. 1-3; Færdselsloven § 15, stk. 1; Plan B 7.2.3, pkt. 1-3 og 17; 7.2.4, pkt. 3; BEK 425 § 55, Q 46/Q 47; Plan B 7.2.3, pkt. 7-11; Færdselsloven § 15, stk. 4; BEK 425 §§ 23 og 55, D 15/D 16/Q 45; Plan B 7.2.3, pkt. 10; 7.4.3, pkt. 18; BEK 425 § 27, E 37; Færdselsloven § 18, stk. 2 og 4",
        "figmaIds": [
          "R8-1",
          "R8-2",
          "R8-3",
          "R8-4",
          "R8-5",
          "R8-6"
        ],
        "coverageParts": [
          {
            "title": "Hold til højre med mening",
            "sourceLocator": "Plan B 7.2.3, pkt. 12-17 og 7.2.4, pkt. 1-3; Færdselsloven § 15, stk. 1",
            "figmaIds": [
              "R8-1"
            ]
          },
          {
            "title": "Kantlinjer og 2 minus 1-vej",
            "sourceLocator": "Plan B 7.2.3, pkt. 1-3 og 17; 7.2.4, pkt. 3; BEK 425 § 55, Q 46/Q 47",
            "figmaIds": [
              "R8-2",
              "R8-3"
            ]
          },
          {
            "title": "Spærreflade og helle",
            "sourceLocator": "Plan B 7.2.3, pkt. 7-11; Færdselsloven § 15, stk. 4; BEK 425 §§ 23 og 55, D 15/D 16/Q 45",
            "figmaIds": [
              "R8-4",
              "R8-5"
            ]
          },
          {
            "title": "Krybespor",
            "sourceLocator": "Plan B 7.2.3, pkt. 10; 7.4.3, pkt. 18; BEK 425 § 27, E 37; Færdselsloven § 18, stk. 2 og 4",
            "figmaIds": [
              "R8-6"
            ]
          }
        ]
      },
      {
        "title": "Maksimum er ikke målfart",
        "body": "For en almindelig personbil uden påhængskøretøj er de generelle grænser 50 kilometer i timen i tættere bebygget område, 80 kilometer i timen udenfor og 130 kilometer i timen på motorvej. E 55 markerer tættere bebygget område. Lokal skiltning kan ændre grænsen. E 39, anbefalet hastighed, fortæller, at vejen ikke er egnet til højere fart end tallet. Anbefalingen ophører ved E 40 eller den angivne afstand. Vejgreb, udsyn og trafik kan kræve endnu lavere fart. En grænse er et loft, ikke en målfart.\n\nFart med trailer: Med et tilkoblet registreringspligtigt påhængskøretøj må en almindelig personbil højst køre 80 kilometer i timen, også på motorvej. En særlig Tempo 100-godkendelse kan tillade 100 kilometer i timen på motorvej, når betingelserne for bil og påhængskøretøj er opfyldt. En lavere skiltet grænse gælder stadig. Du skal sænke farten yderligere, hvis vejgreb, vind eller trafik kræver det.\n\nAdvarsler før vejens farer: De trekantede tavler med rød kant varsler blandt andet farlige sving, stejl nedkørsel eller stigning, glat vej A 31, løse sten A 33, farlig rabat A 35 og ujævn vej A 37. Løse sten kan give stenslag. En farlig rabat kan være blød eller have høj kant. Læs undertavlen, og tilpas fart og placering i god tid før faren, så du bevarer vejgreb og mulighed for at standse.\n\nEneulykker begynder også på lige vej: Undervisningsplanen beskriver flere eneulykker på lige strækninger end i vejsving. For høj fart efter forholdene og uopmærksomhed er centrale risici. Træthed svækker også kørslen. En brat korrektion tilbage fra vejkanten kan koste dig herredømmet. I sving sker flest eneulykker ud over svingets yderside. Sænk derfor farten før svinget, og undgå rykvise ratbevægelser.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.3.3, pkt. 10-18, 7.3.5, pkt. 1 og 7.16.5, pkt. 2; Færdselsloven §§ 41-42; BEK 425 § 27, E 39/E 40/E 55; Plan B 7.3.5, pkt. 2-3 og 7.16.5, pkt. 3; Færdselsloven § 43, stk. 3-4 og 11; Plan B 7.3.3, pkt. 19-31; BEK 425 § 13, A 31/A 33/A 35/A 37/A 41/A 42/A 46; Plan B 7.3.1, pkt. 1-4 og 7.3.2, pkt. 6-8",
        "figmaIds": [
          "R8-7",
          "R8-9",
          "R8-8",
          "R8-10",
          "R8-11"
        ],
        "coverageParts": [
          {
            "title": "Maksimum er ikke målfart",
            "sourceLocator": "Plan B 7.3.3, pkt. 10-18, 7.3.5, pkt. 1 og 7.16.5, pkt. 2; Færdselsloven §§ 41-42; BEK 425 § 27, E 39/E 40/E 55",
            "figmaIds": [
              "R8-7",
              "R8-9"
            ]
          },
          {
            "title": "Fart med trailer",
            "sourceLocator": "Plan B 7.3.5, pkt. 2-3 og 7.16.5, pkt. 3; Færdselsloven § 43, stk. 3-4 og 11",
            "figmaIds": [
              "R8-8"
            ]
          },
          {
            "title": "Advarsler før vejens farer",
            "sourceLocator": "Plan B 7.3.3, pkt. 19-31; BEK 425 § 13, A 31/A 33/A 35/A 37/A 41/A 42/A 46",
            "figmaIds": [
              "R8-10"
            ]
          },
          {
            "title": "Eneulykker begynder også på lige vej",
            "sourceLocator": "Plan B 7.3.1, pkt. 1-4 og 7.3.2, pkt. 6-8",
            "figmaIds": [
              "R8-11"
            ]
          }
        ]
      },
      {
        "title": "Stands på den synlige strækning",
        "body": "Vælg fart, så du kan standse for en hindring, der med rimelighed kan forventes. Når udsynet halveres af tåge eller en bakketop, skal din mulige standsestrækning også passe til den kortere synlige vej.\n\nJernbanetavler og stop: A 72 advarer om jernbaneoverkørsel uden bomme. A 73 advarer om en overkørsel med bomme. Krydsmærket, A 74, står umiddelbart før sporet. A 75 med tre, to og én rød skrå stribe viser, at du kommer nærmere overkørslen. Sænk farten, og se efter tog i begge retninger, også når signalet er slukket. Stands før stoplinjen eller i sikker afstand, hvis et tog nærmer sig, rødt lys blinker, du advares på anden måde, eller bommene sænkes, er lukkede eller hæves. Kør først, når overkørslen er sikker og fri.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 5.2 og 7.3.3-7.3.4; Plan B 7.3.3, pkt. 34-40 og 59; 7.3.4, pkt. 13-15; Færdselsloven § 5; BEK 425 §§ 13 og 69, A 72/A 73/A 74/A 75/Z 72,2",
        "figmaIds": [
          "R8-12",
          "R8-13",
          "R8-14"
        ],
        "coverageParts": [
          {
            "title": "Stands på den synlige strækning",
            "sourceLocator": "Plan B 5.2 og 7.3.3-7.3.4",
            "figmaIds": []
          },
          {
            "title": "Jernbanetavler og stop",
            "sourceLocator": "Plan B 7.3.3, pkt. 34-40 og 59; 7.3.4, pkt. 13-15; Færdselsloven § 5; BEK 425 §§ 13 og 69, A 72/A 73/A 74/A 75/Z 72,2",
            "figmaIds": [
              "R8-12",
              "R8-13",
              "R8-14"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "På en 80-vej skjuler en bakketop kørebanen foran, og der kan være en langsom traktor på den anden side.",
      "action": "Sænk farten før toppen, og hold en placering med afstand til midten.",
      "why": "Du skal kunne reagere inden for den vejstrækning, du faktisk kan overskue.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 5.2.4 og 7.3"
    },
    "recall": {
      "prompt": "Hvad bestemmer den sikre fart ud over tavlen?",
      "answer": "Udsyn, vejgreb, vejforløb, trafik og den afstand, du skal bruge til at opdage, reagere og standse."
    },
    "practicalNote": "Farttilpasning og placering skal opleves og korrigeres under øvelseskørsel på by- og landevej."
  },
  "bane-flet": {
    "sectionId": "bane-flet",
    "chapterId": "vejmanoevrer",
    "lead": "Baneskift og sammenfletning ligner hinanden, men fordeler ansvaret forskelligt.",
    "cards": [
      {
        "title": "Ved vognbaneskift",
        "body": "Den, der skifter vognbane, skal sikre, at det sker uden fare eller unødig ulempe for dem, der allerede kører i banen. Se dig omkring i god tid med spejle og hoveddrejning mod blind vinkel. Bedøm både afstand og hastighed. Giv tegn i god tid, så andre ved, hvad du vil. På motorvej skal du blinke ved baneskift. Skift kun én bane ad gangen, og se dig omkring igen før næste. Et blink giver dig ikke forret.\n\nTre baner og signaler over banen: På en vej med tre vognbaner og trafik i begge retninger må du ikke bruge yderbanen til venstre, heller ikke til overhaling. Et Y 17-signal over en bane gælder for den bane. Grøn nedadrettet pil betyder åben, medmindre anden regulering forbyder kørslen. Rødt kryds betyder lukket. En gul blinkende diagonal pil betyder, at du snarest skal skifte til den bane, pilen peger mod, når du har set dig omkring.\n\nVed siden af andre i tæt trafik: Se langt frem, så styring og placering holder. Brug korte blik til sider og spejle. Undgå så vidt muligt at blive i andres blinde vinkler. En motorcyklist kan komme frem mellem rækkerne i langsom trafik. En lastbil kan have brug for mere end én bane til sit sving. Hold god sideafstand, og klem ikke cyklister eller knallerter ved parkerede biler.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.4.3, pkt. 4-6; 7.4.4, pkt. 1-5; 7.16.4, pkt. 15 og 19; Færdselsloven § 18, stk. 2 og § 32, stk. 2; Plan B 7.7.3, vognbanesignal og 7.9.5, pkt. 6; Færdselsloven § 15, stk. 2; BEK 425 § 68, Y 17; Plan B 7.17.3, pkt. 1-6 og 18-22; 7.17.4, pkt. 3-6",
        "figmaIds": [
          "R8-15",
          "R8-25",
          "R8-26",
          "R8-57"
        ],
        "coverageParts": [
          {
            "title": "Ved vognbaneskift",
            "sourceLocator": "Plan B 7.4.3, pkt. 4-6; 7.4.4, pkt. 1-5; 7.16.4, pkt. 15 og 19; Færdselsloven § 18, stk. 2 og § 32, stk. 2",
            "figmaIds": [
              "R8-15"
            ]
          },
          {
            "title": "Tre baner og signaler over banen",
            "sourceLocator": "Plan B 7.7.3, vognbanesignal og 7.9.5, pkt. 6; Færdselsloven § 15, stk. 2; BEK 425 § 68, Y 17",
            "figmaIds": [
              "R8-25",
              "R8-26"
            ]
          },
          {
            "title": "Ved siden af andre i tæt trafik",
            "sourceLocator": "Plan B 7.17.3, pkt. 1-6 og 18-22; 7.17.4, pkt. 3-6",
            "figmaIds": [
              "R8-57"
            ]
          }
        ]
      },
      {
        "title": "Ved sammenfletning",
        "body": "B 15 Sammenfletning og E 16,1 Vognbaneforløb med sammenfletning betyder, at begge strømme skal tilpasse fart og placering med gensidig hensyntagen. Se tidligt efter et passende ophold, og giv hinanden plads, så bilerne kan glide ind skiftevis. En bil lidt foran kan komme ind foran dig. At være længst fremme giver dog ikke ret til at presse sig ind. Undgå at konkurrere om samme punkt.\n\nForbikørsel i rækker og særlige baner: I tæt trafik i flere rækker, hvor de forankørende bestemmer farten, regnes passage af en anden række ikke som overhaling. Rækken til højre kan derfor lovligt komme frem først. Hold din bane. Skift kun, hvis lovens undtagelser gør det nødvendigt, for eksempel ved til- eller frakørsel, forberedelse af sving eller standsning. Passage mellem en særlig bane, for eksempel en busbane, og en almindelig bane regnes heller ikke som overhaling. Cyklister og små knallerter må overhale andre køretøjer til højre. Se efter dem.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.4.3, pkt. 10-19 og 7.4.4, pkt. 6-8; Færdselsloven § 18, stk. 4; BEK 425 §§ 16 og 27, B 15/E 16,1; Plan B 7.9.5, sidste afsnit; 7.17.3, pkt. 20-21 og 7.17.4, pkt. 1-2; Færdselsloven § 21, stk. 1 og § 24",
        "figmaIds": [
          "R8-16",
          "R8-42",
          "R8-59"
        ],
        "coverageParts": [
          {
            "title": "Ved sammenfletning",
            "sourceLocator": "Plan B 7.4.3, pkt. 10-19 og 7.4.4, pkt. 6-8; Færdselsloven § 18, stk. 4; BEK 425 §§ 16 og 27, B 15/E 16,1",
            "figmaIds": [
              "R8-16"
            ]
          },
          {
            "title": "Forbikørsel i rækker og særlige baner",
            "sourceLocator": "Plan B 7.9.5, sidste afsnit; 7.17.3, pkt. 20-21 og 7.17.4, pkt. 1-2; Færdselsloven § 21, stk. 1 og § 24",
            "figmaIds": [
              "R8-42",
              "R8-59"
            ]
          }
        ]
      },
      {
        "title": "Læs afmærkningen",
        "body": "Løber vognbanelinjen helt frem til det sted, hvor din bane ophører, gælder reglerne for vognbaneskift. Du må kun køre over uden fare eller unødig ulempe. E 16,2 viser dette vognbaneforløb. Stopper linjen et stykke før banerne løber sammen, er det en sammenfletning med gensidig tilpasning, som E 16,1 viser. Hajtænder eller vigepligtstavle kan i stedet give ubetinget vigepligt. Læs hele afmærkningen.\n\nSærlige baner læses med deres symboler: V 21 Cykelsymbol i en bane med ubrudt kantlinje angiver cykelsti for cyklister og små knallerter. V 42 BUS er som udgangspunkt en bane for busser i almindelig rutekørsel. V 44 TAXI er en taxibane, og V 46 er en bane for nulemissionsbiler. Kombinerede symboler kan tillade flere grupper. Cyklister og små knallerter skal dog bruge en busbane til højre i deres færdselsretning. Læs hele afmærkningen, før du vælger bane.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.4.3, pkt. 14-19; 7.16.3, pkt. 9-17; Færdselsloven § 18, stk. 2-4; BEK 425 § 27, E 16,1/E 16,2; Plan B 7.17.3, pkt. 8-12; BEK 425 § 61, V 21/V 42/V 44/V 46; Færdselsloven § 49, stk. 2 og § 51, stk. 2",
        "figmaIds": [
          "R8-17",
          "R8-58"
        ],
        "coverageParts": [
          {
            "title": "Læs afmærkningen",
            "sourceLocator": "Plan B 7.4.3, pkt. 14-19; 7.16.3, pkt. 9-17; Færdselsloven § 18, stk. 2-4; BEK 425 § 27, E 16,1/E 16,2",
            "figmaIds": [
              "R8-17"
            ]
          },
          {
            "title": "Særlige baner læses med deres symboler",
            "sourceLocator": "Plan B 7.17.3, pkt. 8-12; BEK 425 § 61, V 21/V 42/V 44/V 46; Færdselsloven § 49, stk. 2 og § 51, stk. 2",
            "figmaIds": [
              "R8-58"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Din bane fortsætter over en punkteret linje ind i nabobanen. Den ender ikke, som ved en sammenfletning.",
      "action": "Tag det som et vognbaneskift, og vent på et sikkert ophold.",
      "why": "Du krydser en vognbanelinje og har ansvaret for ikke at genere trafikken.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.4.5"
    },
    "recall": {
      "prompt": "Hvad er den centrale forskel i ansvar?",
      "answer": "Ved vognbaneskift har den, der skifter, ansvaret. Ved en reel sammenfletning skal begge strømme tilpasse sig hinanden."
    },
    "practicalNote": "Afmærkning, spejlsekvens og valg af ophold øves i rigtige bane- og fletteforløb med kørelæreren."
  },
  "afstand-moede": {
    "sectionId": "afstand-moede",
    "chapterId": "vejmanoevrer",
    "lead": "Afstand giver dig tid, og lav fart med tydelig placering gør et svært møde nemmere.",
    "cards": [
      {
        "title": "Afstand til forankørende",
        "body": "Hold så stor afstand, at du kan undgå at ramme bilen foran, hvis den bremser. Cirka to sekunders tidsafstand er et udgangspunkt i normalt føre. Tæl, når bilen foran passerer et fast punkt, og nå først punktet bagefter. V 60, de hvide vinkler på vejen, viser to symboler som anbefalet minimumsafstand til bilen foran. To sekunder eller to symboler er ikke en garanti. Øg afstanden i mørke, regn, sne, glat føre, tæt trafik eller ved skjult udsyn.\n\nHjælp dem bag dig: Se jævnligt i spejlene. Ligger nogen tæt bag dig, så planlæg farten tidligt, og undgå så vidt muligt pludselig bremsning. Giv tidligt tegn med bremselyset før standsning eller uventet fartnedsættelse. Vil en bagfra overhale til venstre, skal du holde så langt til højre som muligt, og du må ikke øge farten. Kører du med trailer eller et andet køretøj med særlig hastighedsgrænse uden for tættere bebygget område, skal du efterlade plads foran, så den overhalende kan trække ind sikkert.\n\nHavariblink ved uventet fare: Uden for tættere bebygget område må du bruge havariblink på almindelige veje ved uventet kø eller anden umiddelbar fare for at advare dem bag dig. På motorvej skal du bruge det i de samme situationer. Blinket erstatter ikke sikker afstand, tidlig farttilpasning og opmærksomhed på trafikken bagude.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.8.2, pkt. 1-2; 7.8.3, pkt. 6; 7.8.4, pkt. 6-7; BEK 425 § 61, V 60; Færdselsloven § 15, stk. 3; Plan B 7.8.3, pkt. 7-11; 7.8.4, pkt. 3-5; 7.8.5, pkt. 1-2; Færdselsloven § 15, stk. 3 og § 22; Plan B 7.8.5, pkt. 3 og 7.16.5, pkt. 11",
        "figmaIds": [
          "R8-27",
          "R8-28",
          "R8-29",
          "R8-30",
          "R8-31"
        ],
        "coverageParts": [
          {
            "title": "Afstand til forankørende",
            "sourceLocator": "Plan B 7.8.2, pkt. 1-2; 7.8.3, pkt. 6; 7.8.4, pkt. 6-7; BEK 425 § 61, V 60; Færdselsloven § 15, stk. 3",
            "figmaIds": [
              "R8-27",
              "R8-28"
            ]
          },
          {
            "title": "Hjælp dem bag dig",
            "sourceLocator": "Plan B 7.8.3, pkt. 7-11; 7.8.4, pkt. 3-5; 7.8.5, pkt. 1-2; Færdselsloven § 15, stk. 3 og § 22",
            "figmaIds": [
              "R8-29",
              "R8-30"
            ]
          },
          {
            "title": "Havariblink ved uventet fare",
            "sourceLocator": "Plan B 7.8.5, pkt. 3 og 7.16.5, pkt. 11",
            "figmaIds": [
              "R8-31"
            ]
          }
        ]
      },
      {
        "title": "Møde på smal vej",
        "body": "Se tidligt efter indsnævringer, parkerede biler og bløde rabatter. Sænk farten i god tid før mødet, og hold til højre, så der er sideafstand til den modkørende og plads til trafikanter i vejsiden. Er der ikke sikker plads til mødet, må du standse. Har du hindringen på din side, skal du om nødvendigt vente og lade den modkørende passere, medmindre afmærkning viser andet.\n\nTavler ved indsnævring: B 18 Hold tilbage for modkørende betyder, at du skal vente, hvis du ellers hindrer modkørende gennem indsnævringen. B 19 Modkørende færdsel skal holde tilbage, og det giver dig ret til at passere først. Retten gør ikke en farlig passage sikker. Sænk farten, hold nødvendig sideafstand, og vent, hvis en modkørende allerede er på vej gennem det smalle sted.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.7.4, pkt. 1-4; Færdselsloven § 20, stk. 1; Plan B 7.7.3, B 18/B 19; BEK 425 § 16, B 18/B 19",
        "figmaIds": [
          "R8-23",
          "R8-24"
        ],
        "coverageParts": [
          {
            "title": "Møde på smal vej",
            "sourceLocator": "Plan B 7.7.4, pkt. 1-4; Færdselsloven § 20, stk. 1",
            "figmaIds": [
              "R8-23"
            ]
          },
          {
            "title": "Tavler ved indsnævring",
            "sourceLocator": "Plan B 7.7.3, B 18/B 19; BEK 425 § 16, B 18/B 19",
            "figmaIds": [
              "R8-24"
            ]
          }
        ]
      },
      {
        "title": "Store køretøjer",
        "body": "Busser og lastbiler har brug for mere plads i sving og kan skabe lufttryk ved møde. Øg sideafstanden, og sænk farten, især på smal landevej. Undgå at bruge rabatten, hvis bæreevne eller høj kant er usikker.\n\nDøre, busser og skolebørn: Hold god sideafstand til parkerede biler. En dør kan åbnes, og et barn kan komme frem mellem bilerne. I tættere bebygget område skal du sænke farten og om nødvendigt standse for en bus, der blinker for at forlade stoppestedet. Busføreren skal stadig undgå fare. Gule blink ved skolebørnsskilt på en skolebus advarer om børn på vej til og fra bussen. Kør meget langsomt forbi, vær klar til at standse, og se både foran og bag bussen.\n\nAdvarsler om mennesker og dyr: A 17 advarer om et fodgængerfelt forude. A 21 advarer om cyklister og små knallerter på eller over kørebanen, og A 22 om børn. A 23 advarer om ryttere, og A 26 om dyrevildt. Giv også ældre god tid og plads. Sænk farten efter faren, så du kan standse før en uventet bevægelse.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 3.2.2 og 7.7; Plan B 7.6.3, pkt. 1-4 og 18; 7.6.4, pkt. 1-3 og 8; Færdselsloven § 19 og § 41, stk. 2; Plan B 7.6.3, pkt. 10-15 og 7.6.4, pkt. 1; BEK 425 § 13, A 17/A 21/A 22/A 23/A 26",
        "figmaIds": [
          "R8-18",
          "R8-19",
          "R8-20",
          "R8-21"
        ],
        "coverageParts": [
          {
            "title": "Store køretøjer",
            "sourceLocator": "Plan B 3.2.2 og 7.7",
            "figmaIds": []
          },
          {
            "title": "Døre, busser og skolebørn",
            "sourceLocator": "Plan B 7.6.3, pkt. 1-4 og 18; 7.6.4, pkt. 1-3 og 8; Færdselsloven § 19 og § 41, stk. 2",
            "figmaIds": [
              "R8-18",
              "R8-19",
              "R8-20"
            ]
          },
          {
            "title": "Advarsler om mennesker og dyr",
            "sourceLocator": "Plan B 7.6.3, pkt. 10-15 og 7.6.4, pkt. 1; BEK 425 § 13, A 17/A 21/A 22/A 23/A 26",
            "figmaIds": [
              "R8-21"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "En parkeret varebil spærrer din side af en smal vej, og en bus kommer modsat.",
      "action": "Sænk farten, og vent bag varebilen, så bussen får fri passage.",
      "why": "Hindringen er på din side, og et møde nu ville tage den sikre sideafstand.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.7.4-7.7.5"
    },
    "recall": {
      "prompt": "Hvornår skal afstanden til den forankørende øges?",
      "answer": "Når udsyn, vejgreb, last, fart eller opmærksomhed gør det sværere at reagere og standse."
    },
    "practicalNote": "Afstandsbedømmelse og møde skal trænes ved forskellige hastigheder og vejbredder med kørelærer."
  },
  "overhaling": {
    "sectionId": "overhaling",
    "chapterId": "vejmanoevrer",
    "lead": "En overhaling er kun sikker, når hele forløbet og en mulig afbrydelse er planlagt på forhånd.",
    "cards": [
      {
        "title": "Før beslutningen",
        "body": "Tjek forbud, vejforløb, modkørende, bagfrakommende og pladsen foran den, du vil overhale. Øg afstanden til et stort køretøj, så du får bedre udsyn længere fremad. Begynd ikke, hvis nogen bagfra allerede overhaler.\n\nTil venstre eller højre om?: Overhal som hovedregel til venstre. Et køretøj, der svinger til venstre eller tydeligt forbereder det, skal passeres til højre, hvis der er sikker og lovlig plads. Her må du krydse en ubrudt kantlinje, hvis arealet til højre ikke er en særlig bane. Undtagelsen gælder ikke ind i en cykelsti, busbane eller anden særlig bane, heller ikke bare fordi du har adgang til banen. Se efter krydsende trafik og bløde trafikanter foran den venstresvingende. Er pladsen ikke sikker, venter du.\n\nOverhaling ved kryds: Overhaling er forbudt umiddelbart foran og i vejkryds. Der er undtagelser: når køretøjerne er placeret i baner forbeholdt samme retning, når du skal køre højre om en venstresvingende, når politi eller signaler regulerer krydset, eller når trafikken på den krydsende vej har ubetinget vigepligt. En undtagelse gør ikke overhalingen automatisk sikker eller lovlig efter andre regler. Du skal stadig have udsyn, plads og tilstrækkelig sideafstand.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.9.2-7.9.4, før overhaling; Plan B 7.2.3, pkt. 1; 7.9.3, pkt. 28-29; 7.9.4, pkt. 16-17; 7.9.5, pkt. 1; Færdselsloven § 21, stk. 1; BEK 425 § 55, Q 46; Plan B 7.9.5, pkt. 2; Færdselsloven § 21, stk. 3-4 og § 23, stk. 1, nr. 1",
        "figmaIds": [
          "R8-32",
          "R8-33"
        ],
        "coverageParts": [
          {
            "title": "Før beslutningen",
            "sourceLocator": "Plan B 7.9.2-7.9.4, før overhaling",
            "figmaIds": []
          },
          {
            "title": "Til venstre eller højre om?",
            "sourceLocator": "Plan B 7.2.3, pkt. 1; 7.9.3, pkt. 28-29; 7.9.4, pkt. 16-17; 7.9.5, pkt. 1; Færdselsloven § 21, stk. 1; BEK 425 § 55, Q 46",
            "figmaIds": [
              "R8-32"
            ]
          },
          {
            "title": "Overhaling ved kryds",
            "sourceLocator": "Plan B 7.9.5, pkt. 2; Færdselsloven § 21, stk. 3-4 og § 23, stk. 1, nr. 1",
            "figmaIds": [
              "R8-33"
            ]
          }
        ]
      },
      {
        "title": "Under overhalingen",
        "body": "Hold tilstrækkelig sideafstand, og gennemfør effektivt uden at overskride hastighedsgrænsen. Hold overblik fremad og bagud. Gør en skjult hindring eller modkørende pladsen tvivlsom, så afbryd tidligt i stedet for at håbe.\n\nBakker, sving og jernbanespor: Du må ikke overhale umiddelbart foran eller på en jernbaneoverkørsel. A 74-krydsmærket står ved sporet. Hold tilbage for tog. Ved en uoverskuelig bakke eller vejkurve med begrænset udsyn må du kun overhale, hvis der er mindst to baner i din retning, hvor modkørende færdsel ikke må forekomme. En fri plet i modsat bane er ikke nok.\n\nDen snævre undtagelse for to hjul: De almindelige overhalingsforbud ved kryds, jernbaneoverkørsler, uoverskuelige bakker og vejkurver gælder ikke, når du overhaler en tohjulet cykel eller tohjulet lille knallert. Undtagelsen omfatter ikke motorcykler, store knallerter eller trehjulede cykler. Kravene om sikkert udsyn og sideafstand gælder stadig. Undtagelsen giver ikke ret til at krydse en spærrelinje under en almindelig overhaling eller passere et skjult fodgængerfelt.\n\nFelt og overhalingsforbud: Du må ikke overhale eller køre forbi et køretøj, der skjuler fuldt udsyn over et fodgængerfelt, du nærmer dig. Det gælder også i en række ved siden af. C 51 forbyder overhaling, dog ikke af tohjulede cykler og tohjulede små knallerter eller køretøjer, der svinger bort fra vejen. Forbuddet gælder gennem kryds, indtil C 53, C 59 eller den angivne afstand ophæver det. Andre krav om sikkerhed og afmærkning gælder stadig.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.9.3-7.9.4, pkt. 7-13; Plan B 7.3.3, pkt. 39; 7.9.3, pkt. 17; 7.9.5, pkt. 3-4; Færdselsloven § 5 og § 23, stk. 1, nr. 2-3; Plan B 7.9.5, pkt. 5; Færdselsloven §§ 21, 23, stk. 2 og 25; BEK 425 § 55, Q 44; Plan B 7.9.3, pkt. 13-16; Færdselsloven § 25; BEK 425 § 19, C 51/C 53/C 59",
        "figmaIds": [
          "R8-40",
          "R8-13",
          "R8-34",
          "R8-35",
          "R8-36",
          "R8-38",
          "R8-39"
        ],
        "coverageParts": [
          {
            "title": "Under overhalingen",
            "sourceLocator": "Plan B 7.9.3-7.9.4, pkt. 7-13",
            "figmaIds": [
              "R8-40"
            ]
          },
          {
            "title": "Bakker, sving og jernbanespor",
            "sourceLocator": "Plan B 7.3.3, pkt. 39; 7.9.3, pkt. 17; 7.9.5, pkt. 3-4; Færdselsloven § 5 og § 23, stk. 1, nr. 2-3",
            "figmaIds": [
              "R8-13",
              "R8-34",
              "R8-35"
            ]
          },
          {
            "title": "Den snævre undtagelse for to hjul",
            "sourceLocator": "Plan B 7.9.5, pkt. 5; Færdselsloven §§ 21, 23, stk. 2 og 25; BEK 425 § 55, Q 44",
            "figmaIds": [
              "R8-36"
            ]
          },
          {
            "title": "Felt og overhalingsforbud",
            "sourceLocator": "Plan B 7.9.3, pkt. 13-16; Færdselsloven § 25; BEK 425 § 19, C 51/C 53/C 59",
            "figmaIds": [
              "R8-38",
              "R8-39"
            ]
          }
        ]
      },
      {
        "title": "Sikker tilbagevenden",
        "body": "Træk først ind, når den overhalede ses i det indvendige spejl. Undtagelsen er et tidligere indtræk, hvis det er nødvendigt for at afværge fare. Sørg for afstand både foran og bag den overhalede.\n\nSpærrelinje og varsling: Q 44 Spærrelinje må ikke krydses ved en almindelig overhaling. Ved dobbeltlinjer følger du linjen nærmest dig. En punkteret linje må krydses, når det i øvrigt er sikkert og lovligt. En ubrudt linje forbyder det. Er du allerede i modsat færdselsretning, må du dog køre tilbage til højre. Q 42 Varslingslinje varsler særlig forsigtighed, for eksempel ved dårlig oversigt eller en kommende spærrelinje. Nødvendig passage af vejarbejde eller et standset køretøj har særregler og kræver særlig agtpågivenhed.\n\nLængden bag refleksplankerne: Refleksplanker bag på lastbiler og vogntog hjælper dig med at genkende store eller lange køretøjer. Deres længde kræver en væsentligt længere overhalingsstrækning end en personbil. Beregn også plads til sikker afstand før og efter. Vindturbulens kan påvirke styringen, og vandsprøjt fra våd vej kan pludselig tage udsynet. Vent, hvis du ikke kan overskue hele forløbet.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.9.4, pkt. 13-15; Plan B 7.2.3, pkt. 5-6; 7.9.3, pkt. 9-12; BEK 425 § 55, Q 42/Q 44 og dobbeltlinjer; Plan B 7.9.2, pkt. 2-4 og 9-10; 7.9.3, pkt. 19",
        "figmaIds": [
          "R8-40",
          "R8-37",
          "R8-41"
        ],
        "coverageParts": [
          {
            "title": "Sikker tilbagevenden",
            "sourceLocator": "Plan B 7.9.4, pkt. 13-15",
            "figmaIds": [
              "R8-40"
            ]
          },
          {
            "title": "Spærrelinje og varsling",
            "sourceLocator": "Plan B 7.2.3, pkt. 5-6; 7.9.3, pkt. 9-12; BEK 425 § 55, Q 42/Q 44 og dobbeltlinjer",
            "figmaIds": [
              "R8-37"
            ]
          },
          {
            "title": "Længden bag refleksplankerne",
            "sourceLocator": "Plan B 7.9.2, pkt. 2-4 og 9-10; 7.9.3, pkt. 19",
            "figmaIds": [
              "R8-41"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du er ved at overhale en traktor, da en cyklist dukker op længere fremme i din tilbagevendingsbane.",
      "action": "Afbryd tidligt og træk sikkert tilbage bag traktoren, hvis opholdet stadig er åbent.",
      "why": "Den planlagte afslutning har mistet nødvendig plads og sideafstand. Fortsætter du, kan du presse cyklisten eller møde modkørende uden en sikker flugtvej.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.9.4, pkt. 8 og 12"
    },
    "recall": {
      "prompt": "Hvilken mulighed skal være planlagt før en overhaling begynder?",
      "answer": "En sikker tilbagevenden eller afbrydelse, hvis udsyn, modkørende eller en ny hindring ændrer situationen."
    },
    "practicalNote": "Overhalingsbedømmelse udvikles gradvist med kørelæreren. Appen kan ikke træne reel afstand og hastighed."
  },
  "trafiksanering": {
    "sectionId": "trafiksanering",
    "chapterId": "vejmanoevrer",
    "lead": "I trafiksanerede områder er bilen gæst. Den laveste relevante fart kan være langt under tavlens tal.",
    "cards": [
      {
        "title": "Ophold og leg",
        "body": "I opholds- og legeområder er kørende trafik underordnet. Gående og legende børn må færdes på hele vejen. Kør normalt under 15 kilometer i timen. Hold tilbage for gående og fortsæt først, når de har set bilen, givet plads og ingen kommer farligt nær.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.10.2, pkt. 3; 7.10.3, pkt. 10 og 7.10.5, pkt. 1; BEK 425 § 27, E 51",
        "figmaIds": [
          "R8-44"
        ],
        "coverageParts": [
          {
            "title": "Ophold og leg",
            "sourceLocator": "Plan B 7.10.2, pkt. 3; 7.10.3, pkt. 10 og 7.10.5, pkt. 1; BEK 425 § 27, E 51",
            "figmaIds": [
              "R8-44"
            ]
          }
        ]
      },
      {
        "title": "Gågade og cykelgade",
        "body": "E 49 Gågade er for gående. Bilkørsel kræver tilladelse på undertavle og meget lav fart, normalt under 15 kilometer i timen. Hold tilbage for gående, og fortsæt først, når personer tæt på har set bilen og givet plads. E 47 Cykelgade er for cykler og små knallerter. En bil må kun køre der, hvis undertavlen tillader det. Kør i fart som cyklister, normalt under 30 kilometer i timen. Vis særlig hensyn, og undgå unødigt at hindre dem. En lavere skiltet grænse gælder stadig.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.10.3, pkt. 6-9 og 7.10.5, pkt. 2-3; BEK 425 § 27, E 47, pkt. 1-6 og E 49, pkt. 1-6",
        "figmaIds": [
          "R8-43",
          "R8-45"
        ],
        "coverageParts": [
          {
            "title": "Gågade og cykelgade",
            "sourceLocator": "Plan B 7.10.3, pkt. 6-9 og 7.10.5, pkt. 2-3; BEK 425 § 27, E 47, pkt. 1-6 og E 49, pkt. 1-6",
            "figmaIds": [
              "R8-43",
              "R8-45"
            ]
          }
        ]
      },
      {
        "title": "Udgang og parkering",
        "body": "Parkering i gågade, cykelgade og opholds- og legeområde må kun ske på afmærkede pladser. Ved udkørsel fra områderne har du ubetinget vigepligt. Se derfor efter cyklister og gående, før du kører ud i vejens øvrige trafik.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.10.3, pkt. 6-11 og 7.11.3, pkt. 43",
        "figmaIds": [
          "R8-43",
          "R8-44",
          "R8-45"
        ],
        "coverageParts": [
          {
            "title": "Udgang og parkering",
            "sourceLocator": "Plan B 7.10.3, pkt. 6-11 og 7.11.3, pkt. 43",
            "figmaIds": [
              "R8-43",
              "R8-44",
              "R8-45"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Et barn leger foran bilen i et E 51-område og har endnu ikke set dig, selv om der er plads ved siden af.",
      "action": "Bliv holdende, til barnet har set bilen, givet plads og ikke kan komme farligt nær.",
      "why": "Lav fart alene opfylder ikke kravet til passage.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.10.5, pkt. 1"
    },
    "recall": {
      "prompt": "Hvilke tre betingelser skal være opfyldt før du passerer legende børn?",
      "answer": "De skal have set bilen, have givet plads, og ingen må kunne komme farligt nær bilen."
    },
    "practicalNote": "Fart og samspil i trafiksanerede områder øves med kørelæreren, og du respekterer lokale adgangsregler."
  },
  "motorvej": {
    "sectionId": "motorvej",
    "chapterId": "vejmanoevrer",
    "lead": "På motorvej gør den høje fart tidlig planlægning vigtigere end hurtige korrektioner.",
    "cards": [
      {
        "title": "Tilkørsel",
        "body": "Tilpas farten i accelerationsbanen til motorvejstrafikken, og kør kun ind uden fare eller unødig ulempe. Se dig omkring tidligt og igen, tjek blind vinkel, og giv tegn med venstre blinklys. Trafikken på motorvejen skal om nødvendigt sænke farten for at lette indkørslen. Et blink giver dig ikke forret. Hajtænder S 11 eller B 11 betyder, at du undtagelsesvis har ubetinget vigepligt ved tilkørslen. Afmærkningen kan også vise vognbaneskift frem for sammenfletning.\n\nAdgang og lange vogntog: Motorvej og dens til- og frakørselsveje er for motorkøretøjer, som på vandret vej både kan og lovligt må køre mindst 50 kilometer i timen. Kør kun ind ved begyndelsen eller en særlig tilkørselsvej og ud ved slutningen eller en særlig frakørselsvej. Har motorvejen mindst tre baner i samme retning, må vogntog over 7 meter og biler over 3,5 ton tilladt totalvægt kun bruge de to højre baner, bortset fra nødvendig placering efter svingningsreglerne ved vejens ophør.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Færdselsloven § 18, stk. 3 og § 26, stk. 2; Plan B 7.16.3, pkt. 8-17 og 7.16.4, pkt. 1-13; Plan B 7.16.5, pkt. 1, 4-5 og 12; Færdselsloven §§ 44-45 og § 46, stk. 3",
        "figmaIds": [
          "R8-49",
          "R8-52",
          "R8-55"
        ],
        "coverageParts": [
          {
            "title": "Tilkørsel",
            "sourceLocator": "Færdselsloven § 18, stk. 3 og § 26, stk. 2; Plan B 7.16.3, pkt. 8-17 og 7.16.4, pkt. 1-13",
            "figmaIds": [
              "R8-49"
            ]
          },
          {
            "title": "Adgang og lange vogntog",
            "sourceLocator": "Plan B 7.16.5, pkt. 1, 4-5 og 12; Færdselsloven §§ 44-45 og § 46, stk. 3",
            "figmaIds": [
              "R8-52",
              "R8-55"
            ]
          }
        ]
      },
      {
        "title": "Løbende kørsel",
        "body": "Hold normalt i højre vognbane med lang sikkerhedsafstand, og se langt frem efter kø og bremselys. Du må bruge en bane til venstre for at overhale, give plads til tilkørende eller følge anviste baner mod dit mål. Hjælp trafikken fra tilkørselsbanen ind ved passende farttilpasning eller et sikkert baneskift, hvis der er frit. Se dig grundigt omkring, og blink ved baneskift. Et skift må aldrig skabe fare eller unødig ulempe.\n\nFartblindhed og ulykkesrisiko: Planen fremhæver påkørsel bagfra eller af forankørende som den almindeligste ulykkestype på motorvej. Andre ulykker er især eneulykker. Du kan let undervurdere farten og overvurdere afstande på den brede vej. Træthed, uventet kø og kraftig sidevind øger risikoen. Tjek speedometeret med korte blik, hold ekstra afstand, og planlæg en pause ved træthed. Fartblindhed mærkes især ved frakørsel, hvor almindelig vejfart kan føles langsom.\n\nPlanlæg frakørslen tidligt: Kom i højre vognbane i god afstand før frakørslen, og blink til højre i god tid. Kør ind på frakørselsbanen straks ved dens begyndelse. Undgå så vidt muligt at sænke farten på selve motorvejen. Tilpas den på frakørselsbanen til sving, udsyn og gældende grænser. Tjek speedometeret, for fartblindhed kan snyde. Trafik eller en akut fare kan selvfølgelig kræve tidligere opbremsning. En mistet frakørsel løses ved at fortsætte til den næste.\n\nMotortrafikvej er ikke altid adskilt: E 43 markerer motortrafikvej. Reglerne om adgang, til- og frakørsel, midterrabat, vending, bakning, standsning og havari gælder som på motorvej. Den almindelige hastighedsgrænse er dog 80 kilometer i timen og kan ved skiltning hæves til højst 100 kilometer i timen. Med registreringspligtigt påhængskøretøj er loftet stadig 80 kilometer i timen. Der er ofte ingen midterrabat, og der kan være modkørende samt lovlig krydsende trafik i kryds. Tilpas derfor udsyn, fart og placering til vejens faktiske udformning.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.16.4, pkt. 14-19; Færdselsloven §§ 15 og 18, stk. 2-3; Plan B 7.16.1, pkt. 1-2; 7.16.2, pkt. 1 a-j og 7.16.3, pkt. 44; Plan B 7.16.2, pkt. 1 i; 7.16.3, pkt. 44 og 48-52; 7.16.4, pkt. 22-26; Færdselsloven § 18, stk. 5 og § 41; Plan B 7.16.6, pkt. 1-5; Færdselsloven § 42, stk. 3-4, § 43, stk. 3 og § 48; BEK 425 § 27, E 43",
        "figmaIds": [
          "R8-50",
          "R8-47",
          "R8-48",
          "R8-51",
          "R8-56"
        ],
        "coverageParts": [
          {
            "title": "Løbende kørsel",
            "sourceLocator": "Plan B 7.16.4, pkt. 14-19; Færdselsloven §§ 15 og 18, stk. 2-3",
            "figmaIds": [
              "R8-50"
            ]
          },
          {
            "title": "Fartblindhed og ulykkesrisiko",
            "sourceLocator": "Plan B 7.16.1, pkt. 1-2; 7.16.2, pkt. 1 a-j og 7.16.3, pkt. 44",
            "figmaIds": [
              "R8-47",
              "R8-48"
            ]
          },
          {
            "title": "Planlæg frakørslen tidligt",
            "sourceLocator": "Plan B 7.16.2, pkt. 1 i; 7.16.3, pkt. 44 og 48-52; 7.16.4, pkt. 22-26; Færdselsloven § 18, stk. 5 og § 41",
            "figmaIds": [
              "R8-51"
            ]
          },
          {
            "title": "Motortrafikvej er ikke altid adskilt",
            "sourceLocator": "Plan B 7.16.6, pkt. 1-5; Færdselsloven § 42, stk. 3-4, § 43, stk. 3 og § 48; BEK 425 § 27, E 43",
            "figmaIds": [
              "R8-56"
            ]
          }
        ]
      },
      {
        "title": "Havari og forbud",
        "body": "På motorvej og dens til- og frakørselsveje må du ikke vende eller bakke. Kørsel over midterrabatten eller gennem dens åbninger er forbudt. Standsning og parkering må kun ske på anviste parkerings- eller rastepladser. Ved en nødtelefon må du standse for at tilkalde hjælp, så vidt muligt uden for kørebanen. Ved tvunget stop, for eksempel ved havari, skal bilen så vidt muligt væk fra kørebanen og snarest fjernes. Advar andre, og før personer sikkert væk fra trafikken.\n\nReparation efter havari: Reparation på motorvej eller motortrafikvej er kun tilladt, hvis den er nødvendig for at få bilen fjernet snarest muligt. Skal reparation eller fjernelse inddrage en del af kørebanen, skal politiet underrettes først. Politiet afgør, om reparationen må begynde. Ring 114 ved denne planlagte kontakt. Står hele bilen i nødsporet, og kan arbejdet udføres uden at inddrage kørebanen, kræves forhåndskontakten ikke. Er situationen akut farlig, ringer du 112. Lad aldrig placeringen i nødsporet være grund til at arbejde i vognbanen.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.16.5, pkt. 6-7 og 6.2.8; Færdselsloven §§ 46-47; Plan B 7.16.5, pkt. 8-10; Færdselsloven § 47, stk. 1-2 og § 48; Politiet, Service 114 (akut fare: 112)",
        "figmaIds": [
          "R8-53",
          "R8-54"
        ],
        "coverageParts": [
          {
            "title": "Havari og forbud",
            "sourceLocator": "Plan B 7.16.5, pkt. 6-7 og 6.2.8; Færdselsloven §§ 46-47",
            "figmaIds": [
              "R8-53"
            ]
          },
          {
            "title": "Reparation efter havari",
            "sourceLocator": "Plan B 7.16.5, pkt. 8-10; Færdselsloven § 47, stk. 1-2 og § 48; Politiet, Service 114 (akut fare: 112)",
            "figmaIds": [
              "R8-54"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du opdager sent, at din frakørsel begynder nu, men en bil ligger i blind vinkel til højre.",
      "action": "Fortsæt til næste frakørsel i stedet for at presse et sent baneskift igennem.",
      "why": "En omvej er ufarlig. Et brat sideskift ved høj fart er ikke.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.4 og 7.16.4"
    },
    "recall": {
      "prompt": "Hvad er accelerationsbanens vigtigste funktion?",
      "answer": "At give plads til farttilpasning, orientering og valg af et sikkert ophold før indkørsel."
    },
    "practicalNote": "Til- og frakørsel, afstand og baneskift øves fysisk med kørelæreren på motorvej eller en relevant motortrafikvej."
  },
  "letbane": {
    "sectionId": "letbane",
    "chapterId": "vejmanoevrer",
    "lead": "Letbanetog følger et bundet spor og kan ikke undvige din fejlplacering.",
    "cards": [
      {
        "title": "Lang bremselængde",
        "body": "Letbanetog har lang bremselængde og kan ikke styre uden om bilen. Tjek toget, sporet og sporets fortsatte forløb før krydsning, sving eller forbikørsel. Gå aldrig ud fra, at toget kan løse konflikten.\n\nFri passage på sporet: Letbanen kører på spor i eller ved vejen og kan ikke undvige. Bloker aldrig dens passage. Står du lovligt på sporet eller inden for to meter fra nærmeste skinne i vej eller på havneplads, må du ikke gå længere væk, end at du kan holde øje med sporet og straks flytte bilen, når et tog nærmer sig. Letbanen følger normalt områdets grænser og som udgangspunkt højst 80 kilometer i timen. På klart adskilte strækninger kan der fastsættes en højere grænse.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.21.2, pkt. 3 og 7.21.3, pkt. 3-4; Plan B 7.18.5, pkt. 7 og 7.21.3, pkt. 3; Færdselsloven § 29, stk. 1, nr. 11, § 31, stk. 1 og § 43 b",
        "figmaIds": [
          "R8-69"
        ],
        "coverageParts": [
          {
            "title": "Lang bremselængde",
            "sourceLocator": "Plan B 7.21.2, pkt. 3 og 7.21.3, pkt. 3-4",
            "figmaIds": []
          },
          {
            "title": "Fri passage på sporet",
            "sourceLocator": "Plan B 7.18.5, pkt. 7 og 7.21.3, pkt. 3; Færdselsloven § 29, stk. 1, nr. 11, § 31, stk. 1 og § 43 b",
            "figmaIds": [
              "R8-69"
            ]
          }
        ]
      },
      {
        "title": "Læs det rigtige signal",
        "body": "Følg hovedsignal og tavler for din egen kørselsretning. X 19 med hvide lys gælder for busser i rutekørsel, letbanekøretøjer og nulemissionsbiler, ikke automatisk din bil. V 43 markerer en bane for letbanekøretøjer.",
        "sourceIds": [
          "plan-b-1-1",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.21.3, pkt. 5-7; BEK 425, V 43/UB 11,3/X 19",
        "figmaIds": [
          "R8-69"
        ],
        "coverageParts": [
          {
            "title": "Læs det rigtige signal",
            "sourceLocator": "Plan B 7.21.3, pkt. 5-7; BEK 425, V 43/UB 11,3/X 19",
            "figmaIds": [
              "R8-69"
            ]
          }
        ]
      },
      {
        "title": "Undervisningsformen",
        "body": "Praktisk kørsel ved letbane er obligatorisk, når en lektion på mindst 45 minutter tillader turen til, ved og tilbage fra letbanen. Ellers skal de praktiske færdigheder undervises i teorilokalet. Emnet må ikke udelades.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 7.21, hovedmål før 7.21.1",
        "figmaIds": [],
        "coverageParts": [
          {
            "title": "Undervisningsformen",
            "sourceLocator": "Plan B 7.21, hovedmål før 7.21.1",
            "figmaIds": []
          }
        ]
      }
    ],
    "case": {
      "context": "Dit bilsignal viser rødt, mens et hvidt X 19-signal giver letbanetoget passage.",
      "action": "Stands ved din stoplinje og vent på signalet for bilens retning.",
      "why": "Det hvide signal gælder ikke automatisk din bil. Toget kan ikke undvige sporet eller bremse som en personbil, hvis du kører frem.",
      "sourceIds": [
        "plan-b-1-1",
        "afmaerkning"
      ],
      "sourceLocator": "Plan B 7.21.3, pkt. 7"
    },
    "recall": {
      "prompt": "Hvorfor må du ikke handle efter letbanens hvide signal?",
      "answer": "Fordi signalet gælder bestemte køretøjer. Du skal følge signalet og afmærkningen for din egen kørselsretning."
    },
    "practicalNote": "Kørsel ved letbane er fysisk undervisning, når 45-minuttersbetingelsen kan opfyldes. Ellers underviser kørelæreren i færdighederne i teorilokalet."
  },
  "standsning-parkering": {
    "sectionId": "standsning-parkering",
    "chapterId": "vejmanoevrer",
    "lead": "Parkering starter med at skelne mellem opholdets formål og stedets konkrete forbud.",
    "cards": [
      {
        "title": "Standsning eller parkering",
        "body": "Parkering er enhver hensætning. Standsning under tre minutter, nødvendig af- og påstigning og aktiv af- og pålæsning regnes ikke som parkering. Et standsningsforbud er derfor bredere og rammer også korte frivillige ophold.\n\nSteder hvor parkering er forbudt: Du må ikke parkere nærmere end 30 meter fra en jernbaneoverkørsel, ud for en ejendoms ind- eller udkørsel eller sådan, at adgangen bliver væsentligt vanskeligere. På en hovedvej uden for tættere bebygget område er parkering forbudt på kørebanen. Det gælder også ved siden af et køretøj i vejkanten, bortset fra tohjulet cykel, tohjulet knallert og tohjulet motorcykel uden sidevogn. Korte ophold og aktiv af- eller påstigning eller læsning kan stadig være standsning, men kun hvor standsning er lovlig og uden fare eller ulempe.\n\nTider, tavler og gule linjer: På tidsundertavler gælder sorte eller hvide tal hverdage undtagen lørdag. Tal i parentes gælder lørdage, og røde tal gælder søn- og helligdage. E 33 viser tilladt parkering med de anførte begrænsninger. E 31 Busholdeplads og E 32 Taxiholdeplads betyder, at almindelige biler hverken må standse eller parkere der. C 61 Standsning forbudt og C 62 Parkering forbudt gælder i tavlens vejside. En gul ubrudt kantstens- eller kantlinje T 61 forbyder standsning, og en gul punkteret T 62 forbyder parkering.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning"
        ],
        "sourceLocator": "Plan B 7.18.5, definitioner; Færdselsloven § 2; Plan B 7.18.3, pkt. 34-38; Færdselsloven § 2, nr. 18, § 28, stk. 1 og § 29, stk. 3; Plan B 7.18.3, pkt. 1-2, 6-10 og 13-16; BEK 425 §§ 9, 19, 27 og 60, U 3/C 61/C 62/E 31/E 32/E 33/T 61/T 62",
        "figmaIds": [
          "R8-60",
          "R8-63",
          "R8-64",
          "R8-65",
          "R8-66"
        ],
        "coverageParts": [
          {
            "title": "Standsning eller parkering",
            "sourceLocator": "Plan B 7.18.5, definitioner; Færdselsloven § 2",
            "figmaIds": [
              "R8-60"
            ]
          },
          {
            "title": "Steder hvor parkering er forbudt",
            "sourceLocator": "Plan B 7.18.3, pkt. 34-38; Færdselsloven § 2, nr. 18, § 28, stk. 1 og § 29, stk. 3",
            "figmaIds": [
              "R8-63"
            ]
          },
          {
            "title": "Tider, tavler og gule linjer",
            "sourceLocator": "Plan B 7.18.3, pkt. 1-2, 6-10 og 13-16; BEK 425 §§ 9, 19, 27 og 60, U 3/C 61/C 62/E 31/E 32/E 33/T 61/T 62",
            "figmaIds": [
              "R8-64",
              "R8-65",
              "R8-66"
            ]
          }
        ]
      },
      {
        "title": "Kryds og fodgængerfelt",
        "body": "Du må som udgangspunkt hverken standse eller parkere i et kryds eller nærmere end 10 meter fra den tværgående kørebanes nærmeste kant. Hvor cykelsti og kørebane mødes, måles fra cykelstiens kant. I et fodgængerfelt og fem meter foran er det også forbudt. Ved udkørsel fra en cykelsti langs kørebanen gælder forbuddet ud for og fem meter før udkørslen. Ved en tværgående cykelsti gælder fem meter på begge sider. Følg eventuel lovlig afmærkning på stedet.\n\nVejens side og udsyn: Hold i højre side i færdselsretningen. Venstre side må bruges på en mindre befærdet eller ensrettet vej. Bilen skal stå i længderetningen ved kørebanens yderkant eller om muligt helt udenfor. Standsning og parkering er også forbudt på bro over motorvej, i viadukt eller tunnel, på eller nær en bakketop, i eller ved et uoverskueligt sving og i krybespor. Du må heller ikke dække tavler eller signaler eller hindre letbanen.\n\nSpærrelinjer og busstoppested: Du må ikke standse eller parkere på en strækning før kryds, hvor spærrelinjer opdeler kørebanen i baner, eller inden for fem meter før strækningens begyndelse. Ved siden af en spærrelinje skal der være mindst tre meter mellem bilen og linjen. Dette forbud gælder dog ikke, hvis en punkteret linje ligger imellem. Ved busstoppested gælder forbuddet på den afmærkede strækning. Uden sådan afmærkning gælder det 12 meter på hver side af skiltet.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 7.18.3, pkt. 21-23; Færdselsloven § 29, stk. 1, nr. 1-2 og § 92, stk. 1; Plan B 7.18.3, pkt. 19 og 26-32; 7.18.5, pkt. 3; Færdselsloven § 28, stk. 2 og § 29, stk. 1, nr. 4-6, 9 og 11; Plan B 7.18.3, pkt. 24-25 og 33; Færdselsloven § 29, stk. 1, nr. 7-8 og stk. 2",
        "figmaIds": [
          "R8-61",
          "R8-67",
          "R8-62"
        ],
        "coverageParts": [
          {
            "title": "Kryds og fodgængerfelt",
            "sourceLocator": "Plan B 7.18.3, pkt. 21-23; Færdselsloven § 29, stk. 1, nr. 1-2 og § 92, stk. 1",
            "figmaIds": [
              "R8-61"
            ]
          },
          {
            "title": "Vejens side og udsyn",
            "sourceLocator": "Plan B 7.18.3, pkt. 19 og 26-32; 7.18.5, pkt. 3; Færdselsloven § 28, stk. 2 og § 29, stk. 1, nr. 4-6, 9 og 11",
            "figmaIds": [
              "R8-61",
              "R8-67"
            ]
          },
          {
            "title": "Spærrelinjer og busstoppested",
            "sourceLocator": "Plan B 7.18.3, pkt. 24-25 og 33; Færdselsloven § 29, stk. 1, nr. 7-8 og stk. 2",
            "figmaIds": [
              "R8-62"
            ]
          }
        ]
      },
      {
        "title": "Sti, fortov og reserveret plads",
        "body": "Standsning og parkering er forbudt på cykelsti, gangsti, fortov, midterrabat, skillerabat og helleanlæg. Uden for tættere bebygget område må et køretøj på højst 3.500 kilogram i tilladt totalvægt dog stå delvist på fortov eller skillerabat. Lovlig lokal afmærkning kan også have betydning. En handicapbås kræver gyldigt parkeringskort. Læs undertavlens tider og pile. En plads kan være reserveret eller tidsbegrænset.\n\nSikr bilen før du går: Parkér ved yderkanten eller om muligt uden for kørebanen, og tjek, at placeringen er lovlig. Aktivér parkeringsbremsen, sluk motoren, vælg eventuelt gear eller parkeringsstilling, fjern nøglen og aktivér den påbudte tyverisikring. Lås bilen. Sluk kørelyset, men behold det parkeringslys, som stedet og lygtetændingstiden kræver. Se i spejl og drej hovedet efter cyklister og andre, før du åbner døren. Vent, til udstigning kan ske uden fare eller unødig ulempe.\n\nParkeringslys langs vejen: I lygtetændingstiden skal en standset eller parkeret bil som udgangspunkt have positionslys, baglygter og nummerpladelys tændt. Ved parkering langs vejkanten i tættere bebygget område må en bil uden tilkoblet køretøj nøjes med positionslys og baglygte mod vejens midte, hvis bilen højst er seks meter lang og to meter bred. Lys kræves dog ikke, når vejen er så godt oplyst, at bilen ses tydeligt på tilstrækkelig afstand, eller på en parkeringsplads eller et andet afmærket parkeringsområde.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026",
          "afmaerkning",
          "handicapkort"
        ],
        "sourceLocator": "Plan B 7.18.3; Færdselsloven § 28, stk. 3 og § 92; BEK 99/2024; Plan B 7.18.3, pkt. 45; 7.18.4, pkt. 6-7 og 7.18.5, pkt. 3-5; Færdselsloven § 28, stk. 2 og 4-5 samt §§ 35-36; Plan B 7.18.5, pkt. 8; Færdselsloven § 35, stk. 1 og 4 samt § 36, stk. 1",
        "figmaIds": [
          "R8-61",
          "R8-67",
          "R8-68"
        ],
        "coverageParts": [
          {
            "title": "Sti, fortov og reserveret plads",
            "sourceLocator": "Plan B 7.18.3; Færdselsloven § 28, stk. 3 og § 92; BEK 99/2024",
            "figmaIds": [
              "R8-61"
            ]
          },
          {
            "title": "Sikr bilen før du går",
            "sourceLocator": "Plan B 7.18.3, pkt. 45; 7.18.4, pkt. 6-7 og 7.18.5, pkt. 3-5; Færdselsloven § 28, stk. 2 og 4-5 samt §§ 35-36",
            "figmaIds": [
              "R8-67"
            ]
          },
          {
            "title": "Parkeringslys langs vejen",
            "sourceLocator": "Plan B 7.18.5, pkt. 8; Færdselsloven § 35, stk. 1 og 4 samt § 36, stk. 1",
            "figmaIds": [
              "R8-68"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du vil sætte en passager af fire meter før et fodgængerfelt og regner med at holde under ét minut.",
      "action": "Find et andet sted mindst fem meter før feltet eller efter det, hvis andre regler tillader det.",
      "why": "Det er standsning, og standsningsforbuddet gælder uanset varigheden.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Plan B 7.18.5; Færdselsloven § 29"
    },
    "recall": {
      "prompt": "Hvorfor gør et ophold under tre minutter ikke altid stedet lovligt?",
      "answer": "Det skelner kun standsning fra parkering. Steder med standsningsforbud er stadig ulovlige."
    },
    "practicalNote": "Lovlig placering, orientering og sikring af bilen øves fysisk med kørelæreren. Afstande skal bedømmes på stedet."
  },
  "energi-miljoe": {
    "sectionId": "energi-miljoe",
    "chapterId": "risiko-teknik",
    "lead": "Energirigtig kørsel virker bedst, når du forudser trafikken og aldrig sparer på sikkerheden.",
    "cards": [
      {
        "title": "Se langt frem",
        "body": "Forudseende kørsel begrænser unødvendig acceleration og bremsning. Hold afstand, slip speederen tidligt, og hold en jævn fart, når trafikken tillader det. Det sænker forbruget og giver mere tid til at reagere.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 1.2.6"
      },
      {
        "title": "Bilens modstand",
        "body": "For lavt dæktryk, unødig last og tagudstyr øger rulle- og luftmodstanden. Tjek dæktrykket efter bilens anvisning, og fjern udstyr, du ikke bruger. Spar ikke energi med ulovligt eller usikkert dæktryk.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 1.2.6 og 9.1.2"
      },
      {
        "title": "Sikkerhed først",
        "body": "Undlad aldrig nødvendig acceleration ved indkørsel eller kraftig bremsning, når der er fare på spil. Miljøkørsel handler om at undgå unødige ændringer, ikke om at gøre nødvendige manøvrer langsomme eller tøvende.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 1.2.6, energi- og miljørigtig kørsel under hensyn til sikkerhed"
      }
    ],
    "case": {
      "context": "Du nærmer dig rødt lys med god afstand, og ingen kører tæt bag dig.",
      "action": "Slip speederen tidligt, og brems jævnt op mod en kontrolleret standsning.",
      "why": "Du undgår unødig energiforbrug og bevarer overblik uden at ofre sikkerhed. Skifter signalet, vurderer du stadig situationen i stedet for at accelerere automatisk.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 1.2.6"
    },
    "recall": {
      "prompt": "Hvad adskiller energirigtig kørsel fra langsom tøven?",
      "answer": "Den forudser trafikken og undgår unødige ændringer, men udfører nødvendige accelerationer og bremsninger sikkert og beslutsomt."
    },
    "practicalNote": null
  },
  "fart-energi": {
    "sectionId": "fart-energi",
    "chapterId": "risiko-teknik",
    "lead": "Mere fart giver mindre tid til at reagere og langt mere energi, der skal bremses væk.",
    "cards": [
      {
        "title": "Standselængden",
        "body": "Standselængden består af reaktionsstrækning og bremselængde. Højere fart øger begge dele markant. Bilen kører længere, mens du reagerer, og bremserne skal fjerne mere bevægelsesenergi. Distraktion forlænger den første del yderligere.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 4.1.2 og 9.2.3, pkt. 1 og 10"
      },
      {
        "title": "Firedoblet bremselængde",
        "body": "Fordobler du farten under sammenlignelige forhold, bliver bremselængden omtrent firedoblet. Derfor kan en lille fartreduktion før en kurve eller ved synlig risiko give en stor ekstra sikkerhedsmargin.\n\nLidt mere fart, markant større risiko: Ved mere end 30 kilometer i timen kan en hastighedsforøgelse på 10 % øge risikoen for en dødsulykke med op til 45 %. Det er et undervisningstal om risiko, ikke en beregning af en bestemt tur.\n\n50 eller 60 kilometer i timen: Planens eksempel sammenligner to biler, der bremser fra 50 og fra 60 kilometer i timen. Bilen fra 60 har stadig cirka 44 kilometer i timen der, hvor bilen fra 50 er standset. Det er et konkret eksempel, ikke en generel beregning for alle biler. Den virkelige restfart afhænger blandt andet af reaktion, vejgreb og selve opbremsningen.\n\nFodgængere ved påkørsel: Planens eksempler viser, hvor alvorligt selv en mindre fartforskel er for en fodgænger. Ved en påkørsel med 65 kilometer i timen dør cirka 2 ud af 10. Ved 75 kilometer i timen dør cirka 4 ud af 10, og ved 90 kilometer i timen cirka 8 ud af 10.\n\nHvor fartulykker rammer hårdt: De alvorligste ulykker, hvor farten spiller en væsentlig rolle, sker i landområder. Høj fart er også et særligt problem på ture til og fra fest i weekenden, når flere unge jævnaldrende sidder i bilen.\n\nKlip for fart: Overskrider du den tilladte hastighed med mere end 30 %, er det et klipforhold, når det ikke i sig selv medfører frakendelse. Grove overskridelser har egne frakendelsesgrænser. Gentagne klip kan føre til frakendelse, eller for en ny fører inden for de første tre år til kørselsforbud.\n\nGrov fartoverskridelse: Mere end 60 % over grænsen, eller 160 kilometer i timen eller mere, udløser som udgangspunkt betinget frakendelse. Ved en midlertidig grænse på grund af vejarbejde eller tilsvarende gælder grænsen allerede ved mere end 40 % overskridelse. Sker det i de første tre år, efter du første gang fik førerret, træder kørselsforbud i stedet for betinget frakendelse.\n\nEkstrem hastighed og følger: Kører du 200 kilometer i timen eller mere, eller mere end 100 kilometer i timen og samtidig mere end 100 % over grænsen, er det omfattet af reglerne om vanvidskørsel. Loven fastsætter fængselsstraf og ubetinget frakendelse af førerretten i mindst tre år. Bilen skal som hovedregel konfiskeres efter de lovbestemte betingelser. For en anden ejers bil gælder blandt andet en proportionalitetsundtagelse.\n\nSig fra, når farten er for høj: Hold hastighedsgrænsen, sæt farten længere ned, når forholdene kræver det, og lad dig ikke presse til at overskride den. Som passager bør du sige til føreren, hvis grænsen overskrides.\n\nBevægelsesenergi: Fordobles bilens vægt ved samme fart, fordobles bevægelsesenergien. Fordobles farten ved samme vægt, firedobles energien. Ved bremsning bliver energien især til varme i bremserne. Ved en kollision kan den blive til skader på mennesker og bil.\n\nKraften i et sving: Fordobles farten i det samme sving, bliver den sideværts kraft fire gange så stor. Halveres svingets radius ved samme fart, fordobles kraften. En højt opbygget bil, for eksempel med tagboks, har større risiko for at vælte i kurver ved for høj fart.\n\nSmå farttrin, stor forskel: Bremselængden bliver næsten dobbelt så stor fra cirka 30 til 40 kilometer i timen, fra 60 til 80 kilometer i timen og fra 80 til 110 kilometer i timen, når de øvrige forhold er ens. Ned ad bakke bliver bremselængden også længere.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Plan B 8.1.3 og 9.2.1-9.2.3, pkt. 5; Plan B 8.1.3, pkt. 1; Plan B 8.1.3, pkt. 3; Plan B 8.1.3, pkt. 5 og 8; Plan B 8.1.3, pkt. 4 og 9; Plan B 8.1.3, pkt. 11-12; færdselsloven § 125, stk. 2, nr. 5, og stk. 3; § 127; Plan B 8.1.3, pkt. 13; færdselsloven § 125, stk. 1, nr. 3, og § 127; Plan B 8.1.3, pkt. 14-15; færdselsloven § 118, stk. 13, nr. 2-3, § 126, stk. 1, nr. 10-11, § 128, stk. 2, og § 133 a, stk. 2; Plan B 8.1.3, pkt. 16 a-d; Plan B 9.2.1, pkt. 1-4; Plan B 9.2.2, pkt. 1-4; Plan B 9.2.3, pkt. 4-5 og 7",
        "figmaIds": [
          "R9-1",
          "R9-2",
          "R9-3",
          "R9-4",
          "R9-5",
          "R9-6",
          "R9-7",
          "R9-8",
          "R9-17",
          "R9-18",
          "R9-20"
        ],
        "coverageParts": [
          {
            "title": "Firedoblet bremselængde",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.3 og 9.2.1-9.2.3, pkt. 5",
            "figmaIds": []
          },
          {
            "title": "Lidt mere fart, markant større risiko",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 1",
            "figmaIds": [
              "R9-1"
            ]
          },
          {
            "title": "50 eller 60 km/t",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 3",
            "figmaIds": [
              "R9-2"
            ]
          },
          {
            "title": "Fodgængere ved påkørsel",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 5 og 8",
            "figmaIds": [
              "R9-3"
            ]
          },
          {
            "title": "Hvor fartulykker rammer hårdt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 4 og 9",
            "figmaIds": [
              "R9-4"
            ]
          },
          {
            "title": "Klip for fart",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 11-12; færdselsloven § 125, stk. 2, nr. 5, og stk. 3; § 127",
            "figmaIds": [
              "R9-5"
            ]
          },
          {
            "title": "Grov fartoverskridelse",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 13; færdselsloven § 125, stk. 1, nr. 3, og § 127",
            "figmaIds": [
              "R9-6"
            ]
          },
          {
            "title": "Ekstrem hastighed og følger",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 14-15; færdselsloven § 118, stk. 13, nr. 2-3, § 126, stk. 1, nr. 10-11, § 128, stk. 2, og § 133 a, stk. 2",
            "figmaIds": [
              "R9-7"
            ]
          },
          {
            "title": "Sig fra over for for høj fart",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.3, pkt. 16 a-d",
            "figmaIds": [
              "R9-8"
            ]
          },
          {
            "title": "Bevægelsesenergi",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.1, pkt. 1-4",
            "figmaIds": [
              "R9-17"
            ]
          },
          {
            "title": "Kraften i et sving",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.2, pkt. 1-4",
            "figmaIds": [
              "R9-18"
            ]
          },
          {
            "title": "Små farttrin, stor forskel",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.3, pkt. 4-5 og 7",
            "figmaIds": [
              "R9-20"
            ]
          }
        ]
      },
      {
        "title": "Føre og bakke",
        "body": "Våd asfalt, grus, sne, is og nedkørsel øger bremselængden. Tilpas farten før underlaget eller bakken, og skab større afstand. ABS hjælper med hjulenes rotation, men ophæver ikke den begrænsede friktion.\n\nBremselængder fra 60 kilometer i timen: På vandret, almindelig vej er bremselængden omtrent 50 meter ved ganske blød bremsning, 30 meter ved ret kraftig, 20 meter ved meget hård og 17 meter ved katastrofebremsning. Det er undervisningseksempler under angivne forhold, ikke en garanti for enhver bil og vej.\n\nSamme bremselængde på glat føre: For at holde omtrent samme bremselængde som cirka 35 meter fra 80 kilometer i timen på vandret, almindelig vej, skal farten ned til omkring 60 kilometer i timen på våd asfalt eller grus, 40 på fast sne og 30 på isglat vej. Tallene forudsætter bremsning uden blokerede hjul. Det er planens omtrentlige modeltal under de nævnte forudsætninger. Virkeligt sne- og isføre kan give langt mindre vejgreb. Tallene giver hverken en sikker fart eller garanti for en bestemt bremselængde.\n\nKontroltal for lovlige bremser: Planen angiver, at en driftsbremse i lovlig stand ved 30 kilometer i timen højst giver cirka 5,5 meter bremselængde for en almindelig personbil og 7 meter for en varebil på højst 3.500 kilogram totalvægt. Med en parkeringsbremse i lovlig stand er tallet højst 20 meter ved 30 kilometer i timen.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.2.3, pkt. 6-10 og 9.2.4; Plan B 9.2.3, pkt. 1-3; Plan B 9.2.3, pkt. 6; Plan B 9.2.3, pkt. 8-9",
        "figmaIds": [
          "R9-19",
          "R9-21",
          "R9-22"
        ],
        "coverageParts": [
          {
            "title": "Føre og bakke",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.3, pkt. 6-10 og 9.2.4",
            "figmaIds": []
          },
          {
            "title": "Bremselængder fra 60 km/t",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.3, pkt. 1-3",
            "figmaIds": [
              "R9-19"
            ]
          },
          {
            "title": "Samme bremselængde på glat føre",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.3, pkt. 6",
            "figmaIds": [
              "R9-21"
            ]
          },
          {
            "title": "Kontroltal for lovlige bremser",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.3, pkt. 8-9",
            "figmaIds": [
              "R9-22"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Regnen begynder på en nedadgående landevej, og du er kommet tættere på bilen foran.",
      "action": "Slip speederen, øg afstanden gradvist og undgå en brat korrektion.",
      "why": "Både vådt føre og nedkørsel kan forlænge bremsningen. Større afstand giver tid til en jævn reaktion, hvis bilen foran pludselig sænker farten.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 9.2.3, pkt. 6-10"
    },
    "recall": {
      "prompt": "Hvorfor bliver en lille fartreduktion mere værdifuld end tallet antyder?",
      "answer": "Fordi bremselængde og bevægelsesenergi vokser hurtigere end farten. Fordobles farten, bliver bremselængden omtrent fire gange så stor."
    },
    "practicalNote": null
  },
  "bremse-greb": {
    "sectionId": "bremse-greb",
    "chapterId": "risiko-teknik",
    "lead": "Dækkenes vejgreb er en begrænset ressource, som bremsning og styring skal dele.",
    "cards": [
      {
        "title": "Vejgreb ved bremsning og sving",
        "body": "Dækket kan kun overføre en begrænset samlet kraft. Hård bremsning og kraftig styring samtidig kan overskride grebet, især på glat vej. Sænk derfor farten før kurven, og styr jævnt.\n\nVejgreb til tre handlinger: Vejgreb er kontakten mellem dæk og vej. Accelerationen, bremsningen og styringen afhænger alle af grebet. På våd eller fedtet vej, i sne, sand og på glat føre mindskes grebet markant. Tilpas derfor både fart og betjening.\n\nNår vejgrebet er forskelligt: Skarp ratdrejning på glat vej kan få bilen til at fortsætte uden at følge rattet. Hård bremsning eller acceleration midt i et sving kan også koste kursen. Bremses det ene hjulpar på almindelig vej og det andet på glat vej, kan bilen trække kraftigt skævt, selv om den har ABS.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.1.1 og 9.2.4; Plan B 9.1.1, pkt. 1-3; Plan B 9.2.4, pkt. 6-8",
        "figmaIds": [
          "R9-15",
          "R9-25"
        ],
        "coverageParts": [
          {
            "title": "Vejgreb ved bremsning og sving",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.1.1 og 9.2.4",
            "figmaIds": []
          },
          {
            "title": "Vejgreb til tre handlinger",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.1.1, pkt. 1-3",
            "figmaIds": [
              "R9-15"
            ]
          },
          {
            "title": "Når vejgrebet er forskelligt",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.4, pkt. 6-8",
            "figmaIds": [
              "R9-25"
            ]
          }
        ]
      },
      {
        "title": "ABS ved hård bremsning",
        "body": "I en bil med ABS skal du ved maksimal bremsning træde bremsepedalen helt ned og holde den nede. Vibrationer i pedalen kan være systemets regulering. ABS hjælper med styrbarheden, men skaber ikke bedre vejgreb.\n\nUden ABS på glat vej: Uden ABS skal du dosere trykket på pedalen, så hjulene bliver ved med at rotere. På glat vej begynder du med let tryk. Blokerede hjul giver længere bremselængde end hjul, der holdes i rotation, og de kan tage muligheden for at styre.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.2.4, pkt. 4-5 og 11-14; Plan B 9.2.4, pkt. 1-5; 9.3.3",
        "figmaIds": [
          "R9-24"
        ],
        "coverageParts": [
          {
            "title": "ABS ved hård bremsning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.4, pkt. 4-5 og 11-14",
            "figmaIds": []
          },
          {
            "title": "Uden ABS på glat vej",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.4, pkt. 1-5; 9.3.3",
            "figmaIds": [
              "R9-24"
            ]
          }
        ]
      },
      {
        "title": "Dæk og belæsning",
        "body": "Dæktype, dæktryk, slid og last påvirker vejgreb og bilens reaktion. Tung eller højt placeret last ændrer stabiliteten. Tjek bilen og sænk farten, før du regner med, at elektroniske systemer kan rette en fysisk ubalance.\n\nLast, dæk og akvaplaning: Meget last i bilens bagende øger trykket bagtil og letter forhjulene. Det kan give overstyring, ringere styring og større følsomhed over for sidevind. Forkert placeret gods eller gods i tagboks hæver eller flytter tyngdepunktet og øger risikoen for væltning. Både for højt og for lavt dæktryk forringer kontakten med vejen. Slidt mønster svækker grebet i vådt føre. Akvaplaning kan opstå i kraftig regn eller i vandpytter, selv med nye dæk og ved forholdsvis lav fart.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.1.1-9.1.2; Plan B 9.1.2, pkt. 1-5",
        "figmaIds": [
          "R9-16"
        ],
        "coverageParts": [
          {
            "title": "Dæk og belæsning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.1.1-9.1.2",
            "figmaIds": []
          },
          {
            "title": "Last, dæk og akvaplaning",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.1.2, pkt. 1-5",
            "figmaIds": [
              "R9-16"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du kommer for hurtigt ind i en våd kurve og overvejer både at dreje kraftigt og bremse hårdt.",
      "action": "Styr roligt, og sænk farten kontrolleret, så dækkene ikke overbelastes.",
      "why": "Samtidig maksimal styring og bremsning kan overskride det begrænsede vejgreb, især på en våd flade. Lavere fart før kurven ville have givet mere reserve.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 9.2.4"
    },
    "recall": {
      "prompt": "Hvad betyder det, at bremsning og styring deler vejgrebet?",
      "answer": "Jo mere kraft dækkene bruger i én retning, desto mindre reserve er der til den anden."
    },
    "practicalNote": "Maksimal bremsning og forskelle i vejgreb øves på et godkendt køreteknisk anlæg med kørelæreren."
  },
  "udskridning": {
    "sectionId": "udskridning",
    "chapterId": "risiko-teknik",
    "lead": "Den vigtigste udskridningsmanøvre sker før udskridningen: korrekt fart før kurven eller hindringen.",
    "cards": [
      {
        "title": "Forebyg først",
        "body": "For høj indgangsfart, brat styring og glat føre øger risikoen for tab af vejgreb. Sænk farten på den lige strækning før kurven. Når bilen allerede skrider, har du færre og mere følsomme muligheder.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.4.1"
      },
      {
        "title": "Undvigelse kræver ro",
        "body": "Ved en pludselig hindring kan både bremsning og undvigelse være nødvendig. Se mod den sikre vej, undgå unødigt voldsomme ratbevægelser og tilpas handlingen til grebet. En panikbevægelse kan skabe en ny udskridning.\n\nStyring med blokerede hjul: Ved en hindring, som du ikke kan nå at standse for, kan du skulle bremse og styre forbi med rolige ratbevægelser. I en bil uden ABS må hjulene ikke holdes blokerede: Når de ikke roterer, kan bilen ikke følge din styring som tilsigtet. Tilpas manøvren til vejgrebet.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.3.2-9.3.3; Plan B 9.2.4, pkt. 1-3; 9.3.3, pkt. 1-2",
        "figmaIds": [
          "R9-27"
        ],
        "coverageParts": [
          {
            "title": "Undvigelse kræver ro",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.3.2-9.3.3",
            "figmaIds": []
          },
          {
            "title": "Styring med blokerede hjul",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9.2.4, pkt. 1-3; 9.3.3, pkt. 1-2",
            "figmaIds": [
              "R9-27"
            ]
          }
        ]
      },
      {
        "title": "Øv køreteknik i praksis",
        "body": "Planen kræver øvelser på almindeligt og glat underlag, så du mærker forskellen i fart, bremsning og styring. En forklaring kan forberede rækkefølgen, men den kan ikke give den fysiske erfaring med bilens reaktion.\n\nFart på det køretekniske anlæg: Øvelser på anlægget bør som hovedregel ikke køres ved mere end 70 kilometer i timen, og flere øvelser kræver lavere fart. Formålet er at mærke, hvor meget farten betyder for en sikker afværgemanøvre, ikke at øve hurtig kørsel.",
        "sourceIds": [
          "plan-b-1-1",
          "udd-731"
        ],
        "sourceLocator": "Plan B 9.2.4 og 9.3-9.4; BEK 731 om køreteknisk anlæg; Plan B 9, indledning under Hastighed; 9.3.3",
        "figmaIds": [
          "R9-29"
        ],
        "coverageParts": [
          {
            "title": "Øv køreteknik i praksis",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731"
            ],
            "sourceLocator": "Plan B 9.2.4 og 9.3-9.4; BEK 731 om køreteknisk anlæg",
            "figmaIds": []
          },
          {
            "title": "Fart på det køretekniske anlæg",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 9, indledning under Hastighed; 9.3.3",
            "figmaIds": [
              "R9-29"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "På køreteknisk anlæg mærker du, at bilen begynder at skride ud i en glat kurve.",
      "action": "Følg kørelærerens instruktion, undgå panikbevægelser og genvind roligt vejgreb og kurs.",
      "why": "Bratte input kan bruge det sidste greb og forværre udskridningen. Øvelsen skal give fysisk erfaring under kontrollerede forhold, som en tekstforklaring ikke kan erstatte.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 9.4.1"
    },
    "recall": {
      "prompt": "Hvorfor er farttilpasning før kurven vigtigere end en redningsmanøvre i kurven?",
      "answer": "Fordi lavere indgangsfart bevarer vejgreb og handlemuligheder, mens en aktiv udskridning giver meget mindre reserve."
    },
    "practicalNote": "Udskridning og undvigelse må kun øves som den lovpligtige fysiske undervisning på køreteknisk anlæg med kørelæreren."
  },
  "hoej-vejkant": {
    "sectionId": "hoej-vejkant",
    "chapterId": "risiko-teknik",
    "lead": "Er hjulene kommet ud over en høj kant, er en langsom genopretning sikrere end et hurtigt ryk tilbage.",
    "cards": [
      {
        "title": "Undgå pludselige ratbevægelser",
        "body": "Et kraftigt ratudslag tilbage mod vejen ved høj fart kan få hjulene til pludselig at gribe kanten og sende bilen ukontrolleret over kørebanen. Modstå derfor refleksen til straks at tvinge bilen op.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.5.1, pkt. 1-2"
      },
      {
        "title": "Stabiliser og sænk farten",
        "body": "Styr roligt lige frem langs kanten, og brems forsigtigt. Målet er først at stabilisere bilen og sænke farten, ikke at komme tilbage med det samme. Tjek samtidig den øvrige trafik, hvis det sker i virkeligheden.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.5.1, pkt. 4"
      },
      {
        "title": "Tilbage ved lav fart",
        "body": "Styr først kontrolleret op over kanten, når farten er så lav, at det kan ske uden risiko. Planen lader dig prøve forløbet flere gange, om muligt med kanten både til højre og venstre.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 9.5.1, pkt. 3-6"
      }
    ],
    "case": {
      "context": "På anlægget kommer højre hjul over kanten ved for høj fart.",
      "action": "Hold retningen langs kanten, brems forsigtigt og styr først tilbage ved lav fart efter instruktion.",
      "why": "Et brat ratudslag kan udløse tab af kontrol på tværs af banen.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 9.5.1, pkt. 3-5"
    },
    "recall": {
      "prompt": "Hvad skal være opnået, før du styrer tilbage over kanten?",
      "answer": "Bilen skal være stabil, og hastigheden så lav, at tilbageføringen kan ske kontrolleret uden risiko."
    },
    "practicalNote": "Øvelsen kræver undervisning på et køreteknisk anlæg. Prøv den aldrig selv på offentlig vej."
  },
  "sele-ansvar": {
    "sectionId": "sele-ansvar",
    "chapterId": "risiko-teknik",
    "lead": "Selen virker på alle ture, og dit ansvar bliver større, når en passager er et barn.",
    "cards": [
      {
        "title": "Brug sele også på korte ture",
        "body": "Sikkerhedssele begrænser kroppens bevægelse ved opbremsning og sammenstød. Lav fart eller korte afstande gør ikke kroppen vægtløs. Brug selen korrekt, og sørg for, at den ligger tæt uden vrid over kroppens stærke områder.\n\nUdslynget af bilen: Risikoen for at blive dræbt er 5 til 10 gange større, hvis du bliver kastet ud af bilen ved en ulykke, end hvis du bliver inde i den. Selen hjælper med at holde dig på plads.\n\nSelen og overlevelse: Ifølge planens tal øger selen chancen for at overleve en ulykke med cirka 50 % på forsædet og cirka 25 % på bagsædet. Brug den også på korte ture og ved lav fart.\n\nKræfter ved sammenstød: Planens eksempel: Vejer du 75 kilogram og rammer en mur ved 50 kilometer i timen, svarer belastningen til cirka 1,5 ton. Selv ved under 10 kilometer i timen kan du ikke regne med at holde dig fast uden sele.\n\nAirbag og sele sammen: En airbag er tænkt som et supplement til sikkerhedsselen. Uden sele kan den være livsfarlig, fordi kroppen ikke holdes i den stilling, airbaggen er beregnet til.\n\nUnge og rulleulykker: Bilister på 18 til 24 år er oftere end andre indblandet i ulykker, hvor bilen ruller rundt. Risikoen for at blive kastet ud er stor, og selen beskytter særlig godt i disse ulykker.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 8.1.4; Plan B 8.1.4, pkt. 1 og 6; Plan B 8.1.4, pkt. 2 og 4; Plan B 8.1.4, pkt. 3 og 10; Plan B 8.1.4, pkt. 8; Plan B 8.1.4, pkt. 7",
        "figmaIds": [
          "R9-9",
          "R9-10",
          "R9-11",
          "R9-12",
          "R9-13"
        ],
        "coverageParts": [
          {
            "title": "Brug sele også på korte ture",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.4",
            "figmaIds": []
          },
          {
            "title": "Udslynget af bilen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.4, pkt. 1 og 6",
            "figmaIds": [
              "R9-9"
            ]
          },
          {
            "title": "Selen og overlevelse",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.4, pkt. 2 og 4",
            "figmaIds": [
              "R9-10"
            ]
          },
          {
            "title": "Kræfter ved sammenstød",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.4, pkt. 3 og 10",
            "figmaIds": [
              "R9-11"
            ]
          },
          {
            "title": "Airbag og sele sammen",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.4, pkt. 8",
            "figmaIds": [
              "R9-12"
            ]
          },
          {
            "title": "Unge og rulleulykker",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 8.1.4, pkt. 7",
            "figmaIds": [
              "R9-13"
            ]
          }
        ]
      },
      {
        "title": "Børn under 135 centimeter",
        "body": "Børn under 135 centimeter skal som hovedregel bruge godkendt sikkerhedsudstyr, der passer til højde og vægt. Udstyret skal monteres efter anvisningen. En løs eller forkert placeret sele kan ikke erstattes af en voksens hånd.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Færdselsloven § 80 a, stk. 1 og 6; Plan B 6.2.7"
      },
      {
        "title": "Dit ansvar",
        "body": "Du har ansvaret for, at passagerer under 15 år bruger sele eller andet krævet sikkerhedsudstyr. Tjek det, før bilen kører. En ældre passagers eget ansvar fjerner ikke værdien af at sikre alle.\n\nNår et barn ikke er spændt fast: Du kan få et klip, hvis en passager under 15 år ikke bruger den krævede sele eller det krævede børneudstyr under kørsel. For en førstegangserhverver kan to klipforhold i de første tre år føre til kørselsforbud.",
        "sourceIds": [
          "plan-b-1-1",
          "fl-2026"
        ],
        "sourceLocator": "Færdselsloven § 80, stk. 4, og § 80 a, stk. 6; Plan B 6.2.7 og 8.1.4; Plan B 8.1.4, pkt. 12; færdselsloven § 80, stk. 4, § 80 a, stk. 6, § 125, stk. 2, nr. 1, og stk. 3; § 127",
        "figmaIds": [
          "R9-14"
        ],
        "coverageParts": [
          {
            "title": "Førerens ansvar",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Færdselsloven § 80, stk. 4, og § 80 a, stk. 6; Plan B 6.2.7 og 8.1.4",
            "figmaIds": []
          },
          {
            "title": "Når et barn ikke er spændt fast",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 8.1.4, pkt. 12; færdselsloven § 80, stk. 4, § 80 a, stk. 6, § 125, stk. 2, nr. 1, og stk. 3; § 127",
            "figmaIds": [
              "R9-14"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Et barn på 128 centimeter sidder med voksenbæltet løst over halsen, fordi selepuden ligger i bagagerummet.",
      "action": "Kør ikke, før passende godkendt udstyr er monteret korrekt.",
      "why": "Højden udløser som hovedregel krav om tilpasset sikkerhedsudstyr, og du har ansvaret. En løs sele over halsen giver ikke den beskyttelse, en korrekt montering skal give.",
      "sourceIds": [
        "plan-b-1-1",
        "fl-2026"
      ],
      "sourceLocator": "Færdselsloven § 80 a, stk. 1 og 6; Plan B 6.2.7"
    },
    "recall": {
      "prompt": "Hvem har ansvaret for en 14-årigs selebrug under kørslen?",
      "answer": "Du har ansvaret for passagerer under 15 år."
    },
    "practicalNote": null
  },
  "sammensat-koersel": {
    "sectionId": "sammensat-koersel",
    "chapterId": "koerekort",
    "lead": "Den afsluttende kørsel samler færdigheder og refleksion i et fysisk forløb med kørelæreren.",
    "cards": [
      {
        "title": "Fælles mål",
        "body": "Du og kørelæreren aftaler fælles mål for hver lektion og følger op med refleksion. Målet kan handle om en svaghed, en vejtype eller selvstændig planlægning. Så bliver turen læringsstyret og ikke bare gennemkørt.\n\nDit ansvar ved den praktiske prøve: Ved kategori B-prøven skal selve kørslen til bedømmelse vare mindst 25 minutter. Der er også tid til identitetskontrol, vejledning, udstyrskontrol, særlige manøvrer og resultat. Du stiller en godkendt skolevogn til rådighed, normalt efter aftale med køreskolen, og den prøvesagkyndige sidder ved siden af dig. Under prøven er du selv fører med ansvar og pligter. Kørelæreren kan følge prøven fra bagsædet, medmindre du eller den prøvesagkyndige har væsentlige indvendinger. En ekstra prøvesagkyndig kan efter forudgående orientering deltage ved kvalitetssikring eller uddannelse.",
        "sourceIds": [
          "plan-b-1-1",
          "udd-731"
        ],
        "sourceLocator": "Plan B 7.22, hovedmål; Plan B 10.2.3, pkt. 1-3; BEK 731/2026 § 54, stk. 3, og bilag 3, afsnit I.2, Praktisk prøve, »Prøvens varighed« og »Kategori B og B/E«",
        "figmaIds": [
          "R10-15"
        ],
        "coverageParts": [
          {
            "title": "Fælles mål",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.22, hovedmål",
            "figmaIds": []
          },
          {
            "title": "Føreransvar ved den praktiske prøve",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.2.3, pkt. 1-3; BEK 731/2026 § 54, stk. 3, og bilag 3, afsnit I.2, Praktisk prøve, »Prøvens varighed« og »Kategori B og B/E«",
            "figmaIds": [
              "R10-15"
            ]
          }
        ]
      },
      {
        "title": "Bil og hjælpemidler",
        "body": "Du videreudvikler tjek af bilens stand, forståelse af førerassistentsystemer og energi- og miljørigtig kørsel. GPS og assistenter kan indgå i ruteplanen, men du skal stadig orientere dig og prioritere den faktiske trafik.\n\nKontrol, manøvrer og samlet vurdering: Du skal kunne tjekke bilens lovpligtige udstyr uden værktøj og forklare, hvordan du afgør, om det er i orden. Hvis et væskeniveau kun vises med en kontrollampe, kan du også blive bedt om at pege på påfyldningsstedet. I prøven indgår mindst to af disse manøvrer: bakning, vending med frem- og bakning, parkering og udkørsel eller præcis opbremsning. Mindst én skal være i bakgear. Følg den prøvesagkyndiges tydelige og rettidige anvisninger, men kør fortsat lovligt og sikkert. Den prøvesagkyndige skal gribe ind, hvis sikkerheden kræver det. Din præstation vurderes som en helhed, så en enkelt fejl betyder ikke automatisk, at du ikke består. Resultatet meddeles efter prøven. Består du ikke, får du forklaret de færdighedskrav, du ikke har opfyldt.",
        "sourceIds": [
          "plan-b-1-1",
          "udd-731"
        ],
        "sourceLocator": "Plan B 7.22.1, pkt. 1-3; Plan B 10.2.3, pkt. 4-10; BEK 731/2026 § 43 og bilag 3, afsnit I.2, Praktisk prøve, »Kategori B: Kontrol af særlige manøvrer«",
        "figmaIds": [
          "R10-16"
        ],
        "coverageParts": [
          {
            "title": "Bil og hjælpemidler",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 7.22.1, pkt. 1-3",
            "figmaIds": []
          },
          {
            "title": "Kontrol, manøvrer og samlet vurdering",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.2.3, pkt. 4-10; BEK 731/2026 § 43 og bilag 3, afsnit I.2, Praktisk prøve, »Kategori B: Kontrol af særlige manøvrer«",
            "figmaIds": [
              "R10-16"
            ]
          }
        ]
      },
      {
        "title": "Mennesker og vej",
        "body": "Forløbet skal give indsigt i dine styrker og svagheder, samarbejde med især sårbare trafikanter og forståelse af skiftende vejrrisici. Refleksionen skal føre til en mere selvstændig, hensynsfuld og ansvarlig køremåde.",
        "sourceIds": [
          "plan-b-1-1"
        ],
        "sourceLocator": "Plan B 7.22.2-7.22.3"
      }
    ],
    "case": {
      "context": "GPS’en foreslår et sent baneskift, som tæt trafik gør usikkert under den afsluttende lektion.",
      "action": "Kør sikkert videre og lad ruten beregne om. Drøft beslutningen bagefter med kørelæreren.",
      "why": "Navigation er et hjælpemiddel, mens selvstændig sikker vurdering er læringsmålet. En omvej er acceptabel. Et presset baneskift skaber unødig risiko for trafikken omkring bilen.",
      "sourceIds": [
        "plan-b-1-1"
      ],
      "sourceLocator": "Plan B 7.22.1-7.22.3"
    },
    "recall": {
      "prompt": "Hvad gør den afsluttende kørsel til mere end en lang køretur?",
      "answer": "Fælles mål, kombination af tidligere færdigheder og refleksion over dine konkrete valg."
    },
    "practicalNote": "Afsnit 7.22 er den afsluttende øvelseskørsel med kørelæreren. Appen kan kun forberede og støtte refleksion."
  },
  "forloeb": {
    "sectionId": "forloeb",
    "chapterId": "koerekort",
    "lead": "Kategori B-forløbet er bygget op i moduler, så teori og praksis kommer i en fast rækkefølge.",
    "cards": [
      {
        "title": "Fem moduler",
        "body": "Uddannelsen er delt i fem moduler, hvor teori og praksis hænger sammen. Teorien til en øvelse gennemgås før øvelsen, og du går fra lettere til mere krævende situationer.\n\nFørstehjælp før det første kørekort: Ved førstegangserhvervelse af førerret skal du normalt have gennemført et færdselsrelateret førstehjælpskursus. Beviset skal som udgangspunkt højst være ét år gammelt, når ansøgningen er endeligt indgivet til kommunen. Du afleverer beviset med ansøgningen eller giver kommunen lov til at hente det hos udstederen. Et kursus for unge knallertførere kan opfylde kravet. Er beviset højst ét år gammelt, kan det bruges direkte. Er det højst tre år gammelt, kræves desuden fire timers færdselsrelateret førstehjælp gennemført inden for det seneste år. Færdselsstyrelsen kan i særlige tilfælde give dispensation, for eksempel fra dele af kurset ved handicap eller fra kursusbeviset ved tilsvarende aktuelle førstehjælpskundskaber. Har du allerede erhvervet førerret, er et nyt B-kørekort ikke automatisk en ny førstegangserhvervelse.\n\nGodkendt kørelærer og undervisningsplan: Har du ikke haft kørekort til kategorien før, skal du have undervisning hos en kørelærer, der er godkendt til netop den kategori, inden prøven. Både teori og praksis skal følge Færdselsstyrelsens undervisningsplan, som ligger på styrelsens hjemmeside. Selvstudie kan kun indgå på de lovlige, planlagte vilkår. Apptræning alene erstatter ikke kørelærerens undervisning og dokumentation.",
        "sourceIds": [
          "plan-b-1-1",
          "modern-fstyr",
          "kort-718",
          "udd-731"
        ],
        "sourceLocator": "Plan B 0.3; Færdselsstyrelsen »Moderniseret køreuddannelse«; Plan B 10.1.1, pkt. 1; BEK 718/2026 §§ 5 og 59, stk. 1-5 og 7; Plan B 10.1.1, pkt. 2-3 og 7; BEK 731/2026 §§ 2-3 og 25",
        "figmaIds": [
          "R10-1",
          "R10-2"
        ],
        "coverageParts": [
          {
            "title": "Fem moduler",
            "sourceIds": [
              "plan-b-1-1",
              "modern-fstyr"
            ],
            "sourceLocator": "Plan B 0.3; Færdselsstyrelsen »Moderniseret køreuddannelse«",
            "figmaIds": []
          },
          {
            "title": "Førstehjælp før det første kørekort",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718"
            ],
            "sourceLocator": "Plan B 10.1.1, pkt. 1; BEK 718/2026 §§ 5 og 59, stk. 1-5 og 7",
            "figmaIds": [
              "R10-1"
            ]
          },
          {
            "title": "Godkendt kørelærer og undervisningsplan",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.1.1, pkt. 2-3 og 7; BEK 731/2026 §§ 2-3 og 25",
            "figmaIds": [
              "R10-2"
            ]
          }
        ]
      },
      {
        "title": "Minimumslektioner",
        "body": "For kategori B omfatter minimumsforløbet 30 teorilektioner og 24 praktiske lektioner af mindst 45 minutter. Tallene er minimum. Kørelæreren skal tilrettelægge mere undervisning, hvis du ikke har nået de krævede mål.\n\nModulplanen dokumenterer forløbet: Færdselsstyrelsens modulplan bruges til at dokumentere dit forløb. Kørelæreren vurderer, om du har nået modulets mål, og underskriver straks efter hvert tilfredsstillende gennemført modul med dato og den faktisk anvendte tid. Du går først videre, når modulets lektioner er gennemført tilfredsstillende. Har flere kørelærere undervist, underskriver den, der har haft modulets sidste lektion. Du får adgang til planen senest ved første lektion og har den med under praktisk undervisning. Den kan være på papir eller digital. En papirunderskrift må ikke erstattes med stempel eller initialer.\n\nAnsøgning og dokumenter: Du søger kommunen med Færdselsstyrelsens ansøgningsblanket. Kørelæreren bekræfter den krævede undervisning med sin underskrift før teoriprøven og igen før den praktiske prøve. Ved den praktiske prøve underskriver du også erklæringen om undervisningen. En B-ansøgning kræver lægeattest, dokumentation for din identitet og personnummer samt et vellignende foto på 35 gange 45 millimeter. Kommunen kan kræve sundhedskort, men et fysisk sundhedskort skal ikke vedlægges alle ansøgninger. Fotoet tages lige forfra, normalt uden hovedbeklædning. Kommunen kan tillade religiøs hovedbeklædning efter anmodning og fravige fotokrav ved ganske særlige grunde. Lægeattesten indgives normalt digitalt og må ved endelig ansøgning højst være seks måneder gammel. Førstehjælpsbevis skal også afleveres eller indhentes, når kravet gælder. Er du under 18 år, skal forældremyndighedens indehaver eller indehavere underskrive ansøgningen.",
        "sourceIds": [
          "udd-731",
          "kort-bil-fstyr",
          "plan-b-1-1",
          "kort-718"
        ],
        "sourceLocator": "BEK 731 § 9, stk. 2; Plan B 1.1; Færdselsstyrelsen »Kørekort til bil«, afsnit »Find en køreskole«; Plan B 10.1.1, pkt. 4; BEK 731/2026 § 4 og §§ 33-35; Plan B 10.1.2, pkt. 3-5; BEK 718/2026 §§ 3-9; BEK 731/2026 §§ 46, 50 og 52-53",
        "figmaIds": [
          "R10-3",
          "R10-5"
        ],
        "coverageParts": [
          {
            "title": "Minimumslektioner",
            "sourceIds": [
              "udd-731",
              "kort-bil-fstyr"
            ],
            "sourceLocator": "BEK 731 § 9, stk. 2; Plan B 1.1; Færdselsstyrelsen »Kørekort til bil«, afsnit »Find en køreskole«",
            "figmaIds": []
          },
          {
            "title": "Modulplanen dokumenterer forløbet",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.1.1, pkt. 4; BEK 731/2026 § 4 og §§ 33-35",
            "figmaIds": [
              "R10-3"
            ]
          },
          {
            "title": "Ansøgning og dokumenter",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.1.2, pkt. 3-5; BEK 718/2026 §§ 3-9; BEK 731/2026 §§ 46, 50 og 52-53",
            "figmaIds": [
              "R10-5"
            ]
          }
        ]
      },
      {
        "title": "Selvstudie er styret",
        "body": "Hjemmearbejde tæller ikke automatisk som lovpligtig undervisning. Kørelæreren kan planlægge og registrere højst syv selvstudielektioner i egnede dele af afsnit 1, 3, 6, 9 og 10, med de begrænsninger bekendtgørelsen angiver.\n\nHvem er fører under øvelse?: Under øvelseskørsel på almindelig vej skal en godkendt kørelærer sidde ved siden af dig i en godkendt skolevogn. Kørelæreren regnes som fører. På lukket øvelsesplads og køreteknisk anlæg skal du være alene i bilen, bortset fra kortvarig instruktion fra kørelæreren. Der er en lovbestemt undtagelse for en kørelæreraspirant. Aspiranten må undervise under en særligt godkendt kørelærers opsyn og vejledning, når denne også er med i bilen. Det giver ikke familie eller venner ret til privat øvelseskørsel.\n\nUdstedelse og prøvemyndighed: Færdselsstyrelsen udsteder kørekortet, når du har bestået køreprøven og opfylder de øvrige betingelser. Prøverne tages normalt hos Færdselsstyrelsen. Tjenestegørende personel under Forsvarsministeriet og personel ved redningsberedskabet kan tage prøve over for en køredommer, når funktionen kræver kørekort. Ordningen gælder ikke kontrollerende prøver eller prøver til erhvervsmæssig personbefordring.",
        "sourceIds": [
          "udd-731",
          "plan-b-1-1",
          "fl-2026",
          "kort-718"
        ],
        "sourceLocator": "BEK 731 § 25; Plan B 10.1.1, pkt. 5-6; Færdselsloven § 64, stk. 1-2; Plan B 10.1.2, pkt. 1-2; BEK 718/2026 § 70; BEK 731/2026 § 38",
        "figmaIds": [
          "R10-4",
          "R10-6"
        ],
        "coverageParts": [
          {
            "title": "Selvstudie er styret",
            "sourceIds": [
              "udd-731"
            ],
            "sourceLocator": "BEK 731 § 25",
            "figmaIds": []
          },
          {
            "title": "Hvem er fører under øvelse?",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 10.1.1, pkt. 5-6; Færdselsloven § 64, stk. 1-2",
            "figmaIds": [
              "R10-4"
            ]
          },
          {
            "title": "Udstedelse og prøvemyndighed",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.1.2, pkt. 1-2; BEK 718/2026 § 70; BEK 731/2026 § 38",
            "figmaIds": [
              "R10-6"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du har set mange appvideoer hjemme og vil springe de sidste registrerede lektioner over.",
      "action": "Følg kørelærerens modul- og lektionsplan og brug kun selvstudie, når det er planlagt og registreret efter reglerne.",
      "why": "Frivillig appbrug erstatter ikke lovpligtig undervisning. Kun selvstudie, som kørelæreren har planlagt, tjekket og registreret inden for de tilladte dele, tæller i forløbet.",
      "sourceIds": [
        "udd-731",
        "plan-b-1-1"
      ],
      "sourceLocator": "BEK 731 § 25; Plan B 0.3"
    },
    "recall": {
      "prompt": "Hvorfor er 30 teori- og 24 praktiklektioner ikke en automatisk færdigmelding?",
      "answer": "De er minimum. Alle læringsmål skal stadig nås, og kørelæreren kan kræve mere undervisning."
    },
    "practicalNote": "De praktiske lektioner, manøvrebane og køreteknisk anlæg gennemføres fysisk og registreres i uddannelsesforløbet."
  },
  "teoriproeve": {
    "sectionId": "teoriproeve",
    "chapterId": "koerekort",
    "lead": "Den officielle teoriprøve tester, om du forstår reglerne og risikoen i 25 trafiksituationer.",
    "cards": [
      {
        "title": "Formatet",
        "body": "Kategori B-prøven viser 25 forskellige situationer med fire svarmuligheder til hver. Mindst ét svar er korrekt, og det kan være flere. Opgaven er derfor at vurdere hvert udsagn for sig, ikke at finde ét samlet svar.",
        "sourceIds": [
          "prove-fstyr",
          "test-fstyr"
        ],
        "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Teoriprøven« og »Test dig selv«"
      },
      {
        "title": "Tid og fejlgrænse",
        "body": "Både digital og analog kategori B-prøve varer 25 minutter, og højst fem fejl giver bestået. Brug tiden på at vurdere alle udsagn. Du kan ikke regne med, at et ubesvaret valg bliver vurderet som korrekt.\n\nOfficiel afkrydsning og appens øveformat: Til den officielle teoriprøve markerer du de udsagn, du mener er korrekte. De forkerte udsagn skal stå uden kryds. Der er op til fire svarmuligheder for hvert billede. Appens fire ja-nej-valg er kun en øveform. Her skal du besvare alle fire. Ved den officielle prøve er der ikke krav om at markere nej til de forkerte udsagn. Begge officielle B-prøvetyper varer 25 minutter. Den ældre angivelse på en halv time må ikke bruges som ekstra svartid.\n\nSpecialprøve efter konkret vurdering: Kan du på grund af dokumenterede særlige forhold ikke gennemføre den almindelige teoriprøve, kan Færdselsstyrelsen godkende en specialprøve. Du kan for eksempel få oplæsning, pauser mellem spørgsmål eller ekstra tid ved digital prøve. Ordblindhed giver ikke i sig selv ret til en specialprøve. Dokumenterede udfordringer hos en ordblind kan dog efter en individuel vurdering begrunde den. De særlige hensyn skal være godkendt før prøven.",
        "sourceIds": [
          "prove-fstyr",
          "digital-fstyr",
          "plan-b-1-1",
          "udd-731",
          "koerekort-guide-fstyr"
        ],
        "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Fælles for begge prøvetyper«; Færdselsstyrelsen »Køreprøve«, »Teoriprøven« og »Fælles for begge prøvetyper«; »Digitale teoriprøver«, »Forskellen på analog og digital teoriprøve«; Plan B 10.2.2, pkt. 5; BEK 731/2026 bilag 3, afsnit I.1, Teoriprøven; Færdselsstyrelsen »Tag kørekort. Sådan gør du«, »Særlige behov til teoriprøven«",
        "figmaIds": [
          "R10-10",
          "R10-12"
        ],
        "coverageParts": [
          {
            "title": "Tid og fejlgrænse",
            "sourceIds": [
              "prove-fstyr"
            ],
            "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Fælles for begge prøvetyper«",
            "figmaIds": []
          },
          {
            "title": "Officiel afkrydsning og appens øveformat",
            "sourceIds": [
              "prove-fstyr",
              "digital-fstyr"
            ],
            "sourceLocator": "Færdselsstyrelsen »Køreprøve«, »Teoriprøven« og »Fælles for begge prøvetyper«; »Digitale teoriprøver«, »Forskellen på analog og digital teoriprøve«",
            "figmaIds": [
              "R10-10"
            ]
          },
          {
            "title": "Specialprøve efter konkret vurdering",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731",
              "koerekort-guide-fstyr"
            ],
            "sourceLocator": "Plan B 10.2.2, pkt. 5; BEK 731/2026 bilag 3, afsnit I.1, Teoriprøven; Færdselsstyrelsen »Tag kørekort. Sådan gør du«, »Særlige behov til teoriprøven«",
            "figmaIds": [
              "R10-12"
            ]
          }
        ]
      },
      {
        "title": "Prøven er én del",
        "body": "Køreprøven består af teori og en praktisk prøve. En bestået teoriprøve er gyldig i 18 måneder, men giver ikke i sig selv førerret. Du skal også gennemføre uddannelsens praktiske mål og den praktiske prøve.\n\nBestå teori før praktisk prøve: Du skal have bestået teoriprøven, før den praktiske prøve kan bestilles. Før den praktiske prøve skal alle obligatoriske teori- og praktiklektioner desuden være gennemført, og kørelæreren skal have bekræftet det med sin underskrift.\n\nMød før døren lukkes: Prøvelokalet lukkes ved den fastsatte mødetid. Kommer du for sent og efter prøvestart, får du ikke adgang og må bestille en ny prøve mod betaling. Mød i god tid, og hav dokumenterne klar. Før starten gennemgår den tilsynsførende prøvevilkår og svarmåden. Under prøven har kun tilsynsførende og ansøgere adgang til lokalet.",
        "sourceIds": [
          "prove-fstyr",
          "kort-bil-fstyr",
          "plan-b-1-1",
          "udd-731",
          "koerekort-guide-fstyr"
        ],
        "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Teoriprøven«; »Kørekort til bil«, afsnit »Din køreprøve består af to dele«; Plan B 10.2.1, pkt. 2 og 4; BEK 731/2026 §§ 51-52 og 54, stk. 2; Plan B 10.2.2, pkt. 6-8; Færdselsstyrelsen »Tag kørekort. Sådan gør du«, »Undgå at blive afvist ved teoriprøven«",
        "figmaIds": [
          "R10-7",
          "R10-13"
        ],
        "coverageParts": [
          {
            "title": "Prøven er én del",
            "sourceIds": [
              "prove-fstyr",
              "kort-bil-fstyr"
            ],
            "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Teoriprøven«; »Kørekort til bil«, afsnit »Din køreprøve består af to dele«",
            "figmaIds": []
          },
          {
            "title": "Bestå teori før praktisk prøve",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.2.1, pkt. 2 og 4; BEK 731/2026 §§ 51-52 og 54, stk. 2",
            "figmaIds": [
              "R10-7"
            ]
          },
          {
            "title": "Mød før døren lukkes",
            "sourceIds": [
              "plan-b-1-1",
              "koerekort-guide-fstyr"
            ],
            "sourceLocator": "Plan B 10.2.2, pkt. 6-8; Færdselsstyrelsen »Tag kørekort. Sådan gør du«, »Undgå at blive afvist ved teoriprøven«",
            "figmaIds": [
              "R10-13"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du er i tvivl om udsagn tre, men sikker på udsagn et og to i en situation med fire svar.",
      "action": "Vurder også udsagn tre og fire ud fra situationen i stedet for at stoppe ved første korrekte.",
      "why": "Flere svar kan være korrekte i samme situation.",
      "sourceIds": [
        "prove-fstyr"
      ],
      "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Test dig selv«"
    },
    "recall": {
      "prompt": "Hvorfor kan du ikke behandle prøven som klassisk ét-svar-multiple-choice?",
      "answer": "Fordi hver situation har fire udsagn. Mindst ét er korrekt, og flere kan være korrekte."
    },
    "practicalNote": null
  },
  "digital-proeve": {
    "sectionId": "digital-proeve",
    "chapterId": "koerekort",
    "lead": "Den digitale prøve giver navigation og markering, men den tages stadig fysisk på prøvestedet.",
    "cards": [
      {
        "title": "Fysisk fremmøde",
        "body": "Den digitale teoriprøve foregår online på en prøvelokation og kræver fysisk fremmøde. Den er ikke en hjemmeprøve. Medbring MitID til den digitale teoriprøve sammen med den øvrige krævede dokumentation.\n\nDokumenter til begge prøver: Til både teori og praktisk prøve skal du medbringe den korrekt udfyldte og godkendte ansøgning, den underskrevne modulplan og et eventuelt tidligere udstedt fysisk kørekort. Du skal også kunne legitimere dig, normalt med gyldigt pas eller gyldigt EU- eller EØS-kørekort. Har du ingen af delene, kræves original dåbs-, navne- eller fødselsattest, sundhedskort eller anden egnet legitimation sammen med gyldig, vellignende billedlegitimation fra en offentlig myndighed. Følg også kravet om supplerende dokumentation, hvis personnummer eller navneændring ikke fremgår. En digital modulplan skal kunne vises på din telefon. Ved kontrollerende prøve som følge af frakendelse uden krav om køretimer kan du undlade modulplan eller lektionsplan. MitID kommer oveni ved digital teoriprøve.\n\nDigitalt på prøvestedet: Ved den digitale prøve besvarer du på prøvestedets touchskærm. Prøven bruger computergenererede billeder, og du logger som udgangspunkt ind med MitID. Det ændrer ikke kravet om fysisk fremmøde.",
        "sourceIds": [
          "prove-fstyr",
          "digital-fstyr",
          "plan-b-1-1",
          "udd-731"
        ],
        "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Teoriprøven« og »Dette skal du have med«; Plan B 10.2.1, pkt. 3; 10.2.2, pkt. 9; 10.2.3, pkt. 11; BEK 731/2026 § 40; Færdselsstyrelsen »Køreprøve«, »Dette skal du have med«; Plan B 10.2.2, pkt. 3-4",
        "figmaIds": [
          "R10-8",
          "R10-11"
        ],
        "coverageParts": [
          {
            "title": "Fysisk fremmøde",
            "sourceIds": [
              "prove-fstyr",
              "digital-fstyr"
            ],
            "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Teoriprøven« og »Dette skal du have med«",
            "figmaIds": []
          },
          {
            "title": "Dokumenter til begge prøver",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731",
              "prove-fstyr"
            ],
            "sourceLocator": "Plan B 10.2.1, pkt. 3; 10.2.2, pkt. 9; 10.2.3, pkt. 11; BEK 731/2026 § 40; Færdselsstyrelsen »Køreprøve«, »Dette skal du have med«",
            "figmaIds": [
              "R10-8"
            ]
          },
          {
            "title": "Digitalt på prøvestedet",
            "sourceIds": [
              "plan-b-1-1"
            ],
            "sourceLocator": "Plan B 10.2.2, pkt. 3-4",
            "figmaIds": [
              "R10-11"
            ]
          }
        ]
      },
      {
        "title": "Navigation",
        "body": "I den digitale prøve kan du gå frem og tilbage, ændre valg og markere spørgsmål til senere. Brug markeringen til reel tvivl, men lad der være tid til at tjekke, at alle fire udsagn er vurderet.\n\nDit officielle prøveresultat: Du får resultatet straks efter bedømmelsen. Bedømmelsesskemaet viser, hvilke emner du har besvaret forkert. Ved digital teoriprøve vises bestået eller ikke bestået på skærmen. Skemaet sendes med Digital Post eller fysisk post, hvis du er fritaget. Ved analog prøve retter den tilsynsførende efter prøven og udleverer skemaet.",
        "sourceIds": [
          "prove-fstyr",
          "digital-fstyr",
          "plan-b-1-1",
          "udd-731"
        ],
        "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Digital teoriprøve«; Plan B 10.2.2, pkt. 10-11; BEK 731/2026 § 43; Færdselsstyrelsen »Køreprøve«, »Digital teoriprøve« og »Analog teoriprøve«",
        "figmaIds": [
          "R10-14"
        ],
        "coverageParts": [
          {
            "title": "Navigation",
            "sourceIds": [
              "prove-fstyr",
              "digital-fstyr"
            ],
            "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Digital teoriprøve«",
            "figmaIds": []
          },
          {
            "title": "Dit officielle prøveresultat",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731",
              "prove-fstyr"
            ],
            "sourceLocator": "Plan B 10.2.2, pkt. 10-11; BEK 731/2026 § 43; Færdselsstyrelsen »Køreprøve«, »Digital teoriprøve« og »Analog teoriprøve«",
            "figmaIds": [
              "R10-14"
            ]
          }
        ]
      },
      {
        "title": "Appens resultat er eget",
        "body": "NATKØRSEL bruger sin egen øvebedømmelse og egne situationer. Appen må forklare format og træne arbejdsgangen. Den må ikke fremstille sin fejloptælling som myndighedens dokumenterede beregning eller et resultat som garanti for beståelse.\n\nSnyd og elektronisk udstyr: Skaffer du dig selv eller andre uretmæssig hjælp, eller medbringer eller bruger du ikke tilladte hjælpemidler eller elektronisk udstyr under en køreprøve, kan du ikke aflægge en ny køreprøve før samme kalenderdag seks måneder senere. Det gælder både teori og praktisk prøve. Bøger, notater, mobiltelefon, smartwatch, høretelefoner, kamera og kommunikationsudstyr er eksempler. At medbringe ikke tilladt udstyr regnes som udgangspunkt for snyd. Udstyr, der er nødvendigt til identifikation og login ved den digitale teoriprøve, må bruges indtil prøvestart. Derefter skal det være slukket, så det ikke kan bruges under prøven.",
        "sourceIds": [
          "prove-fstyr",
          "digital-fstyr",
          "plan-b-1-1",
          "udd-731"
        ],
        "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Digital teoriprøve« og »Fælles for begge prøvetyper«; Plan B 10.2.1, pkt. 5-6; BEK 731/2026 § 45",
        "figmaIds": [
          "R10-9"
        ],
        "coverageParts": [
          {
            "title": "Appens resultat er eget",
            "sourceIds": [
              "prove-fstyr",
              "digital-fstyr"
            ],
            "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Digital teoriprøve« og »Fælles for begge prøvetyper«",
            "figmaIds": []
          },
          {
            "title": "Snyd og elektronisk udstyr",
            "sourceIds": [
              "plan-b-1-1",
              "udd-731"
            ],
            "sourceLocator": "Plan B 10.2.1, pkt. 5-6; BEK 731/2026 § 45",
            "figmaIds": [
              "R10-9"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Fire spørgsmål er markeret, og tre minutter er tilbage efter sidste situation.",
      "action": "Gå tilbage til markeringerne, og tjek alle fire udsagn i hver, før du afslutter.",
      "why": "Den digitale navigation giver mulighed for revision, men ikke ekstra tid efter prøvens afslutning.",
      "sourceIds": [
        "prove-fstyr"
      ],
      "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Digital teoriprøve«"
    },
    "recall": {
      "prompt": "Hvilke to ting adskiller den digitale prøve fra en hjemmequiz?",
      "answer": "Prøven kræver fysisk fremmøde, og navigationen foregår inden for den officielle prøve og dens tidsramme."
    },
    "practicalNote": null
  },
  "sytten": {
    "sectionId": "sytten",
    "chapterId": "koerekort",
    "lead": "Som 17-årig med kørekort gælder særlige regler for tid, ledsager og land, indtil du fylder 18.",
    "cards": [
      {
        "title": "Dag og nat",
        "body": "Som 17-årig må du køre alene i Danmark mellem klokken 05.00 og 20.00. Fra 20.00 til 05.00 skal en ledsager være med, indtil du fylder 18 år. Ansvaret for reglen ligger hos dig.",
        "sourceIds": [
          "17-fstyr",
          "kort-718"
        ],
        "sourceLocator": "Færdselsstyrelsen »Kørekort til bil som 17-årig«, afsnit »Når du har bestået køreprøven«"
      },
      {
        "title": "Ledsagerens krav",
        "body": "Ledsageren skal blandt andet være mindst 24 år, have haft gyldigt dansk eller færøsk kørekort i mindst fem år, ikke være frakendt førerretten de seneste fem år og sidde foran med kørekortet tilgængeligt.",
        "sourceIds": [
          "17-fstyr",
          "kort-718"
        ],
        "sourceLocator": "Færdselsstyrelsen »Kørekort til bil som 17-årig«, afsnit »Din ledsager«"
      },
      {
        "title": "Kun Danmark",
        "body": "Indtil 18-årsdagen må du som 17-årig kun køre i Danmark. Det gælder også i tidsrummet for solokørsel. Et dansk plastikkørekort eller en ledsager udvider ikke ordningen til kørsel i udlandet.",
        "sourceIds": [
          "17-fstyr",
          "kort-718"
        ],
        "sourceLocator": "Færdselsstyrelsen »Kørekort til bil som 17-årig«, afsnit »Når du har bestået køreprøven«"
      }
    ],
    "case": {
      "context": "Som 17-årig vil du køre alene hjem klokken 19.40, men turen slutter først klokken 20.10.",
      "action": "Planlæg ledsager eller anden transport for hele perioden efter klokken 20.00.",
      "why": "Solokørsel er kun tilladt til klokken 20.00, ikke efter turens starttidspunkt. Den del af turen, der ligger efter grænsen, kræver en egnet ledsager.",
      "sourceIds": [
        "17-fstyr"
      ],
      "sourceLocator": "Færdselsstyrelsen »Kørekort til bil som 17-årig«, afsnit »Når du har bestået køreprøven«"
    },
    "recall": {
      "prompt": "Må 17-årige køre alene i Sverige klokken 12?",
      "answer": "Nej. Indtil 18 år gælder ordningen kun i Danmark, selv i tidsrummet for solokørsel."
    },
    "practicalNote": null
  },
  "nybilist": {
    "sectionId": "nybilist",
    "chapterId": "koerekort",
    "lead": "De første tre år efter dit første B-kørekort gælder en lav alkoholgrænse, uanset alder.",
    "cards": [
      {
        "title": "Treårsperioden",
        "body": "I de første tre år efter dit første kategori B-kørekort er den juridiske grænse over 0,20 promille i blodet eller over 0,10 milligram alkohol per liter udåndingsluft. Perioden knytter sig til dit første B-kørekort, ikke til alderen.\n\nFørstegangserhverver og kørselsforbud: I reglerne om kørselsforbud er du førstegangserhverver de første tre år efter den første førerret til motorkøretøj eller stor knallert. Ved de overtrædelser, loven opregner, træder kørselsforbud i stedet for betinget frakendelse. Meget grove forhold kan stadig give ubetinget frakendelse. Et kørselsforbud inddrager retten til at føre motorkøretøj og stor knallert, men ikke retten til lille knallert. Denne treårsperiode om kørselsforbud skal ikke forveksles med alkoholreglen, som regnes fra dit første B-kørekort.",
        "sourceIds": [
          "fl-2026",
          "kort-bil-fstyr",
          "plan-b-1-1"
        ],
        "sourceLocator": "Færdselsloven § 53, stk. 2; Plan B 4.4.1, pkt. 5; Færdselsstyrelsen »Kørekort til bil«, afsnit »Husk: promillegrænsen er 0,2«; Plan B 10.3.2, pkt. 2 og 4; Færdselsloven §§ 53, stk. 2, og 127",
        "figmaIds": [
          "R10-18"
        ],
        "coverageParts": [
          {
            "title": "Treårsperioden",
            "sourceIds": [
              "fl-2026",
              "kort-bil-fstyr"
            ],
            "sourceLocator": "Færdselsloven § 53, stk. 2; Plan B 4.4.1, pkt. 5; Færdselsstyrelsen »Kørekort til bil«, afsnit »Husk: promillegrænsen er 0,2«",
            "figmaIds": []
          },
          {
            "title": "Førstegangserhverver og kørselsforbud",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 10.3.2, pkt. 2 og 4; Færdselsloven §§ 53, stk. 2, og 127",
            "figmaIds": [
              "R10-18"
            ]
          }
        ]
      },
      {
        "title": "Praktisk råd: nul alkohol",
        "body": "Færdselsstyrelsen beskriver 0,2-grænsen som i praksis nul alkohol før kørsel. Din forbrænding er individuel, og en forsinket promillestigning gør din egen beregning usikker. Den sikreste løsning er at lade være med at drikke, når du skal køre.\n\nKlip og frakendelse: Visse grove overtrædelser giver både bøde og klip, når forholdet ikke allerede medfører frakendelse i sig selv. Eksempler er mere end 30 procent for høj hastighed, rødt lys, håndholdt mobil og manglende korrekt fastspænding af et barn under 15 år. Tre klip for forhold begået inden for tre år giver betinget frakendelse. Begås forholdene inden for de første tre år efter din første førerret til motorkøretøj eller stor knallert, er to klip nok til kørselsforbud. Grovere overtrædelser kan give frakendelse direkte. Klip er ikke en ret til tre farlige overtrædelser.\n\nVanvidskørsel og konfiskation: Ved de særligt grove overtrædelser, som loven betegner som grundlag for obligatorisk konfiskation, skal det anvendte køretøj som udgangspunkt konfiskeres. Reglen kan også ramme en lånt eller lejet bil. Er du ikke ejeren, gælder dog en undtagelse, hvis konfiskationen er uforholdsmæssigt indgribende. Her tæller især ejerens mulighed for at forudse misbruget og for at tage rimelige skridt til at beskytte sin økonomi. Det er hverken en sikker beskyttelse at låne bilen eller en ubetinget regel, at enhver uskyldig ejer altid mister bilen.\n\nGengivelse efter kørselsforbud: Ved kørselsforbud mister du førerretten og må ikke fortsætte med at køre som hidtil. For at få den igen skal du gennemføre særlig køreundervisning, ANT-kursus eller begge, afhængigt af årsagen, og bestå en kontrollerende køreprøve. Undervisning eller ANT kan først begynde, når afgørelsen er endelig, og skal være gennemført før prøven. Det er gengivelsen, der stiller dig, som om du ikke havde erhvervet førerret. Forbuddet ophæves ikke bare ved at vente.\n\nOvertrædelser i udlandet: Danske regler om straf og frakendelse af førerret kan også bruges på handlinger begået i udlandet. Begrænsningerne følger af straffelovens regler om handlinger i udlandet og tidligere afgørelser. En alvorlig udenlandsk forseelse kan derfor føre til en dansk afgørelse om frakendelse. En udenlandsk forseelse giver dog ikke automatisk samme danske reaktion i alle tilfælde.",
        "sourceIds": [
          "kort-bil-fstyr",
          "plan-b-1-1",
          "fl-2026",
          "kort-718"
        ],
        "sourceLocator": "Færdselsstyrelsen »Kørekort til bil«, afsnit »Husk: promillegrænsen er 0,2«; Plan B 4.4.1; Plan B 10.3.2, pkt. 3-4; Færdselsloven § 125, stk. 1-3, og § 127; Plan B 10.3.2, pkt. 5; Færdselsloven § 133 a, stk. 2; Plan B 10.3.2, pkt. 9; Færdselsloven § 60 c, stk. 1-2, og § 127; BEK 718/2026 § 100; Plan B 10.3.2, pkt. 6; Færdselsloven § 134, stk. 1",
        "figmaIds": [
          "R10-19",
          "R10-20",
          "R10-23"
        ],
        "coverageParts": [
          {
            "title": "Praktisk råd: nul alkohol",
            "sourceIds": [
              "kort-bil-fstyr",
              "plan-b-1-1"
            ],
            "sourceLocator": "Færdselsstyrelsen »Kørekort til bil«, afsnit »Husk: promillegrænsen er 0,2«; Plan B 4.4.1",
            "figmaIds": []
          },
          {
            "title": "Klip og frakendelse",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 10.3.2, pkt. 3-4; Færdselsloven § 125, stk. 1-3, og § 127",
            "figmaIds": [
              "R10-19"
            ]
          },
          {
            "title": "Vanvidskørsel og konfiskation",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 10.3.2, pkt. 5; Færdselsloven § 133 a, stk. 2",
            "figmaIds": [
              "R10-19"
            ]
          },
          {
            "title": "Gengivelse efter kørselsforbud",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026",
              "kort-718"
            ],
            "sourceLocator": "Plan B 10.3.2, pkt. 9; Færdselsloven § 60 c, stk. 1-2, og § 127; BEK 718/2026 § 100",
            "figmaIds": [
              "R10-20"
            ]
          },
          {
            "title": "Overtrædelser i udlandet",
            "sourceIds": [
              "plan-b-1-1",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 10.3.2, pkt. 6; Færdselsloven § 134, stk. 1",
            "figmaIds": [
              "R10-23"
            ]
          }
        ]
      },
      {
        "title": "Teori er ikke førerret",
        "body": "En bestået teoriprøve er gyldig i 18 måneder. Den giver ikke ret til at køre alene og er ikke et kørekort. Førerretten kræver, at hele processen er gennemført, herunder praktisk prøve og øvrige betingelser.\n\nGyldighed, fornyelse og kørekort med på tur: Et nyt B-kørekort gælder normalt 15 år. Helbredsforhold eller begrundet tvivl om ædruelighed eller afhængighed kan give kortere gyldighed. Særlige vilkår kan stå som koder på kortet. Du søger fornyelse hos kommunen. Under kørsel skal du have kørekortet med og vise det til politiet, når de beder om det. I Danmark kan du bruge den danske kørekort-app. Ved kørsel i udlandet skal du have det fysiske kørekort med. Bliver kortet væk eller så beskadiget, at oplysningerne ikke kan kontrolleres, søger du et nyt hos kommunen.\n\nSærlig undervisning og ANT: Særlig køreundervisning gives af en godkendt kørelærer og omfatter mindst otte teorilektioner og otte praktiske lektioner, hver på mindst 45 minutter. Forløbet strækker sig over mindst otte undervisningsdage, og de obligatoriske lektioner skal være færdige før teoriprøven. Ved frakendelse som følge af spirituskørsel, kørsel påvirket af narkotika, sygdom og lignende er ANT-kursus og en kontrollerende køreprøve som udgangspunkt krav for at få førerretten tilbage. Har du efter forseelsen allerede bestået en køreprøve, der opfylder den lovbestemte undtagelse, kan denne opfylde prøvekravet. Den fritager ikke i sig selv for ANT. En administrativ inddragelse af helbredsmæssige grunde er ikke automatisk det samme som frakendelse efter en sådan forseelse. Ved generhvervelse efter frakendelse kan der desuden være krav om særlig køreundervisning for førstegangserhververe.\n\nInddragelse og kontrollerende prøve: Har Færdselsstyrelsen grund til at tro, at du ikke længere opfylder betingelserne for kørekort, kan den inddrage førerretten eller kræve en kontrollerende køreprøve. Ved helbredstvivl kan du blive pålagt lægeundersøgelse eller en vejledende helbredsmæssig køretest. Resultatet kan blive fortsat førerret, særlige vilkår, inddragelse eller en kontrollerende prøve, hvis kundskaber eller færdigheder mangler. Det er en konkret myndighedsvurdering, som appen ikke afgør.",
        "sourceIds": [
          "prove-fstyr",
          "kort-bil-fstyr",
          "plan-b-1-1",
          "kort-718",
          "fl-2026"
        ],
        "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Teoriprøven«; »Kørekort til bil«, afsnit »Din køreprøve består af to dele«; Plan B 10.3.1, pkt. 1-3; BEK 718/2026 §§ 12, 71, 74, 77, 79 og 88; Færdselsloven § 56, stk. 1; Plan B 10.3.2, pkt. 7-8; BEK 718/2026 §§ 61-64, § 98, § 107, stk. 1-2, og § 108, stk. 1 og 3; Færdselsloven §§ 60 a-60 c; Plan B 10.3.2, pkt. 1; BEK 718/2026 §§ 91 og 96-97",
        "figmaIds": [
          "R10-17",
          "R10-21",
          "R10-22"
        ],
        "coverageParts": [
          {
            "title": "Teori er ikke førerret",
            "sourceIds": [
              "prove-fstyr",
              "kort-bil-fstyr"
            ],
            "sourceLocator": "Færdselsstyrelsen »Køreprøve«, afsnit »Teoriprøven«; »Kørekort til bil«, afsnit »Din køreprøve består af to dele«",
            "figmaIds": []
          },
          {
            "title": "Gyldighed, fornyelse og kørekort med på tur",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 10.3.1, pkt. 1-3; BEK 718/2026 §§ 12, 71, 74, 77, 79 og 88; Færdselsloven § 56, stk. 1",
            "figmaIds": [
              "R10-17"
            ]
          },
          {
            "title": "Særlig undervisning og ANT",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718",
              "fl-2026"
            ],
            "sourceLocator": "Plan B 10.3.2, pkt. 7-8; BEK 718/2026 §§ 61-64, § 98, § 107, stk. 1-2, og § 108, stk. 1 og 3; Færdselsloven §§ 60 a-60 c",
            "figmaIds": [
              "R10-21"
            ]
          },
          {
            "title": "Inddragelse og kontrollerende prøve",
            "sourceIds": [
              "plan-b-1-1",
              "kort-718"
            ],
            "sourceLocator": "Plan B 10.3.2, pkt. 1; BEK 718/2026 §§ 91 og 96-97",
            "figmaIds": [
              "R10-22"
            ]
          }
        ]
      }
    ],
    "case": {
      "context": "Du er 32 og fik dit første B-kørekort for et år siden. Du tror, 0,2-reglen kun gælder unge.",
      "action": "Kør uden alkohol, og brug den lave grænse i hele treårsperioden.",
      "why": "Reglen følger tiden siden dit første B-kørekort, ikke din alder. Færdselsstyrelsen formidler derfor den robuste praktiske regel som ingen alkohol, når en ny bilist skal køre.",
      "sourceIds": [
        "fl-2026",
        "kort-bil-fstyr"
      ],
      "sourceLocator": "Færdselsloven § 53, stk. 2; Plan B 4.4.1, pkt. 5; Færdselsstyrelsen »Kørekort til bil«"
    },
    "recall": {
      "prompt": "Hvornår begynder og slutter den lave promillegrænse?",
      "answer": "Den gælder fra første kategori B-kørekort og i de første tre år, uanset hvor gammel du er."
    },
    "practicalNote": null
  }
};
