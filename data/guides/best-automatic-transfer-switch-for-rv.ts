export const guideSlug = "best-automatic-transfer-switch-for-rv";
export const guideTitle = "3 Best Automatic Transfer Switch for RV in 2026";
export const metaTitle = "Best Automatic Transfer Switch for RV in 2026";
export const metaDescription = "Three automatic transfer switches for RVs compared on amp rating, time delay, interlocks and install type, for 50 amp, 30 amp and inverter-fed circuits.";
export const mainKeyword = "best automatic transfer switch for rv";
export const introParagraphs = [
  "An automatic transfer switch decides where your RV's power comes from. When the generator starts, it moves the coach from shore power to the generator, and when the generator stops, it moves back, all without you swapping cords in the dark. A good one also waits a few seconds before switching so the generator's voltage can settle, which protects air conditioners, microwaves and electronics from a rough start.",
  "The first rule is that the switch must match the rig. A 50 amp coach needs a 50 amp, 120/240 volt switch, a 30 amp trailer needs a 30 amp unit, and a switch built for a single inverter circuit is a different tool again. Many products sold as transfer switches are made for houses, with 200 amp service entrance ratings and whole-home standby generators, and they have no place in an RV. We set those aside and compared the RV-suited units on rating, time delay, interlocking, transfer speed and how they install.",
  "The three picks cover a permanent 50 amp switch for motorhomes and fifth wheels, a 30 amp unit for travel trailers and vans, and a compact 15 amp inline switch for owners who want an inverter-fed circuit to fall back to shore power automatically."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/31q82Hn9n7L._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-automatic-transfer-switch-for-rv-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "50A Low Cost Transfer Switch",
    "price": "$178.57",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31q82Hn9n7L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B00PVG2I3A?tag=rvgearlab-amz-20",
    "description": "The Surge Guard 50A is a permanently installed 120/240 volt transfer switch sized for 50 amp RVs. When the generator is energized, it transfers the coach to generator power automatically after a 30 second delay. If shore power and the generator are both live, the generator takes priority after that same 30 second wait.\n\nAgainst the YAURILO 30A below, the Surge Guard handles both legs of a 50 amp service and uses mechanical interlocking contactors, so the shore and generator sides stay electrically separated at every moment. When you shut the generator down, shore power returns after a short 3 to 4 second delay, which keeps the lights and fridge interruption brief. A time delay at power up also protects equipment when the switch first energizes.\n\nThis is the switch for 50 amp motorhomes and fifth wheels with an onboard or permanently wired generator. It suits owners replacing a failed factory transfer switch or adding a generator to a 50 amp rig. Its clear delay behavior makes it predictable to live with.",
    "specs": [
      "50 A, 120/240 V",
      "30 second generator delay",
      "Mechanical interlocking contactors"
    ],
    "pros": [
      "Handles both legs of a 50 amp RV service",
      "Thirty second delay lets the generator stabilize first",
      "Mechanical interlocks keep the two sources separated",
      "Shore power returns within seconds of generator shutdown"
    ],
    "cons": [
      "Requires permanent hardwired installation in the coach",
      "Most expensive of the three RV picks here"
    ],
    "bestFor": "50 amp motorhomes and fifth wheels"
  },
  {
    "id": "best-automatic-transfer-switch-for-rv-2",
    "rank": 2,
    "badge": "Best for 30 Amp Rigs",
    "name": "30 Amp Automatic Transfer Switch for RV Travel Trailer Camping Van",
    "price": "$61.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41kAVXMFpRL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FX4FRX3T?tag=rvgearlab-amz-20",
    "description": "The YAURILO 30A is a 120 volt automatic transfer switch made for RVs, travel trailers, camping vans and other 30 amp setups. When the onboard generator or a backup source starts, it switches the AC appliances over automatically. It is designed to integrate inverters, shore power and generators in one system.\n\nCompared with the Surge Guard 50A above, the YAURILO covers a single 30 amp leg at a much lower price, matching the electrical service on most travel trailers and many compact motorhomes. It uses a 20 to 30 second delay to let generator voltage stabilize, and a safety interlock that combines mechanical and electrical functions. Pre-punched mounting holes simplify installation without reworking existing wiring.\n\nPick the YAURILO 30A for a travel trailer, van or truck camper running a generator or inverter alongside shore power. It suits DIY builders who want automatic switching on a 30 amp system. Its plastic and copper construction resists impact and runs with low heat.",
    "specs": [
      "30 A, 120 V",
      "20 to 30 second delay",
      "Mechanical and electrical interlock"
    ],
    "pros": [
      "Matches the 30 amp service on most travel trailers",
      "Delay of 20 to 30 seconds protects appliances",
      "Combined mechanical and electrical interlock for safety",
      "Pre-punched holes make mounting straightforward with no rewiring"
    ],
    "cons": [
      "Single 30 amp leg cannot serve a 50 amp coach",
      "Source priority order is not spelled out on the listing"
    ],
    "bestFor": "Travel trailers and 30 amp vans"
  },
  {
    "id": "best-automatic-transfer-switch-for-rv-3",
    "rank": 3,
    "badge": "Best for Inverter Circuits",
    "name": "AC120V 15Amp Automatic Transfer Switch",
    "price": "$82.00",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/411O1iVZJML._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DZ2C65G6?tag=rvgearlab-amz-20",
    "description": "The HCDC 15A Inline is a compact automatic transfer relay that switches a single circuit between two AC sources: shore or utility power on one input and an inverter or generator on the other. It operates from 90 to 135 volts at 50 or 60 Hz, with a maximum current of 15 amps. Its transfer time is under 30 milliseconds, fast enough that most computers and smart devices keep running.\n\nWhere the Surge Guard 50A and YAURILO 30A above switch the whole coach, the HCDC is built for a single branch circuit, such as a residential fridge or a set of outlets fed by an inverter, and it switches live and neutral together using four high-power SPST relays that avoid the arcing problems of DPDT relays. It sits in an IP68 polycarbonate enclosure with silicone seals and 304 stainless screws, with 19 inch pre-wired cables and a NEMA 5-15P plug on one input.\n\nChoose the HCDC 15A Inline if you added an inverter to run part of your RV and want that circuit to fall back to shore power automatically. It suits van builders and RV owners powering a fridge or office outlets. Its near-instant transfer keeps laptops and routers online.",
    "specs": [
      "15 A, 90 to 135 V",
      "Under 30 ms transfer",
      "IP68 polycarbonate enclosure"
    ],
    "pros": [
      "Switches in under 30 ms, so electronics stay on",
      "Switches live and neutral together on four relays",
      "IP68 sealed enclosure suits damp bays",
      "Pre-wired cables with a 5-15 plug simplify hookup"
    ],
    "cons": [
      "Fifteen amp limit covers one circuit, not the whole RV",
      "No generator warm-up delay for whole-coach use"
    ],
    "bestFor": "Inverter-fed fridges and outlets"
  }
];

