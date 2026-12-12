export const guideSlug = "best-portable-rv-water-tank";
export const guideTitle = "2 Best Portable RV Water Tank in 2026";
export const metaTitle = "Best Portable RV Water Tank in 2026";
export const metaDescription = "Portable RV fresh water tanks on wheels compared by capacity, level indicator and spout, for refilling a rig at camp without moving it to the spigot.";
export const mainKeyword = "best portable rv water tank";
export const introParagraphs = [
  "A portable fresh water tank solves one specific boondocking problem: your RV is level and set up, the awning is out, and the fresh tank is running low while the nearest spigot is two hundred feet away. Rolling water to the rig beats breaking camp to drive to the fill station. It also helps at sites with a shared spigot that will not reach your inlet by hose.",
  "This guide covers fresh water only. Waste totes for black and gray water are a different product, and a tank that has ever held waste should never go back to carrying water you drink. Both picks here are marketed for either fresh water or sewage, so the rule is simple: buy one, mark it fresh, and never let it near a dump station.",
  "We compared wheeled tanks by capacity, how they empty into the RV, whether they show the water level, and how easily one person can move them full. Water weighs about 8.34 pounds per gallon, so capacity decides both how many trips you save and how hard each trip is on your back."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41vcFlBzYgL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-portable-rv-water-tank-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "YITAHOME 19.8 Gallon Large Capacity Portable Water Holding Tank",
    "price": "$119.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41vcFlBzYgL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BRT2FVLV?tag=rvgearlab-amz-20",
    "description": "The YITAHOME portable tank holds 19.8 gallons (75 liters) and rolls on a universal wheel at the top and a large wheel at the bottom, so one person can steer it full. A liquid level display on the body shows how much water is left, and multiple fill and drain openings speed up filling, emptying and rinsing. The integrated design needs no assembly, and a rotating spout pours without splashing.\n\nAgainst the SereneLife 10 Gallon, the YITAHOME carries close to two loads in one trip, which matters when you are refilling a 30 or 40 gallon RV tank. At roughly 165 pounds of water when full, it relies on its two-wheel steering setup to stay manageable on gravel. Its several openings also make it easier to rinse and air-dry between uses, which keeps fresh water tasting clean.\n\nThe YITAHOME 19.8 Gallon is the pick for boondockers who want to top off a fresh tank in as few trips as possible. It suits campers who stay put for several days and have a vehicle or wagon path to the spigot.",
    "specs": [
      "19.8 gallons (75 liters)",
      "Liquid level display",
      "Rotating spout, multiple openings"
    ],
    "pros": [
      "Nearly 20 gallons per trip cuts refill runs",
      "Level display shows how much water is left",
      "Steerable top wheel plus large bottom wheel",
      "Several openings make rinsing and drying easy"
    ],
    "cons": [
      "Full tank weighs roughly 165 pounds of water",
      "Listing does not state food-grade or BPA-free material",
      "Marketed for sewage too, so dedicate it to fresh"
    ],
    "bestFor": "multi-day boondocking stays"
  },
  {
    "id": "best-portable-rv-water-tank-2",
    "rank": 2,
    "badge": "Best Compact",
    "name": "SereneLife 10 Gal / 40L RV Water Tank",
    "price": "$95.26",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/418Uoidu0gL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DCKHHPLF?tag=rvgearlab-amz-20",
    "description": "The SereneLife tank holds about 10.5 gallons and rolls on large, strong wheels with a metal handle. It is built from tough PE plastic, has a level indicator, and a rotating spout plus a flexible hose for emptying into an RV inlet. Wide openings make filling, draining and washing straightforward.\n\nWhere the YITAHOME 19.8 Gallon maximizes capacity, the SereneLife keeps a full load near 88 pounds of water, which most adults can roll and lift onto a step. The included flexible hose is handy when the RV's gravity fill sits high on the side wall. It is also the entry pick on price in this guide.\n\nChoose the SereneLife 10 Gallon if you have a small fresh tank, a teardrop or van, or you prefer lighter loads you can lift onto a step. It stores easily in a bay and doubles as a water source for washing dishes at a picnic table.",
    "specs": [
      "About 10.5 gallons capacity",
      "Metal handle, large wheels",
      "Flexible hose and rotating spout"
    ],
    "pros": [
      "Full load near 88 pounds stays easy to roll",
      "Flexible hose reaches a high gravity fill port",
      "Metal handle feels sturdy on rough ground",
      "Lowest cost of the two tanks here"
    ],
    "cons": [
      "Half the capacity means more trips to the spigot",
      "Listing does not state food-grade or BPA-free material",
      "Sold for fresh water or sewage, so mark it fresh"
    ],
    "bestFor": "small rigs and vans"
  }
];

