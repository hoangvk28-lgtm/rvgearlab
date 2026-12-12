export const guideSlug = "best-compass-for-hiking";
export const guideTitle = "4 Best Compass for Hiking in 2026";
export const metaTitle = "Best Compass for Hiking in 2026";
export const metaDescription = "Hiking compasses compared by sighting design, liquid damping, glow markings and size, from lensatic military models to a carabiner pocket compass.";
export const mainKeyword = "best compass for hiking";
export const introParagraphs = [
  "A compass is the one navigation tool that never runs out of battery, loses signal or cracks on a rock. For hikers, it is the backup that matters when a phone dies, a watch fails or fog erases the trail. A compass works best when you know how to use it with a map, so the right choice is the one you will practice with before you need it. Learning a handful of skills, such as taking a bearing and following it, makes any of these compasses far more useful.",
  "Compasses come in two broad families. Baseplate compasses, the kind most orienteering guides teach, include a ruler and a rotating bezel for map work, and some adjust for magnetic declination. Lensatic compasses, the military style, use a hinged cover, a sighting wire and a prism or lens for taking precise bearings of distant objects. All four picks here are lensatic or pocket-style compasses, so they excel at bearings and quick direction checks rather than the detailed map plotting a baseplate compass offers. A baseplate compass is often the best fit for map work, so consider adding one if you plan to navigate off trail.",
  "Liquid damping, glow markings and waterproofing matter in practice. A liquid-filled capsule settles the needle quickly instead of swinging, luminous markings help at night, and a sealed case survives rain and drops. Keep any compass away from metal, magnets and electronics when you read it, because they can pull the needle off true. Use the notes below to match a compass to the way you navigate. Carry a paper map of your route as well, since a compass without a map tells you direction but not position."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41wPLgrpA0L._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-compass-for-hiking-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "AOFAR Military Compass AF-4580 Lensatic Sighting Navigation",
    "price": "$12.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41wPLgrpA0L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07DWSZMRQ?tag=rvgearlab-amz-20",
    "description": "The AOFAR AF-4580 is a lensatic sighting compass with a thermoelastic liquid-filled capsule, which the maker says gives high accuracy in all weather. It has a floating dial with a 360 degree scale, a luminous magnet arrow and dial, an aiming line, an adjustable prism lens and a reading eyepiece. The adjustable prism lens and eyepiece let you read the dial while sighting through the same viewer, which keeps bearings consistent from one reading to the next.\n\nExtra features include a magnifier viewer, a tripod connection, a slope chart and a map measurer for distance, all in a heavy-duty zinc die-cast body. A waterproof pouch and black lanyard come with it, so you can wear it on a belt or around the neck.\n\nCompared with the Sportneer Lensatic, it adds liquid damping, a map measurer and a slope chart, which makes it more complete for planning and bearings. It is the pick for hikers who want a full-featured sighting compass with a map tool. The tripod connection and slope chart also suit hikers who plot routes on topographic maps. It rewards the learner with a tool that grows with their skills.",
    "specs": [
      "Thermoelastic liquid-filled capsule",
      "Luminous arrow and dial, prism lens",
      "Map measurer, slope chart, pouch and lanyard"
    ],
    "pros": [
      "Liquid-filled capsule settles the needle fast",
      "Map measurer and slope chart add navigation tools",
      "Luminous arrow and dial glow for night use",
      "Zinc die-cast body with a waterproof pouch"
    ],
    "cons": [
      "Heavier than a pocket compass",
      "Lensatic sighting takes practice to learn",
      "No adjustable declination is listed"
    ],
    "bestFor": "Full-featured bearings with a map"
  },
  {
    "id": "best-compass-for-hiking-2",
    "rank": 2,
    "badge": "Best Classic Military Style",
    "name": "Sportneer Military Lensatic Sighting Compass with Carrying Bag",
    "price": "$16.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41G8Y7xqiTL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B01MY6VVWU?tag=rvgearlab-amz-20",
    "description": "The Sportneer lensatic compass is built with a durable metal base and cover and a rear sight lens that magnifies the dial for precise readings. The maker states it is waterproof and shockproof, built for years of rugged outdoor use. A hinged metal cover protects the dial in a pack and doubles as the sighting frame when open.\n\nThe north indicator and dial markings glow in the dark after exposure to light, and a carrying bag comes in the package. Compared with the AOFAR AF-4580, it is simpler, without a map measurer or liquid capsule, and it is easier to learn.\n\nIt is the pick for campers and hunters who want a sturdy, classic compass for sighting bearings and keeping a straight line. The simple layout also makes it a good teaching compass for scouts and new campers. It rides well on a lanyard or in a chest pocket.",
    "specs": [
      "Metal base and cover, rear sight lens",
      "Waterproof and shockproof",
      "Glow-in-the-dark north and dial markings"
    ],
    "pros": [
      "Rear sight lens magnifies the dial",
      "Metal base and cover resist hard use",
      "Glow markings help at night",
      "Carrying bag included"
    ],
    "cons": [
      "No liquid damping is stated",
      "No map measurer or ruler",
      "Glow fades after a few hours"
    ],
    "bestFor": "Classic sighting and straight-line travel"
  },
  {
    "id": "best-compass-for-hiking-3",
    "rank": 3,
    "badge": "Best Budget Lensatic",
    "name": "Compass",
    "price": "$9.68",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51TufzJvbYL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0C77XGRNG?tag=rvgearlab-amz-20",
    "description": "The survival lensatic compass is a water-resistant, pocket-size compass with a lensatic function, a prism lens, a bubble level and clear scales for improved accuracy. A fluorescent design with a glow-in-the-dark interface allows readings in low light. That mix of features is unusual at this size, and it makes sighting easier for beginners.\n\nA carrying case, lanyard or pouch makes it easy to carry. Compared with the Sportneer Lensatic, it adds a bubble level and costs less, and it is lighter in features than the AOFAR AF-4580.\n\nIt suits campers and hikers who want a low-cost lensatic compass for survival kits and basic navigation. It is small enough to live in a go-bag or glove box without a second thought. A lanyard and a case make it easy to keep within reach.",
    "specs": [
      "Lensatic with prism lens and bubble level",
      "Glow-in-the-dark dial",
      "Water-resistant, case and lanyard"
    ],
    "pros": [
      "Bubble level helps hold the compass flat",
      "Prism lens aids precise bearings",
      "Glow markings for low light",
      "Lowest entry cost of the lensatic models"
    ],
    "cons": [
      "Water-resistant, not waterproof",
      "Maker details are thin",
      "No map tools"
    ],
    "bestFor": "Survival kits and basic navigation"
  },
  {
    "id": "best-compass-for-hiking-4",
    "rank": 4,
    "badge": "Best Pocket Compass",
    "name": "Coghlan's Compass",
    "price": "$8.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31vd7f7DhaL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07FV7955Q?tag=rvgearlab-amz-20",
    "description": "The Coghlan's compass is a liquid-filled aluminum compass that measures 1.2 by 2.7 by 0.4 inches and weighs 0.6 ounces. A built-in carabiner clips it to a backpack, belt or gear for quick access. At that size it fits in a palm and is easy to forget it is there until you need it.\n\nLuminous directional markers glow for night hikes and early starts, and the liquid-filled capsule gives smooth readings. Compared with the lensatic compasses, it does not sight a bearing, so it is better for quick direction checks than precise navigation.\n\nIt is the pick for hikers who want a tiny backup that lives on a pack strap. Because it clips on, it is the compass most likely to actually be with you when the trail splits in fog. It also makes a good second compass for a child or a hiking partner.",
    "specs": [
      "Liquid-filled aluminum, 0.6 oz",
      "1.2 by 2.7 by 0.4 inch body",
      "Built-in carabiner, luminous markers"
    ],
    "pros": [
      "Weighs only 0.6 ounces",
      "Built-in carabiner hangs on a pack",
      "Liquid-filled needle settles quickly",
      "Luminous markers for night use"
    ],
    "cons": [
      "No sighting lens for precise bearings",
      "Small dial is harder to read",
      "Not meant for detailed map work"
    ],
    "bestFor": "A tiny backup on a pack strap"
  }
];