export const howWeEvaluated = [
  {
    "title": "RV-appropriate rating",
    "description": "We kept only switches rated for RV service, at 50 amp, 30 amp or single-circuit levels. Home standby switches with 200 amp service entrance ratings and DIN-rail panel switches were set aside."
  },
  {
    "title": "Time delay behavior",
    "description": "We compared how long each switch waits before moving load to the generator and how quickly it returns to shore power. A stated delay counted as a real safety feature for appliances."
  },
  {
    "title": "Interlocking and switching method",
    "description": "We looked at whether each unit describes mechanical interlocks or switches live and neutral together. Clear switching design ranked higher than vague claims."
  },
  {
    "title": "Installation fit",
    "description": "We compared permanent hardwired units against inline plug-in designs and noted enclosure ratings. Each pick earned a place for the install type it suits."
  }
];

export interface HowToChooseSection {
  subheading: string;
  intro?: string;
  table?: { headers: string[]; rows: string[][] };
  cards?: { label: string; text: string }[];
  note?: string;
}

export const howToChoose: HowToChooseSection[] = [
  {
    "subheading": "By RV Electrical Service",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "50 amp motorhome or fifth wheel",
          "Surge Guard 50A",
          "Its 120/240 volt rating and interlocked contactors serve both legs of the panel"
        ],
        [
          "30 amp travel trailer or van",
          "YAURILO 30A",
          "A 120 volt 30 amp switch with a 20 to 30 second generator delay"
        ],
        [
          "Single inverter-fed circuit",
          "HCDC 15A Inline",
          "Its 15 amp relay switches one circuit in under 30 milliseconds"
        ]
      ]
    }
  },
  {
    "subheading": "By Budget",
    "table": {
      "headers": [
        "Budget",
        "Recommended pick"
      ],
      "rows": [
        [
          "Entry of this shortlist",
          "YAURILO 30A"
        ],
        [
          "Mid of this shortlist",
          "HCDC 15A Inline"
        ],
        [
          "Top of this shortlist",
          "Surge Guard 50A"
        ]
      ]
    }
  },
  {
    "subheading": "Whole-Coach Switch vs Single-Circuit Relay",
    "cards": [
      {
        "label": "Whole coach",
        "text": "Hardwired switches move the entire RV between shore and generator with a warm-up delay. The Surge Guard 50A and YAURILO 30A work this way."
      },
      {
        "label": "Single circuit",
        "text": "An inline relay switches one circuit, often an inverter output, with near-instant transfer. The HCDC 15A Inline is built for this job."
      }
    ],
    "note": "If you are adding a generator to the whole RV, buy the switch that matches your service, such as the Surge Guard 50A for 50 amp rigs."
  },
  {
    "subheading": "By Priority Feature",
    "table": {
      "headers": [
        "Best pick",
        "Recommended pick"
      ],
      "rows": [
        [
          "Generator priority with a 30 second delay",
          "Surge Guard 50A"
        ],
        [
          "Mechanical and electrical interlock on 30 amps",
          "YAURILO 30A"
        ],
        [
          "Near-instant transfer for electronics",
          "HCDC 15A Inline"
        ],
        [
          "Waterproof sealed housing",
          "HCDC 15A Inline"
        ]
      ]
    }
  },
  {
    "subheading": "For Replacing a Factory Transfer Switch Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "The same amp rating and voltage as the original switch, a stated generator delay, interlocked contactors and a body that fits the existing compartment."
      },
      {
        "label": "In this comparison",
        "text": "The Surge Guard 50A is the drop-in choice for a 50 amp coach, and the YAURILO 30A suits a 30 amp trailer with its pre-punched mounting holes."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the Surge Guard 50A if your rig has 50 amp service, since it handles both legs with mechanical interlocks and clearly defined delays."
      },
      {
        "label": "Save if",
        "text": "Save with the YAURILO 30A on a 30 amp trailer, or the HCDC 15A Inline if you only need one inverter circuit to switch automatically."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Amp rating matched to the rig",
    "explanation": "A transfer switch must carry the full service of the RV, so a 50 amp coach needs a 50 amp switch and a 30 amp trailer needs a 30 amp one. An undersized switch overheats or trips, and an oversized home unit simply does not fit the coach. The 50 amp service is 120/240 volts on two legs, while 30 amp is one 120 volt leg. Check your RV's shore cord and main breaker, then match it to a switch like the Surge Guard 50A or YAURILO 30A."
  },
  {
    "criterion": "Generator start delay",
    "explanation": "A generator's voltage and frequency wobble for a few seconds after it starts. A transfer switch with a time delay waits for the generator to settle before moving the load, which protects air conditioner compressors and electronics. The Surge Guard 50A waits 30 seconds and the YAURILO 30A waits 20 to 30 seconds. Look for a stated delay in seconds on the listing, and avoid whole-coach switches with none."
  },
  {
    "criterion": "Interlocking between sources",
    "explanation": "An interlock keeps shore power and generator power from ever connecting to each other at the same time. Without it, a fault could backfeed the generator into the campground or the pedestal into the generator, damaging both. Mechanical interlocking contactors, as on the Surge Guard 50A, physically block that overlap. Read the listing for interlock wording, and treat a whole-coach switch that does not mention one with caution."
  },
  {
    "criterion": "Transfer speed for electronics",
    "explanation": "Transfer speed is how long the load is without power during the switch. Whole-coach switches typically drop power for the length of their delay, which is fine for lights and appliances. Computers, routers and some residential fridges prefer a near-instant switch. The HCDC 15A Inline transfers in under 30 milliseconds, which suits a circuit fed by an inverter."
  },
  {
    "criterion": "Shore return behavior",
    "explanation": "When the generator shuts down, the switch should return to shore power quickly and cleanly. A long gap means the fridge, furnace fan and electronics restart unnecessarily. The Surge Guard 50A returns to shore power within 3 to 4 seconds of generator shutdown. Look for a return delay figure on the listing, and favor a short one for comfort."
  },
  {
    "criterion": "Installation type",
    "explanation": "Whole-coach switches are hardwired inside the RV between the shore cord, the generator and the main panel. Inline switches plug into an existing circuit and need far less work. Hardwired installs should be done to the RV maker's wiring and local code, and a mistake can be dangerous. Check whether the listing describes permanent mounting, like the Surge Guard 50A, or pre-wired cords, like the HCDC 15A Inline, and choose by your skills."
  }
];