export const howWeEvaluated = [
  {
    "title": "Fresh water use",
    "description": "We kept only tanks that can carry potable water and dropped waste totes built for dump runs. Mixing fresh and waste use is the biggest mistake buyers make with this category."
  },
  {
    "title": "Capacity versus weight",
    "description": "We compared stated capacity against what a full tank weighs at 8.34 pounds per gallon. A tank you cannot move full is a tank you will only half fill."
  },
  {
    "title": "Emptying into the RV",
    "description": "We looked at spouts, hoses and openings that help water reach a gravity fill port. A rotating spout or hose that reaches the inlet avoids spills and wasted water."
  },
  {
    "title": "Level visibility and cleaning",
    "description": "We noted level indicators and wide openings. Knowing how much is left and being able to wash and dry the tank keep fresh water safe to drink."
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
    "subheading": "By Rig Size",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Large fresh tank on a travel trailer or fifth wheel",
          "YITAHOME 19.8 Gallon",
          "It carries 19.8 gallons per trip and shows the level on a built-in display."
        ],
        [
          "Teardrop, van or small truck camper",
          "SereneLife 10 Gallon",
          "Its 10.5 gallon load is enough for a small tank and weighs about 88 pounds full."
        ],
        [
          "Gravity fill port high on the side wall",
          "SereneLife 10 Gallon",
          "Its flexible hose reaches a high port without lifting the whole tank."
        ],
        [
          "Multi-day stay far from the spigot",
          "YITAHOME 19.8 Gallon",
          "Its larger capacity halves the number of trips across the site."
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
          "SereneLife 10 Gallon"
        ],
        [
          "Mid of this shortlist",
          "YITAHOME 19.8 Gallon"
        ]
      ]
    }
  },
  {
    "subheading": "Fewer Trips vs Lighter Loads",
    "cards": [
      {
        "label": "Fewer trips",
        "text": "A bigger tank moves more water per run but weighs about 165 pounds full. The YITAHOME 19.8 Gallon fits this group."
      },
      {
        "label": "Lighter loads",
        "text": "A smaller tank needs more runs but stays easy to roll and lift, near 88 pounds full. The SereneLife 10 Gallon fits this group."
      }
    ],
    "note": "On flat, paved sites take the YITAHOME 19.8 Gallon; on gravel or slopes the SereneLife 10 Gallon is easier."
  },
  {
    "subheading": "By Priority",
    "table": {
      "headers": [
        "Pick",
        "Recommended pick"
      ],
      "rows": [
        [
          "Most water per trip",
          "YITAHOME 19.8 Gallon"
        ],
        [
          "Lowest cost",
          "SereneLife 10 Gallon"
        ],
        [
          "Included hose for pouring",
          "SereneLife 10 Gallon"
        ],
        [
          "Several openings for fast rinsing",
          "YITAHOME 19.8 Gallon"
        ]
      ]
    }
  },
  {
    "subheading": "For Weeklong Boondocking Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Enough capacity to refill your RV tank in two or three trips, plus a level indicator so you know when to stop at the spigot."
      },
      {
        "label": "In this comparison",
        "text": "The YITAHOME 19.8 Gallon covers a 40 gallon fresh tank in about two runs and shows its level on the body."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more if you refill a large tank often: the YITAHOME 19.8 Gallon buys nearly double the capacity and multiple openings for faster rinsing."
      },
      {
        "label": "Save if",
        "text": "Save if your rig has a small tank or you camp on rough ground: the SereneLife 10 Gallon is the cheaper tank and includes a hose."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Fresh only, never waste",
    "explanation": "Portable water tanks and waste totes look alike, and many listings, including both picks here, say they can hold fresh water or sewage. Once a tank has held waste, it can never safely carry drinking water again, no matter how well you rinse it. Buy a dedicated tank for fresh water, label it clearly, and store it away from your sewer gear. If you also need to haul waste, buy a separate tote in a different color."
  },
  {
    "criterion": "Food-grade material",
    "explanation": "Fresh water containers should be food-grade, BPA-free polyethylene so they do not leach taste or chemicals into the water. Both the YITAHOME and SereneLife describe PE plastic, and neither listing states food-grade or BPA-free in plain words. That does not mean the material is unsafe, though it leaves the question open. Ask the seller or look for a food-grade or BPA-free mark on the tank itself before you drink from it."
  },
  {
    "criterion": "Capacity you can move",
    "explanation": "Water weighs about 8.34 pounds per gallon, so capacity translates directly into weight. A 19.8 gallon tank like the YITAHOME carries roughly 165 pounds of water when full, while the 10.5 gallon SereneLife carries about 88 pounds. Wheels make that weight movable on flat ground but not over curbs, steps or sand. Match the size to your terrain and strength, and to how many gallons your RV tank needs at each refill."
  },
  {
    "criterion": "How water gets into the RV",
    "explanation": "Most RVs have a gravity fill port on the side wall, and some only take water through a pressurized city inlet. A tank with a rotating spout or hose can pour into a gravity port, while a city inlet needs a 12V transfer pump. The SereneLife includes a flexible hose, and the YITAHOME has a rotating pouring spout. Look at where your fill port sits before you buy, and plan to add a small pump if your rig has no gravity fill."
  },
  {
    "criterion": "Level indicator",
    "explanation": "A level indicator shows how much water is left without opening the cap and peering in. It prevents overfilling at the spigot and tells you how many trips remain to fill the RV. Both picks here list a level indicator, with the YITAHOME describing a liquid level display on the body. Look for it in the product photos to see whether it is easy to read in daylight."
  },
  {
    "criterion": "Cleaning and drying",
    "explanation": "A fresh water tank that sits wet between trips can grow biofilm and start to taste stale. Wide or multiple openings let you rinse with a mild bleach solution and dry the inside completely. The YITAHOME lists multiple fill and drain openings, and the SereneLife lists wide openings for washing. Leave the caps off in storage so air can circulate, and sanitize at the start of each season."
  }
];

