export const guideSlug = "best-rv-antifreeze";
export const guideTitle = "2 Best RV Antifreeze in 2026";
export const metaTitle = "Best RV Antifreeze in 2026";
export const metaDescription = "A practical guide to the best RV antifreeze for winterizing, explaining burst ratings, how many gallons a rig needs and which pink fluid fits your plumbing.";
export const mainKeyword = "best rv antifreeze";
export const introParagraphs = [
  "Winterizing an RV comes down to one goal: making sure no plain water is left anywhere it can freeze, expand and split a pipe, a fitting or a pump housing. Blowing the lines out with air removes most of it, and pink RV antifreeze takes care of the traps, low spots and fixtures that air cannot fully clear. Get it right and spring startup is a flush and a sanitize, and get it wrong and you may be replacing cracked PEX and a water pump before the first trip.",
  "The number printed on every jug, such as minus 50 or minus 60, is the most misunderstood figure in RV maintenance. It is a burst protection rating, the temperature at which the fluid could expand enough to crack pipes, and not the point where it starts to turn to slush, which comes at a much warmer temperature. The fluid also matters as much as the rating, because RV antifreeze goes into lines that carry drinking water and must never be confused with the ethylene glycol coolant made for engines.",
  "This list is short on purpose. We kept only RV antifreeze listings that state a burst or freeze protection rating and describe what the fluid is made for, and we set aside multi-pack duplicates and listings that gave no product details at all. That leaves two clearly different options: a bulk supply for a full winterizing job and a single gallon for small rigs and top-ups."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/51GmpSLUeIL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-rv-antifreeze-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Trade Grade Premium Blend RV Antifreeze for Winterizing",
    "price": "$54.95",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51GmpSLUeIL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DF4BXR26?tag=rvgearlab-amz-20",
    "description": "Trade Grade Premium Blend is a pink RV and marine winterizing fluid rated for minus 60 degree Fahrenheit freeze protection, sold here as a four gallon pack. It uses a non-ethylene formulation containing 5 to 8 percent glycerol and a plant-derived additive, designed to shield tanks, pumps and hoses through the off-season.\n\nCompared with the SPLASH Antifreeze, its minus 60 rating gives a 10 degree deeper margin than SPLASH's minus 50, which matters in northern storage lots. The four gallon pack also covers a full winterizing job for most trailers in one order, with a spare gallon for traps and the toilet.\n\nThis is the pick for owners who winterize a full travel trailer, fifth wheel or motorhome each fall and want enough fluid on hand without a second trip to the store. It also suits boat owners and anyone closing up a vacation home, since it is made for marine plumbing, pools and spas as well.",
    "specs": [
      "Minus 60 F protection",
      "Four 1 gallon jugs",
      "Non-ethylene, glycerol blend"
    ],
    "pros": [
      "Minus 60 rating suits very cold storage climates",
      "Four gallons covers most trailers with fluid to spare",
      "Non-ethylene formula made for RV and marine plumbing",
      "Also works for boats, pools, spas and vacation homes"
    ],
    "cons": [
      "Not labeled propylene glycol, so check potable suitability",
      "Four gallons may be more than a small camper needs"
    ],
    "bestFor": "Full winterizing jobs in cold climates"
  },
  {
    "id": "best-rv-antifreeze-2",
    "rank": 2,
    "badge": "Best Single Gallon",
    "name": "SPLASH RV & Marine Antifreeze -50°F Burst Protection",
    "price": "$8.38",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41JxJJCyqfL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0834N3XWW?tag=rvgearlab-amz-20",
    "description": "SPLASH RV and Marine Antifreeze is a pink, single gallon winterizing fluid rated for minus 50 degree Fahrenheit burst protection. It is made for RVs, boats, pools, spas and seasonal plumbing, with a system protection formula that supports pipes, seals and components during winter storage.\n\nAgainst the Trade Grade Premium Blend, SPLASH lets you buy exactly the amount you need, one gallon at a time, which suits small campers, truck campers and teardrops with short plumbing runs. It is also the easy way to top up traps, toilets and drains after a mid-winter trip without opening a full multi-pack.\n\nThis is the right choice for owners of small rigs, for anyone who blows out lines with air and only needs fluid for traps, and for keeping a spare jug in the bay. At the entry point of this list, it is a low-cost way to cover the last few fixtures.",
    "specs": [
      "Minus 50 F burst protection",
      "1 gallon jug",
      "RV, marine and seasonal use"
    ],
    "pros": [
      "Buy one gallon at a time, exactly as needed",
      "Minus 50 burst rating covers most storage climates",
      "Formula supports pipes and seals during winter storage",
      "Handy for topping up traps after winter trips"
    ],
    "cons": [
      "Base fluid type is not named on the listing",
      "Larger rigs need several jugs for a full winterize"
    ],
    "bestFor": "Small campers and top-ups"
  }
];

