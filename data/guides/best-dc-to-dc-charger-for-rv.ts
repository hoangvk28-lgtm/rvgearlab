export const guideSlug = "best-dc-to-dc-charger-for-rv";
export const guideTitle = "5 Best DC to DC Charger for RV in 2026";
export const metaTitle = "Best DC to DC Charger for RV in 2026";
export const metaDescription = "Five DC to DC chargers for RV house batteries compared on amp rating, battery support, solar input and mounting, for charging from the alternator.";
export const mainKeyword = "best dc to dc charger for rv";
export const introParagraphs = [
  "Driving should refill your RV house battery, and on older rigs a simple isolator or the trailer's 7 pin charge line did a passable job. Modern trucks and motorhome chassis often use smart alternators that drop their voltage once the starter battery is full, and a long wire run back to a trailer loses more voltage along the way. The result is a house battery that arrives at camp barely charged after hours on the highway.",
  "A DC to DC charger sits between the vehicle and the house battery and turns whatever voltage reaches it into a proper multi-stage charge. That works for flooded, AGM, gel and lithium banks alike, which is why this list focuses on chargers that handle several battery types rather than one chemistry. We compared amp ratings against typical house banks and alternators, how each unit knows when the engine is running, whether it accepts solar, and where it can be mounted.",
  "The shortlist runs from a weatherproof 40 amp unit that can live in an engine bay to a compact 25 amp charger for smaller banks. Each pick is placed by the kind of RV and battery it suits, so a weekend travel trailer owner and a full-time motorhome owner can both find a clear match."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/31c7gz1n-oL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-dc-to-dc-charger-for-rv-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Schumacher Electric SDC371 Smart Battery Charger and Maintainer",
    "price": "$59.95",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31c7gz1n-oL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BGPLM8L7?tag=rvgearlab-amz-20",
    "description": "The Schumacher SDC371 is a 40 amp, 12 volt DC to DC charger that charges an auxiliary battery from either the vehicle's alternator or solar panels. A solar priority button switches between the two sources. Its intelligent three-stage charging works with standard flooded, AGM, gel, calcium and lithium batteries, which covers nearly any house bank you will find in an RV.\n\nCompared with the Renogy 40A below, the SDC371 matches the 40 amp output and adds a solar input plus an IP66 weatherproof rating. It is designed for permanent installation in an engine compartment, on a chassis rail or inside the cabin, and it keeps delivering its 40 amp charge in heat up to 80 degrees C (176 degrees F). It also lands near the entry end of this list on price, which makes it the strongest value here.\n\nThis is the charger for RV owners who want one unit that will handle whatever battery they run now and whatever they upgrade to later. Motorhome owners can mount it close to the alternator, and truck camper owners can put it under the hood. The solar input means one box handles both charging sources.",
    "specs": [
      "40 A, 12 V output",
      "Alternator or solar input",
      "IP66 weatherproof housing"
    ],
    "pros": [
      "Charges flooded, AGM, gel, calcium and lithium batteries",
      "Solar input with a priority button adds a second source",
      "IP66 rating allows engine bay or chassis rail mounting",
      "Rated to deliver full output up to 176 degrees F"
    ],
    "cons": [
      "No Bluetooth monitoring option is mentioned",
      "Solar input type is not detailed on the listing"
    ],
    "bestFor": "Any battery type, engine bay mounting"
  },
  {
    "id": "best-dc-to-dc-charger-for-rv-2",
    "rank": 2,
    "badge": "Best Starter Protection",
    "name": "Renogy 40A DC-DC Battery Charger 12V Multi-Stage for Lithium/AGM/Gel",
    "price": "$169.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31DUExjUadL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D78W7CSV?tag=rvgearlab-amz-20",
    "description": "The Renogy 40A is a second-generation 12 volt DC to DC charger rated at 94% efficiency, with smart three-stage charging for lithium, AGM and gel batteries. Built-in alternator detection means it charges when the engine is running and rests when it stops. That protects the starter battery from being pulled down while the RV sits at camp.\n\nAgainst the Schumacher SDC371 above, the Renogy focuses on alternator charging and monitoring rather than a solar input. Its compact wall-mount body is laid out internally to keep safe spacing between components, and it adds a LiFePO4 activation feature that can wake a lithium battery after its protection circuit has shut it down. With the optional BT-2 module, you can adjust settings and watch charging through Renogy's app.\n\nPick the Renogy 40A if you run a mixed or lithium house bank and want app-based monitoring alongside other Renogy gear. It suits motorhome and van owners who already use Renogy's monitoring ecosystem. Its alternator detection is a good fit for anyone worried about a dead starter battery.",
    "specs": [
      "40 A, 94% efficiency",
      "Alternator detection built in",
      "Optional Bluetooth via BT-2"
    ],
    "pros": [
      "Charges only with the engine running, protecting the starter",
      "LiFePO4 activation can wake a protected lithium battery",
      "Bluetooth monitoring available through Renogy's app",
      "Compact wall-mount design suits interior compartments"
    ],
    "cons": [
      "The BT-2 Bluetooth module is sold separately",
      "No solar input on this alternator-only unit"
    ],
    "bestFor": "App monitoring and starter battery safety"
  },
  {
    "id": "best-dc-to-dc-charger-for-rv-3",
    "rank": 3,
    "badge": "Best Adjustable Current",
    "name": "LiTime 12V 40A DC-DC Lithium Battery Charger",
    "price": "$140.39",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41uXFTYW+OL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FN3XM8MM?tag=rvgearlab-amz-20",
    "description": "The LiTime 40A is a 12 volt DC to DC charger with a 14.6 volt output and M8 terminals, built for LiFePO4, AGM, gel, SLA and calcium batteries. It switches profiles by battery type, using two-stage constant current and constant voltage for lithium and three-stage bulk, absorption and float for lead acid. A built-in cooling fan keeps it running at full current.\n\nNext to the Renogy 40A above, the LiTime adds a low-current port that limits output to 20 amps, which is handy when a small alternator or a long wire run is better matched to a gentler draw. It can also power DC loads directly, not just charge batteries. It sits a little below the Renogy on price while matching its 40 amp rating.\n\nChoose the LiTime 40A for RVs with a modest alternator or a long run back to the trailer, where dialing current down protects the vehicle's charging system. It suits owners who want one charger that works now with lead acid and later with lithium. Its protections cover over-voltage, low voltage, short circuit, reverse polarity and over-temperature.",
    "specs": [
      "40 A or 20 A output",
      "14.6 V lithium charge voltage",
      "M8 terminals, cooling fan"
    ],
    "pros": [
      "Low-current port limits output to 20 amps on small alternators",
      "Separate charge profiles for lithium and lead acid",
      "Can power 12 volt loads directly as well as charge",
      "Full suite of electrical protections built in"
    ],
    "cons": [
      "Cooling fan adds some noise near living space",
      "No solar input on this unit"
    ],
    "bestFor": "Small alternators and long wire runs"
  },
  {
    "id": "best-dc-to-dc-charger-for-rv-4",
    "rank": 4,
    "badge": "Best Solar Combo",
    "name": "GOOSUO 12V 20A DC-DC Battery Charger with MPPT",
    "price": "$69.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41fBHvUSYAL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HJCFRD5Y?tag=rvgearlab-amz-20",
    "description": "The GOOSUO 20A MPPT is a dual-input charger that tops up an auxiliary battery from the alternator or from solar panels through a built-in MPPT controller. It supports AGM, gel, lead acid, calcium and LiFePO4 batteries, with a battery type selector and two-stage charging for lithium. Its IP68 rating makes it the most water-resistant unit on this list.\n\nCompared with the LiTime 40A above, the GOOSUO halves the output to 20 amps and adds MPPT solar charging in the same box. That suits compact house banks and owners who want to stop running a separate solar controller. At 7.6 by 4.7 by 1.4 inches and 1.8 lbs, it fits in tight spaces where a larger charger will not.\n\nThis charger is right for small travel trailers, pop-ups and truck campers with a single house battery and a portable or roof solar panel. It suits budget-minded owners who want alternator and solar charging without two separate devices. The IP68 enclosure also makes exterior mounting less of a worry.",
    "specs": [
      "20 A with MPPT solar",
      "IP68 waterproof rating",
      "1.8 lbs, compact body"
    ],
    "pros": [
      "MPPT solar input replaces a separate charge controller",
      "IP68 enclosure handles wet exterior mounting spots",
      "Small 1.8 lb body fits tight battery compartments"
    ],
    "cons": [
      "Twenty amps refills a large bank slowly",
      "Solar input voltage limits are not stated on the listing"
    ],
    "bestFor": "Small trailers with a solar panel"
  },
  {
    "id": "best-dc-to-dc-charger-for-rv-5",
    "rank": 5,
    "badge": "Best for Small Banks",
    "name": "Schumacher Electric Smart Battery Charger and Maintainer",
    "price": "$45.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41yMIyRM6wL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BGSV82LM?tag=rvgearlab-amz-20",
    "description": "The Schumacher SDC370 is a 25 amp, 12 volt DC to DC charger made to work with smart alternators, boosting their output so an auxiliary battery reaches a full charge. It uses three-stage charging and supports standard, AGM, gel, calcium and lithium batteries. Like its bigger sibling, it carries an IP66 weatherproof rating.\n\nAgainst the Schumacher SDC371 at the top of this list, the SDC370 trades 15 amps of output for the lowest price here. It keeps the same permanent-install design for the engine compartment, chassis rail or cabin, and it delivers its rated charge in heat up to 80 degrees C. A compact charger also puts less strain on a modest alternator and needs lighter wiring than a 40 amp unit.\n\nChoose the SDC370 for a single house battery or a small bank on a weekend trailer or camper van. It suits owners whose main concern is a smart alternator that will not finish the charge. It is also a simple upgrade from a basic battery isolator.",
    "specs": [
      "25 A, 12 V output",
      "Smart alternator compatible",
      "IP66 weatherproof housing"
    ],
    "pros": [
      "Lowest price charger on this list",
      "Works with smart alternators to finish the charge",
      "IP66 housing suits engine bay installs"
    ],
    "cons": [
      "Twenty-five amps is slow for large lithium banks",
      "No solar input on this model"
    ],
    "bestFor": "Single batteries and weekend trailers"
  }
];