export const howWeEvaluated = [
  {
    "title": "Sighting design",
    "description": "We compared lensatic sighting systems with a simple pocket dial. The AOFAR AF-4580 and Sportneer Lensatic sight bearings, and the Coghlan's Carabiner checks direction at a glance. A compass you cannot sight with is a direction indicator, not a bearing tool."
  },
  {
    "title": "Damping and accuracy",
    "description": "We looked for liquid-filled capsules, bubble levels and prism lenses that help with accurate readings. Quick settling matters when you are checking a bearing on the move."
  },
  {
    "title": "Night visibility",
    "description": "We noted luminous arrows, dial markings and fluorescent coatings. Glow time varies with how recently the dial saw light."
  },
  {
    "title": "Durability",
    "description": "We compared metal and zinc bodies, waterproof and shockproof claims and sealed pouches. A cheap case is only as good as the weakest hinge."
  },
  {
    "title": "Size and carry",
    "description": "We considered weight, size and how each clips or slips into a pack. A lightweight compass is one you will carry on every hike."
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
    "subheading": "By Navigation Style",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Bearings and map work",
          "AOFAR AF-4580",
          "prism lens, map measurer and liquid-filled capsule"
        ],
        [
          "Straight-line travel and sighting",
          "Sportneer Lensatic",
          "rear sight lens and a metal base and cover"
        ],
        [
          "Survival kit on a budget",
          "Survival Lensatic",
          "prism lens and a bubble level at a low cost"
        ],
        [
          "Quick direction checks",
          "Coghlan's Carabiner",
          "0.6 ounces with a built-in carabiner"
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
          "Coghlan's Carabiner or Survival Lensatic"
        ],
        [
          "Mid of this shortlist",
          "AOFAR AF-4580 or Sportneer Lensatic"
        ]
      ]
    }
  },
  {
    "subheading": "Lensatic vs Pocket Compass",
    "cards": [
      {
        "label": "Lensatic",
        "text": "The AOFAR AF-4580, Sportneer Lensatic and Survival Lensatic sight precise bearings, at the cost of size and a learning curve."
      },
      {
        "label": "Pocket compass",
        "text": "The Coghlan's Carabiner is tiny, simple and always on your pack, but it does not sight."
      }
    ],
    "note": "Choose a lensatic for real navigation, or the Coghlan's Carabiner as a backup."
  },
  {
    "subheading": "Which Compass for Hiking Fits Your Priorities",
    "table": {
      "headers": [
        "Priority",
        "Recommended pick"
      ],
      "rows": [
        [
          "Most features",
          "AOFAR AF-4580"
        ],
        [
          "Lightest",
          "Coghlan's Carabiner"
        ],
        [
          "Lowest cost lensatic",
          "Survival Lensatic"
        ]
      ]
    }
  },
  {
    "subheading": "For Hiking Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Liquid damping, glow markings, a sighting method you will learn and a body that survives a drop."
      },
      {
        "label": "In this comparison",
        "text": "The AOFAR AF-4580 is the most complete, and the Coghlan's Carabiner is the lightest."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the AOFAR AF-4580 for the liquid capsule and map tools."
      },
      {
        "label": "Save if",
        "text": "Save with the Survival Lensatic or Coghlan's Carabiner for a simple backup."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Sighting method",
    "explanation": "A sighting compass lets you line up a distant object and read its bearing, and lensatic designs do this with a wire and a prism. A simple pocket dial only tells you which way is north. Sighting gives far more accurate bearings. Check whether the listing describes a prism, lens or aiming line. Practice sighting on a known landmark at home so the technique is natural in the field."
  },
  {
    "criterion": "Liquid damping",
    "explanation": "A liquid-filled capsule slows the needle so it settles in seconds rather than swinging. Without damping, the needle can wobble as you walk. Liquid also protects against shock. Look for liquid-filled or thermoelastic wording. A bubble in the capsule is a sign of leakage and a reason to replace the compass."
  },
  {
    "criterion": "Glow markings",
    "explanation": "Luminous markings absorb light and glow for a while in the dark. They help at dawn, at dusk and inside a tent, though the glow fades after a few hours. A headlamp can recharge it quickly. Check for luminous arrows and dial markings. Do not rely on glow alone, and carry a headlamp for reading maps at night."
  },
  {
    "criterion": "Declination and map tools",
    "explanation": "Magnetic declination is the difference between magnetic north and true north, and a baseplate compass with adjustable declination lets you correct for it. The lensatic compasses here do not list adjustment, so you must correct by hand. Map measurers and slope charts help with planning. Check for declination features if you plan to follow maps closely. You can look up your local declination on a map margin or a government survey site before a trip."
  },
  {
    "criterion": "Durability and waterproofing",
    "explanation": "Metal bodies and sealed cases survive drops and rain. Water-resistant is weaker than waterproof. A pouch protects the face in a pack. Check the body material and the waterproof claim. Dropped lensatic compasses should be checked against a known bearing before use."
  },
  {
    "criterion": "Weight and carry",
    "explanation": "A compass you leave at home does not help. Pocket compasses weigh under an ounce, while lensatic models are heavier. A lanyard or carabiner keeps it within reach. Compare weight and carry options. A compass on a lanyard also helps in rain, since you can read it without fishing in a pocket."
  }
];