export const howWeEvaluated = [
  {
    "title": "Stated protection rating",
    "description": "We compared listings for a clear burst or freeze protection figure in degrees Fahrenheit. A jug without a rating gives you no way to judge whether it suits your storage climate."
  },
  {
    "title": "What the fluid is made for",
    "description": "We evaluated whether each product is described as RV and marine winterizing fluid for plumbing, as opposed to engine coolant. Only fluids sold for water systems belong in RV lines."
  },
  {
    "title": "Chemistry disclosure",
    "description": "We looked at what each listing says about its base fluid, such as non-ethylene or glycerol content. More detail helps you judge taste, odor and seal compatibility."
  },
  {
    "title": "Quantity for the job",
    "description": "We compared pack sizes against the 2 to 3 gallons a typical trailer uses with the water heater bypassed. Both a bulk pack and a single gallon earned a place for different rig sizes."
  },
  {
    "title": "Complete listings only",
    "description": "We set aside listings that gave no product details beyond a title, along with duplicate pack sizes of the same fluid. Every pick here describes its intended use and rating."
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
    "subheading": "By Rig Size and Climate",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Full trailer or fifth wheel winterize",
          "Trade Grade Premium Blend",
          "Its four gallon pack covers the 2 to 3 gallons most trailers use, plus a spare."
        ],
        [
          "Very cold storage lot",
          "Trade Grade Premium Blend",
          "It carries a minus 60 degree Fahrenheit freeze protection rating."
        ],
        [
          "Teardrop or truck camper",
          "SPLASH Antifreeze",
          "Its single gallon jug with minus 50 burst protection matches short plumbing runs."
        ],
        [
          "Lines blown out with air, traps only",
          "SPLASH Antifreeze",
          "One minus 50 gallon covers sinks, shower and toilet traps."
        ],
        [
          "Boat and RV winterized together",
          "Trade Grade Premium Blend",
          "Its non-ethylene formula is made for both RV and marine plumbing."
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
          "SPLASH Antifreeze"
        ],
        [
          "Mid of this shortlist",
          "Trade Grade Premium Blend"
        ]
      ]
    }
  },
  {
    "subheading": "Bulk Pack vs Single Gallon",
    "cards": [
      {
        "label": "Bulk pack",
        "text": "The Trade Grade Premium Blend four gallon pack covers a whole trailer in one purchase with a deeper minus 60 rating."
      },
      {
        "label": "Single gallon",
        "text": "The SPLASH Antifreeze gallon lets you buy exactly what a small rig or a trap top-up needs, with minus 50 burst protection."
      }
    ],
    "note": "For a full winterize on a standard trailer, the Trade Grade Premium Blend is the simpler buy."
  },
  {
    "subheading": "By Protection Rating",
    "table": {
      "headers": [
        "Pick",
        "Recommended pick"
      ],
      "rows": [
        [
          "Deepest rating for extreme cold",
          "Trade Grade Premium Blend"
        ],
        [
          "Standard rating for most climates",
          "SPLASH Antifreeze"
        ],
        [
          "Spare jug for winter trips",
          "SPLASH Antifreeze"
        ]
      ]
    }
  },
  {
    "subheading": "For Winter Camping Between Trips Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A single gallon you can carry in the bay to refill traps and the toilet after each use."
      },
      {
        "label": "In this comparison",
        "text": "The SPLASH Antifreeze gallon is the better fit here, because a minus 50 single jug tops up drains after a winter weekend without opening the Trade Grade Premium Blend pack."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spending more on the Trade Grade Premium Blend four gallon pack buys a deeper minus 60 rating, a disclosed non-ethylene glycerol formula and enough fluid to winterize a full trailer in one go."
      },
      {
        "label": "Save if",
        "text": "The SPLASH Antifreeze gallon is the entry point of this list and is all a teardrop, truck camper or air-blown system needs for traps and fixtures."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Burst rating, not slush point",
    "explanation": "The burst rating is the temperature at which antifreeze could expand enough to crack pipes, and it is the number printed largest on the jug. The slush point, where the fluid starts to thicken, is much warmer, so a minus 50 fluid can turn slushy long before that temperature without damaging anything. Common ratings are minus 50 and minus 60 degrees Fahrenheit, and either covers storage in most of the United States. Read the label carefully and choose the deeper rating only if your storage lot sees extreme cold."
  },
  {
    "criterion": "Propylene glycol versus other bases",
    "explanation": "The base fluid decides how the antifreeze tastes, smells and treats rubber seals in your plumbing. Ethanol blends are cheaper but can leave a taste or smell and dry out seals, while propylene glycol is gentler on seals and the usual choice for potable lines. Some fluids use other bases, such as glycerol blends, and should describe their formulation clearly. Look for the base fluid on the label, and when it is not named, ask the seller before putting it in drinking water lines."
  },
  {
    "criterion": "Never automotive coolant",
    "explanation": "Automotive antifreeze is ethylene glycol, which is toxic and made for engine cooling systems, not water lines. Putting it in RV plumbing can contaminate the fresh water system with a poison that is very hard to flush out completely. RV antifreeze is dyed pink to help tell it apart, and a non-ethylene label is a useful extra signal. Only buy fluid sold specifically for RV, marine or potable plumbing, and never top up the system from a jug in the garage meant for a car."
  },
  {
    "criterion": "Gallons your rig needs",
    "explanation": "The amount of antifreeze depends on the length of your plumbing and whether you bypass the water heater. Skipping the bypass means filling a 6 to 10 gallon heater with fluid, which wastes several jugs and adds nothing useful. Most trailers use 2 to 3 gallons with the heater bypassed, while larger motorhomes with washers and extra bathrooms need more. Count your fixtures, check for a bypass valve, and buy at least one gallon more than you expect to use."
  },
  {
    "criterion": "Water heater bypass",
    "explanation": "A water heater bypass is a set of valves that routes water around the heater tank so antifreeze flows only through the lines. Without a bypass, you must drain the heater and then fill it with antifreeze or leave it drained, both of which add work and cost. Bypassing a 6 to 10 gallon heater keeps the job close to the 2 to 3 gallon figure for most trailers. Check behind the heater access panel for bypass valves before you buy fluid, and install a bypass kit if your rig lacks one."
  },
  {
    "criterion": "Pump or pump converter",
    "explanation": "Antifreeze has to be drawn into the lines, either through a winterizing siphon on the water pump or a hand pump connected to the city water inlet. Without a way to pull fluid from the jug, you end up pouring it into the fresh tank, which wastes gallons diluting it. Using the onboard pump with a siphon hose keeps usage near the 2 to 3 gallon range on a typical trailer. Check whether your pump has a winterizing valve before winterizing day so you buy the right amount."
  }
];