export const howWeEvaluated = [
  {
    "title": "Battery chemistry range",
    "description": "We favored chargers that support several battery types, since RV owners often start on lead acid and move to lithium later. Units covering flooded, AGM, gel and lithium ranked highest."
  },
  {
    "title": "Amp rating against real banks",
    "description": "We compared 20, 25 and 40 amp outputs against common house battery sizes and alternator capacity. A unit that can turn current down earned credit for smaller alternators."
  },
  {
    "title": "Engine sensing and solar",
    "description": "We looked at how each charger detects a running engine and whether it accepts solar input. Built-in solar or MPPT counted as a real advantage for boondockers."
  },
  {
    "title": "Mounting and protection",
    "description": "We compared weatherproof ratings, size and protections against over-voltage, short circuits and heat. Chargers rated for engine bay or exterior use ranked higher for motorhomes."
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
    "subheading": "By RV Type and Battery Bank",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Motorhome with any battery type",
          "Schumacher SDC371",
          "Its 40 amp output, IP66 housing and five battery profiles suit engine bay mounting"
        ],
        [
          "Van or motorhome with app monitoring",
          "Renogy 40A",
          "Alternator detection and optional Bluetooth let you watch charging from your phone"
        ],
        [
          "Truck with a small alternator",
          "LiTime 40A",
          "A low-current port caps output at 20 amps to protect the alternator"
        ],
        [
          "Small trailer with a solar panel",
          "GOOSUO 20A MPPT",
          "Its MPPT input charges from solar and the alternator in one IP68 box"
        ],
        [
          "Single battery on a weekend rig",
          "Schumacher SDC370",
          "Its 25 amp output finishes a smart alternator's charge at the lowest price"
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
          "Schumacher SDC370 or Schumacher SDC371"
        ],
        [
          "Mid of this shortlist",
          "GOOSUO 20A MPPT or LiTime 40A"
        ],
        [
          "Top of this shortlist",
          "Renogy 40A"
        ]
      ]
    }
  },
  {
    "subheading": "Alternator Only vs Alternator Plus Solar",
    "cards": [
      {
        "label": "Alternator only",
        "text": "Alternator-only chargers focus on driving charge and leave solar to a separate controller. The Renogy 40A, LiTime 40A and Schumacher SDC370 work this way."
      },
      {
        "label": "Alternator plus solar",
        "text": "Dual-input chargers add a solar input so one unit charges while driving and while parked. The Schumacher SDC371 and GOOSUO 20A MPPT include solar inputs."
      }
    ],
    "note": "If you have no solar controller yet, the Schumacher SDC371 covers both sources in one unit."
  },
  {
    "subheading": "By Mounting Spot",
    "table": {
      "headers": [
        "Best pick",
        "Recommended pick"
      ],
      "rows": [
        [
          "Engine compartment or chassis rail",
          "Schumacher SDC371"
        ],
        [
          "Interior wall near the house battery",
          "Renogy 40A"
        ],
        [
          "Exterior spot exposed to water",
          "GOOSUO 20A MPPT"
        ],
        [
          "Small cabinet on a budget build",
          "Schumacher SDC370"
        ]
      ]
    }
  },
  {
    "subheading": "For Travel Trailers Charged From the Tow Vehicle Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "An amp rating your tow vehicle's alternator and wiring can support, mounted near the trailer battery, with heavy-gauge cable back to the truck."
      },
      {
        "label": "In this comparison",
        "text": "The LiTime 40A fits best because its 20 amp limit suits a long run from a truck alternator, while the GOOSUO 20A MPPT adds solar for days parked at camp."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the Renogy 40A if you want app monitoring and starter protection, or on the LiTime 40A if you need to switch between 40 and 20 amps."
      },
      {
        "label": "Save if",
        "text": "Save with the Schumacher SDC371 or Schumacher SDC370, which offer weatherproof housings and five battery profiles near the entry end of this list."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Smart alternator compatibility",
    "explanation": "Many newer vehicles use smart alternators that lower their voltage once the starter battery is full. A house battery wired straight to that alternator sees too little voltage to charge fully, even after a long drive. A DC to DC charger boosts the voltage to a correct charging level regardless. Look for smart alternator or variable voltage alternator support in the listing, as the Schumacher SDC370 states."
  },
  {
    "criterion": "Output amps for your bank",
    "explanation": "The amp rating sets how fast the charger refills the house battery while you drive. A 20 amp charger adds roughly 20 amp-hours per hour of driving, so a large bank takes all day, while a 40 amp unit halves that time. More current also asks more of the alternator and needs heavier cable. Match the rating to your battery size and alternator, and consider the LiTime 40A if you may need to limit current to 20 amps."
  },
  {
    "criterion": "Battery type profiles",
    "explanation": "Flooded, AGM, gel, calcium and lithium batteries each need different charge voltages and stages. Charging lithium on a lead acid profile can leave it undercharged, and charging lead acid at lithium voltages can overcharge it. A charger with selectable profiles lets you change batteries later without changing the charger. Check that the listing names your exact battery type, and look for separate lithium and lead acid stages like those on the GOOSUO 20A MPPT."
  },
  {
    "criterion": "Engine detection and trigger",
    "explanation": "A DC to DC charger must know when the engine is running so it does not drain the starter battery at camp. Some sense alternator voltage on their own, while others use an ignition wire. Without proper detection, a parked RV can pull the starter battery flat overnight. Look for alternator detection or engine detection in the listing, which the Renogy 40A calls out directly."
  },
  {
    "criterion": "Solar input option",
    "explanation": "Some DC to DC chargers include a solar input, so one box charges from the alternator while driving and from panels while parked. That saves the cost and space of a separate solar controller. MPPT solar inputs typically harvest more from a panel than simpler designs. Check whether the listing mentions solar or MPPT, as the GOOSUO 20A MPPT and Schumacher SDC371 do, and confirm panel voltage limits before wiring."
  },
  {
    "criterion": "Mounting location and wiring",
    "explanation": "Where the charger lives decides what rating it needs. Engine bays and chassis rails see heat, water and road spray, while a cabinet near the house battery stays dry. Long cable runs to a trailer lose voltage, and heavier gauge wire (a lower AWG number) carries charging current with less drop. Look for an IP66 or IP68 rating if you will mount outside, and plan cable size for the full amp rating."
  }
];