export const faq = [
  {
    "q": "Do I need a compass if I have a phone?",
    "a": "Yes, as a backup. A phone can lose battery or signal, and a compass cannot. Even the Coghlan's Carabiner weighs 0.6 ounces. A compass also does not need updates, so it is dependable year after year."
  },
  {
    "q": "How do I read a lensatic compass?",
    "a": "Open the cover, raise the sighting wire, line it up with a distant object and read the dial through the eyepiece. The AOFAR AF-4580 has a prism lens for this. Practice before a trip. Hold it level and steady, and double-check the reading against a map or landmark."
  },
  {
    "q": "Is the AOFAR worth it over the Sportneer?",
    "a": "If you want liquid damping and a map measurer, yes. The Sportneer Lensatic is simpler and easier to learn. Both sight bearings. If you want to learn on a simpler tool first, start with the Sportneer Lensatic and upgrade later."
  },
  {
    "q": "What is declination?",
    "a": "It is the angle between magnetic north and true north, which varies by location. The lensatic compasses here do not list adjustment, so correct for it by hand. Look it up for your area. Many hikers also set a mental correction of a few degrees in each direction. A baseplate compass with adjustable declination is easier here, and is worth considering as a second tool."
  },
  {
    "q": "Can electronics affect a compass?",
    "a": "Yes, metal, magnets and electronics can pull the needle. Hold the compass away from phones, knives and vehicles. Stand clear when reading. A vehicle roof, a belt buckle or a power line can each shift a bearing by many degrees."
  },
  {
    "q": "How do I care for a compass?",
    "a": "Keep it in its pouch, away from magnets and heat. Check for bubbles in the capsule. Replace it if the needle sticks. Do not leave a compass on a dash in summer, since heat can damage the liquid capsule. Store it away from speakers and magnets."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Budget Backpacking Water Filters for Hiking",
    "href": "/packs-hiking/best-budget-backpacking-water-filters-for-hiking"
  },
  {
    "title": "Best Blister Kit for Hiking",
    "href": "/packs-hiking/best-blister-kit-for-hiking"
  },
  {
    "title": "Best Hiking Umbrella",
    "href": "/packs-hiking/best-hiking-umbrella"
  }
];