export const faq = [
  {
    "q": "Can I use the same portable tank for fresh water and gray water?",
    "a": "No. Even though the YITAHOME 19.8 Gallon and SereneLife 10 Gallon are both marketed for either use, a tank that has held waste water should never carry drinking water again. Bacteria hide in seams and caps where rinsing does not reach. Buy one tank for fresh water and a separate tote for waste, ideally in different colors."
  },
  {
    "q": "How do I get water from a portable tank into my RV?",
    "a": "If your RV has a gravity fill port, pour through it using the tank's spout or hose, such as the flexible hose that comes with the SereneLife 10 Gallon. If your rig only has a pressurized city inlet, you need a small 12V transfer pump between the tank and the inlet. Lift the tank onto a step or tailgate so gravity helps. Keep the spout clean and capped between uses."
  },
  {
    "q": "Is the YITAHOME worth it over the SereneLife?",
    "a": "If you refill a large fresh tank, yes. The YITAHOME 19.8 Gallon moves nearly twice as much water per trip and adds a level display. The tradeoff is weight, about 165 pounds full against about 88 pounds for the SereneLife 10 Gallon. On sand or slopes, the lighter tank is often the faster choice overall."
  },
  {
    "q": "How should I sanitize a portable fresh water tank?",
    "a": "Rinse it, then fill it with a mild solution of unscented household bleach and water and let it sit for several hours. Drain it through every opening, then rinse with fresh water until the smell is gone. The YITAHOME 19.8 Gallon's multiple openings and the SereneLife 10 Gallon's wide openings make this easier. Dry it with the caps off before storing."
  },
  {
    "q": "How full should I fill the tank before rolling it?",
    "a": "Fill it only as far as you can move it safely on that site's surface. A full YITAHOME 19.8 Gallon weighs about 165 pounds of water, and wheels do not help on stairs or soft sand. Two partial trips are safer than one strained trip. Use the level indicator so you stop at a weight you can control."
  },
  {
    "q": "Do these tanks hold up in sun and cold?",
    "a": "Both are built from PE plastic, which handles outdoor use well. Store them out of direct sun when not in use, since UV slowly weakens most plastics over the years. Never leave water in them below freezing, because ice can crack the walls or spout. Drain the YITAHOME 19.8 Gallon or SereneLife 10 Gallon fully before cold nights."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Winterizing Kit",
    "href": "/water-plumbing/best-rv-winterizing-kit"
  },
  {
    "title": "Best Low Flow RV Shower Head",
    "href": "/water-plumbing/best-low-flow-rv-shower-head"
  },
  {
    "title": "Best RV Black Tank Flush Valve",
    "href": "/water-plumbing/best-rv-black-tank-flush-valve"
  },
  {
    "title": "Best RV Fresh Water Tank",
    "href": "/water-plumbing/best-rv-fresh-water-tank"
  }
];