export const faq = [
  {
    "q": "Can I use a 30 amp transfer switch in a 50 amp RV?",
    "a": "No, a 50 amp RV has two 120 volt legs and a much higher load, and a 30 amp switch is built for one leg. It would overheat or fail to supply half the panel. A 50 amp coach needs a 50 amp switch like the Surge Guard 50A. The YAURILO 30A is the right size for a 30 amp trailer."
  },
  {
    "q": "What is the most common mistake when buying an RV transfer switch?",
    "a": "Buying a home generator transfer switch is the classic error. Those units carry 200 amp service entrance ratings and are designed for a house panel, not an RV. An RV needs a 30 or 50 amp switch built for shore and generator inputs, such as the YAURILO 30A or Surge Guard 50A. Check the listing for RV or motorhome use before ordering."
  },
  {
    "q": "Is a whole-coach switch worth it over an inline relay?",
    "a": "It is worth it if you want the entire RV to run on the generator automatically. The Surge Guard 50A moves every circuit with a protective delay. If you only need one inverter-fed circuit, such as a residential fridge, the HCDC 15A Inline is simpler and cheaper. Many inverter chargers also include their own transfer relay, so check your inverter first."
  },
  {
    "q": "How is an RV automatic transfer switch installed?",
    "a": "A whole-coach switch is wired between the shore power cord, the generator output and the main distribution panel. The Surge Guard 50A is a permanent hardwired install, and the YAURILO 30A provides pre-punched holes for mounting. Disconnect all power sources before starting, and follow the RV maker's wiring diagram. If you are not confident with AC wiring, have a qualified RV technician do it."
  },
  {
    "q": "Why does my generator take 30 seconds to power the RV?",
    "a": "That pause is the transfer switch's time delay, and it is intentional. It lets the generator's voltage and frequency settle before load is applied. The Surge Guard 50A waits 30 seconds and the YAURILO 30A waits 20 to 30 seconds. Starting the air conditioner only after the transfer completes also eases the generator's load."
  },
  {
    "q": "How do I know my transfer switch is failing?",
    "a": "Common signs are power that does not switch when the generator starts, buzzing or chattering from the switch, or a burnt smell from the compartment. Loose or heat-darkened wire connections are another warning. A replacement like the Surge Guard 50A or YAURILO 30A should match the original's rating. For a single inverter circuit, the sealed HCDC 15A Inline is a straightforward swap."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Cell Booster for Fifth Wheel",
    "href": "/power-electrical/best-rv-cell-booster-for-fifth-wheel"
  },
  {
    "title": "Best DC to DC Charger for RV",
    "href": "/power-electrical/best-dc-to-dc-charger-for-rv"
  },
  {
    "title": "Best DC to DC Charger for Lithium",
    "href": "/power-electrical/best-dc-to-dc-charger-for-lithium"
  },
  {
    "title": "Best 30 Amp to 50 Amp Adapter",
    "href": "/power-electrical/best-30-amp-to-50-amp-adapter"
  }
];