export const faq = [
  {
    "q": "Is pink RV antifreeze safe for my fresh water lines?",
    "a": "RV antifreeze is made for water systems, but you should still check what the fluid is made of before it goes into drinking water lines. Propylene glycol is the usual choice for potable plumbing, and neither the Trade Grade Premium Blend nor the SPLASH Antifreeze names propylene glycol on its listing. Trade Grade states a non-ethylene formula with 5 to 8 percent glycerol and a plant-derived additive. Flush the system thoroughly in spring regardless, and sanitize the fresh tank before drinking from it."
  },
  {
    "q": "What is the most common winterizing mistake with antifreeze?",
    "a": "The most common mistake is forgetting to bypass the water heater, which pulls 6 to 10 gallons of antifreeze into a tank that only needs to be drained. That turns a 2 to 3 gallon job into a much larger one and can empty even a four gallon Trade Grade Premium Blend pack. The second mistake is using automotive coolant, which is toxic ethylene glycol and never belongs in RV water lines. Always bypass the heater first and buy only fluid sold for RV and marine plumbing, like SPLASH Antifreeze."
  },
  {
    "q": "Is a minus 60 rating worth it over minus 50?",
    "a": "For most of the United States, a minus 50 burst rating like the one on SPLASH Antifreeze is plenty, since few storage lots ever see that temperature. The minus 60 rating on the Trade Grade Premium Blend adds margin for the far north and high mountain areas. Remember these are burst ratings, not slush points, so both fluids protect pipes well below the temperature where they start to thicken. Pick the deeper rating if your rig sits in extreme cold or if you dilute the fluid with leftover water in the lines."
  },
  {
    "q": "How do I winterize an RV with antifreeze?",
    "a": "Drain the fresh, gray and black tanks, drain the water heater and set its bypass valves, then blow out the lines with air if you can. Attach a siphon hose to the pump's winterizing valve and drop it into a jug such as the Trade Grade Premium Blend. Run the pump and open each faucet, hot side then cold, until pink fluid appears, and flush the toilet until it runs pink. Finish by pouring a cup of SPLASH Antifreeze or similar fluid into each drain trap."
  },
  {
    "q": "How much RV antifreeze should I buy?",
    "a": "Most trailers need 2 to 3 gallons with the water heater bypassed, while larger motorhomes with extra bathrooms or a washer need more. The Trade Grade Premium Blend four gallon pack covers that range with a spare for traps. Small rigs and air-blown systems may only need one gallon of SPLASH Antifreeze for the drains and toilet. It is always better to have an extra jug than to run out halfway through the job."
  },
  {
    "q": "What do I do with leftover antifreeze and in spring?",
    "a": "Store unopened jugs of SPLASH Antifreeze or Trade Grade Premium Blend in a cool, dry spot, out of reach of children and pets, for next season. In spring, run fresh water through every faucet and the toilet until the pink color and taste are gone, then sanitize the fresh water system. Drain the antifreeze into the gray or black tank and dump it at a station, not on the ground. Check local rules, since some campgrounds ask that larger amounts go to a dump station only."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Sewer Hose Rinser",
    "href": "/water-plumbing/best-rv-sewer-hose-rinser"
  },
  {
    "title": "Best RV Tank Sensor Cleaner",
    "href": "/water-plumbing/best-rv-tank-sensor-cleaner"
  },
  {
    "title": "Best Compact Washers for Rvs",
    "href": "/water-plumbing/best-compact-washers-for-rvs"
  }
];