export const faq = [
  {
    "q": "Do I need a DC to DC charger if my RV already has an isolator?",
    "a": "You likely do if your vehicle has a smart alternator or your house battery is far from it. An isolator passes whatever voltage the alternator gives, which may be too low to finish charging. A DC to DC charger like the Schumacher SDC371 delivers a full multi-stage charge regardless. It also lets you switch battery types later without new hardware."
  },
  {
    "q": "What is the most common wiring mistake with DC to DC chargers?",
    "a": "Using cable that is too thin for the charger's rated current is the classic error. Thin cable drops voltage over a long run, which can make the charger cut out or deliver far less than its rating. A 40 amp unit like the Renogy 40A needs heavier wire than a 25 amp unit like the Schumacher SDC370. Size the cable and fuses for the full rated current and the actual run length."
  },
  {
    "q": "Is a 40 amp charger worth it over a 25 amp one?",
    "a": "It is worth it if you have a large house bank and drive only short legs between camps. A 40 amp charger such as the Schumacher SDC371 refills a bank about 60% faster than the 25 amp Schumacher SDC370. For a single battery and long drives, the smaller unit is enough and easier on the alternator. Make sure the alternator has spare capacity for the higher draw."
  },
  {
    "q": "Where should I mount the charger in a motorhome?",
    "a": "Mount it close to the house battery when you can, since a short output run keeps voltage loss low. Weatherproof units like the Schumacher SDC371 are rated for engine compartments and chassis rails if that is the only space available. Interior units like the Renogy 40A belong in a dry, ventilated compartment. Always add fuses near both batteries."
  },
  {
    "q": "Can a DC to DC charger drain my starter battery?",
    "a": "A properly installed one should not, because it only charges when it detects the engine running. The Renogy 40A uses built-in alternator detection for this. Problems usually come from wiring the trigger incorrectly or skipping the ignition sense wire on units that need one. Check the manual's wiring diagram before final installation."
  },
  {
    "q": "Will a DC to DC charger work with my travel trailer's 7 pin plug?",
    "a": "The 7 pin charge line can feed a small charger, but its thin wire limits current over the long run from the truck. For a 20 amp unit like the GOOSUO 20A MPPT, a dedicated heavier cable to the trailer works better. The LiTime 40A can be dialed down to 20 amps to match lighter wiring. A 40 amp charger generally needs its own heavy-gauge feed and connector."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Cell Booster for Fifth Wheel",
    "href": "/power-electrical/best-rv-cell-booster-for-fifth-wheel"
  },
  {
    "title": "Best DC to DC Charger for Lithium",
    "href": "/power-electrical/best-dc-to-dc-charger-for-lithium"
  },
  {
    "title": "Best 30 Amp to 50 Amp Adapter",
    "href": "/power-electrical/best-30-amp-to-50-amp-adapter"
  },
  {
    "title": "Best Automatic Transfer Switch for RV",
    "href": "/power-electrical/best-automatic-transfer-switch-for-rv"
  }
];
