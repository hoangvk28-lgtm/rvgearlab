export const guideSlug = "best-lithium-battery-for-ice-fishing";
export const guideTitle = "3 Best Lithium Battery for Ice Fishing in 2026";
export const metaTitle = "Best Lithium Battery for Ice Fishing in 2026";
export const metaDescription = "A guide to 12V LiFePO4 batteries for ice fishing flashers and fish finders, comparing capacity, weight, cold charging limits and sealing for life on the ice.";
export const mainKeyword = "best lithium battery for ice fishing";
export const introParagraphs = [
  "An ice fishing battery has a harder job than a summer boat battery, because it sits on a frozen bucket lid or sled for hours while a flasher or fish finder pulls a steady current. The old 12V 7Ah sealed lead acid packs that ship with many units sag fast in the cold and weigh enough to notice on a long walk out. A small LiFePO4 battery holds its voltage under load, lasts thousands of cycles and drops most of the weight. That combination is why so many anglers swap to lithium after one season of dead screens at noon.",
  "Cold is the part most buyers miss. LiFePO4 cells will discharge well below freezing, which is what you need on the ice, but they cannot be safely charged below 32 F unless the battery has a self-heating feature. None of the three batteries here lists self-heating, so the routine is simple: run it on the ice, then bring it inside and let it warm before it goes on the charger. Every pick in this guide is a 12V lithium iron phosphate pack with a built-in battery management system, sized for the electronics most ice anglers actually carry.",
  "We compared listings on capacity in amp hours, continuous current, weight, case dimensions and water sealing, and ranked them for a full day of flasher use rather than for solar or toy applications. AA, AAA and coin cell lithium batteries are a different product for headlamps and key fobs, so they are not ranked here."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41-VpBwDNAL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-lithium-battery-for-ice-fishing-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "GOLDENMATE 12V 16Ah LiFePO4 Lithium Battery",
    "price": "$54.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41-VpBwDNAL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DJ2HLBF5?tag=rvgearlab-amz-20",
    "description": "The GOLDENMATE 16Ah is the largest battery in this guide, a 12V LiFePO4 pack with a built-in BMS and an IP67 waterproof rating. It weighs 3.97 pounds, so it carries a lot more stored energy than a lead acid 7Ah block without adding weight to the sled. The maker rates it for more than 5,000 charge cycles, which works out to many seasons of weekend trips.\n\nAgainst the ERYY 15Ah it adds one more amp hour and a sealed IP67 case, while the ERYY counters with a voltage display on the lid. Compared with the CYCLENBATT 10Ah, the extra 6Ah is roughly 60 percent more runtime from the same flasher, which matters on long days when you leave the house before dawn. It also supports wiring several identical batteries together for more capacity, so a growing setup can add a second pack later.\n\nThis is the pick for anglers who fish full days, run a flasher plus a small light, or share one battery between two units in a shelter. The waterproof rating suits slush, melted snow on the floor of a hub shelter and the occasional splash at the hole. If you want one battery that covers the longest outing, start here.",
    "specs": [
      "12V 16Ah LiFePO4",
      "IP67 waterproof, 3.97 lbs",
      "5,000+ rated cycles"
    ],
    "pros": [
      "Most capacity here for long days on the ice",
      "IP67 sealing handles slush and wet shelter floors",
      "Under four pounds, easy to carry out on foot",
      "Can be paired with identical packs for more capacity"
    ],
    "cons": [
      "No self-heating, so charge it indoors above freezing",
      "No built-in charge gauge, you need a meter or app",
      "Priciest of the three small packs in this guide"
    ],
    "bestFor": "Full-day trips and two-device setups"
  },
  {
    "id": "best-lithium-battery-for-ice-fishing-2",
    "rank": 2,
    "badge": "Best Built-In Gauge",
    "name": "ERYY 12V 15Ah LiFePO4 Lithium Battery with BMS and LCD Voltmeter",
    "price": "$37.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41I7-FjnahL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DZNQYY5B?tag=rvgearlab-amz-20",
    "description": "The ERYY 15Ah is a 12V LiFePO4 battery built from four Grade A cells with a 15A BMS, and it stands out for an LCD voltmeter on the case. That readout lets you check remaining charge before you leave the truck instead of guessing from the flasher screen. The maker rates it for more than 4,000 cycles and quotes about a 3 hour charge on a matching 14.2V LiFePO4 charger.\n\nIt sits between the GOLDENMATE 16Ah and the CYCLENBATT 10Ah on capacity, giving up just 1Ah to the GOLDENMATE while adding 5Ah over the CYCLENBATT. The 15A BMS also allows a higher continuous draw than the 10A limit on the CYCLENBATT, which helps if you run a heated handle, a bright shelter light or a fish finder with a power-hungry display. It can also be built into larger series or parallel banks with identical units.\n\nPick the ERYY if you like to see state of charge at a glance, or if you split time between ice fishing and summer kayak fishing with the same battery. The display takes the guesswork out of deciding whether a half-used battery will last another afternoon. It is a good middle choice that sits mid-pack on price.",
    "specs": [
      "12V 15Ah LiFePO4",
      "LCD voltmeter on case",
      "15A BMS, 4,000+ cycles"
    ],
    "pros": [
      "Built-in voltmeter shows charge before you head out",
      "15A BMS handles higher draw than the 10Ah pick",
      "About three hours to full on a LiFePO4 charger",
      "Nearly the capacity of the GOLDENMATE at lower cost"
    ],
    "cons": [
      "No IP waterproof rating stated, keep it in a bag",
      "Cannot be charged below freezing without warming first",
      "Weight is not stated, so weigh it against your sled"
    ],
    "bestFor": "Anglers who want to see remaining charge"
  },
  {
    "id": "best-lithium-battery-for-ice-fishing-3",
    "rank": 3,
    "badge": "Best Drop-In SLA Swap",
    "name": "CYCLENBATT 12V 10Ah LiFePO4 Lithium Battery",
    "price": "$36.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31epjraZppL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0F9W5CTYT?tag=rvgearlab-amz-20",
    "description": "The CYCLENBATT 10Ah is built to the exact footprint of a standard 12V 7Ah sealed lead acid battery, 5.95 by 2.56 by 3.7 inches. That means it drops into the battery bay or carry pack many flashers and fish finders already have, with no new bracket or bag. It carries UL certification, an IP67 rating in its title and a maker rating of more than 5,000 cycles.\n\nWhere the GOLDENMATE 16Ah and the ERYY 15Ah chase capacity, the CYCLENBATT is the pick here sized specifically as an SLA replacement. Its 10A BMS supports a 10A continuous draw with 20A bursts for five seconds, which is plenty for a typical flasher or sonar unit. It is also the entry pick here on price, very close to the ERYY.\n\nChoose the CYCLENBATT if your unit came with a 7Ah lead acid battery and you want more runtime in the same space without modifying the case. It also suits anglers who fish half days and value a lighter carry. For a first lithium upgrade on an existing flasher pack, it is the simplest swap.",
    "specs": [
      "12V 10Ah LiFePO4",
      "5.95 x 2.56 x 3.7 in",
      "10A continuous, 20A peak"
    ],
    "pros": [
      "Same size as a 7Ah SLA, fits existing flasher packs",
      "UL certified with a 10A protection board",
      "IP67 sealing listed for wet conditions",
      "Entry price among the three batteries"
    ],
    "cons": [
      "Smallest capacity, best for half days or one device",
      "10A limit rules out heavier accessories",
      "No self-heating for charging in sub-freezing temps"
    ],
    "bestFor": "Upgrading a flasher that came with a 7Ah SLA"
  }
];

export const howWeEvaluated = [
  {
    "title": "Capacity for a full day",
    "description": "We compared amp hour ratings against the steady draw of a flasher or fish finder over a long day on the ice. A pack that only lasts until early afternoon was ranked below one that reaches the evening bite."
  },
  {
    "title": "Cold weather behavior",
    "description": "We checked each listing for self-heating or low-temperature charge protection, because LiFePO4 cannot be charged below freezing without it. Since none lists self-heating, the guide explains the warm-then-charge routine instead."
  },
  {
    "title": "Fit in existing packs",
    "description": "Many units ship with a battery bay sized for a 12V 7Ah lead acid block. We gave credit to a battery that lists matching dimensions, since a drop-in fit saves buying a new case."
  },
  {
    "title": "Protection and sealing",
    "description": "We compared BMS current limits and stated waterproof ratings. Slush, snowmelt in a shelter and wet gloves are routine on the ice, so sealing counts for more here than on a boat battery kept under a hatch."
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
    "subheading": "By Time on the Ice",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Half-day trips with one flasher",
          "CYCLENBATT 10Ah",
          "10Ah in an SLA-sized case is enough for a morning session and swaps straight into most kits."
        ],
        [
          "Full days with one flasher",
          "ERYY 15Ah",
          "15Ah covers dawn to dusk for a single unit, and the voltmeter shows what is left before the evening bite."
        ],
        [
          "Full days with flasher plus light",
          "GOLDENMATE 16Ah",
          "16Ah is the largest capacity here and the IP67 case shrugs off shelter slush."
        ],
        [
          "Multi-day trips without power",
          "GOLDENMATE 16Ah",
          "Its parallel expansion lets you add a second identical pack instead of replacing the first."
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
          "CYCLENBATT 10Ah"
        ],
        [
          "Mid of this shortlist",
          "ERYY 15Ah"
        ],
        [
          "Top of this shortlist",
          "GOLDENMATE 16Ah"
        ]
      ]
    }
  },
  {
    "subheading": "Drop-In SLA Size vs More Capacity",
    "cards": [
      {
        "label": "Drop-In SLA Size",
        "text": "The CYCLENBATT 10Ah matches the 5.95 by 2.56 by 3.7 inch footprint of a 7Ah lead acid battery, so it slides into the case your flasher came with. You gain runtime and lose weight without touching the kit."
      },
      {
        "label": "More Capacity",
        "text": "The GOLDENMATE 16Ah and ERYY 15Ah store half again as much energy or more, which carries a full day. They may need a larger bag or a new strap, but you stop rationing screen time."
      }
    ],
    "note": "If your kit has a fixed battery bay, start with the CYCLENBATT 10Ah; otherwise the GOLDENMATE 16Ah is the better all-day battery."
  },
  {
    "subheading": "By What You Want to See",
    "table": {
      "headers": [
        "Best match",
        "Recommended pick"
      ],
      "rows": [
        [
          "Charge level at a glance",
          "ERYY 15Ah"
        ],
        [
          "Sealed case for wet shelters",
          "GOLDENMATE 16Ah"
        ],
        [
          "UL-certified drop-in replacement",
          "CYCLENBATT 10Ah"
        ],
        [
          "Room to expand into a bigger bank",
          "GOLDENMATE 16Ah"
        ]
      ]
    }
  },
  {
    "subheading": "For Sub-Zero Days Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A battery you can keep insulated during the day and charge only after it warms up, ideally with a sealed case, since none of these lists self-heating."
      },
      {
        "label": "In this comparison",
        "text": "The GOLDENMATE 16Ah has the most capacity to absorb the cold-day loss in usable runtime, and its IP67 case suits frost and melt in a heated shelter."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the GOLDENMATE 16Ah if you fish full days, run two devices or want IP67 sealing; the extra capacity over the CYCLENBATT 10Ah is real runtime you will use."
      },
      {
        "label": "Save if",
        "text": "Save with the CYCLENBATT 10Ah if your flasher already uses a 7Ah lead acid battery and you fish mornings, or pick the ERYY 15Ah for near-top capacity with a built-in gauge."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Amp hours for runtime",
    "explanation": "Amp hours describe how much current a battery can deliver over time, so a 16Ah pack runs the same flasher noticeably longer than a 10Ah pack. On the ice that is the difference between packing up at noon and fishing the evening bite. LiFePO4 also delivers most of its rated capacity at a steady voltage, unlike lead acid, which sags early. Find the Ah number in the title and compare it with how many hours you actually fish, adding a margin for cold."
  },
  {
    "criterion": "Cold charging limits",
    "explanation": "LiFePO4 cells discharge well in the cold but cannot be charged below 32 F unless the battery has a self-heating system. Charging a frozen cell can damage it permanently, and a good BMS may simply refuse the charge. That makes the routine matter more than the spec for most ice anglers: fish with it, then warm it indoors before charging. Search the listing for self-heating or a low-temperature charge cutoff, and if neither appears, plan to charge at room temperature."
  },
  {
    "criterion": "BMS current rating",
    "explanation": "The battery management system protects the cells and caps how much current the pack will deliver, usually listed as 10A or 15A on small batteries. Most flashers and fish finders draw far less than that, but heated accessories or bright lights can push closer to the limit. If the draw exceeds the BMS rating, the battery shuts off without warning, which is a frustrating way to lose a screen mid-bite. Check the continuous rating rather than the short peak figure in the listing."
  },
  {
    "criterion": "Case size and weight",
    "explanation": "Many flasher kits are built around a 12V 7Ah lead acid battery, so a lithium pack with the same dimensions drops straight in. A larger pack may need a new bag or bracket, which adds cost and setup time. Weight matters on a long walk or when pulling a sled, and LiFePO4 is far lighter than lead acid at the same capacity. Compare the listed dimensions with your current battery bay before ordering."
  },
  {
    "criterion": "Water and slush protection",
    "explanation": "An IP67 rating means the case is dust tight and can survive temporary immersion, which is useful around open holes and wet shelter floors. Batteries without a stated rating should ride in a dry bag or the original case. Corrosion on the terminals is the usual failure, so check that the battery has covered terminals or keep a cap over them. Look for the IP number in the title or bullets, not a vague word like water resistant."
  },
  {
    "criterion": "Charger compatibility",
    "explanation": "LiFePO4 needs a charger with a lithium profile, typically around 14.2 to 14.6V, and a lead acid charger with a desulfation mode can confuse a lithium BMS. Using the right charger affects both charge time and battery life. Some listings quote a charge time on a specific voltage, which tells you what the maker expects. Check whether your flasher kit's built-in charger supports lithium, and budget for a LiFePO4 charger if it does not."
  }
];

export const faq = [
  {
    "q": "Can I charge a lithium battery in my ice shelter?",
    "a": "Only if the shelter is above freezing and the battery itself has warmed up. LiFePO4 cells can be damaged by charging below 32 F unless the battery has self-heating, and none of the GOLDENMATE 16Ah, ERYY 15Ah or CYCLENBATT 10Ah lists that feature. Bring the battery inside after the trip and let it sit at room temperature before plugging it in. Discharging on the ice is fine, so you lose nothing by waiting."
  },
  {
    "q": "Will a lithium battery fit my flasher case?",
    "a": "It depends on the battery bay. Many flasher kits are built around a 12V 7Ah lead acid battery, and the CYCLENBATT 10Ah matches that exact 5.95 by 2.56 by 3.7 inch size. Larger packs like the GOLDENMATE 16Ah may need a different bag or strap. Measure your current battery and compare it with the dimensions on the listing before ordering."
  },
  {
    "q": "Is the GOLDENMATE 16Ah worth it over the CYCLENBATT 10Ah?",
    "a": "It is if you fish long days or run more than one device. The extra 6Ah is roughly 60 percent more runtime, and the GOLDENMATE adds an IP67 rating in a pack under four pounds. If you fish mornings with a single flasher, the CYCLENBATT 10Ah covers the need and fits the original case. Match the capacity to your actual hours on the ice."
  },
  {
    "q": "Do I need a special charger?",
    "a": "Yes, use a charger with a LiFePO4 profile rather than a lead acid charger. The ERYY 15Ah listing quotes about a 3 hour charge at 14.2V on a lithium charger, which is a good reference for the others. Some flasher kits include a lead acid charger that may not complete a lithium charge or may trigger the BMS. Check the charger label before you rely on it."
  },
  {
    "q": "Why does my battery seem to run out sooner on very cold days?",
    "a": "Cold slows the chemistry in every battery, so usable capacity drops when the pack is near or below freezing. Keeping the battery in an insulated bag or inside a heated shelter helps recover some of that runtime. A larger pack such as the GOLDENMATE 16Ah gives more margin on those days. The ERYY 15Ah voltmeter also helps you spot a falling voltage before the screen shuts off."
  },
  {
    "q": "How should I store the battery over summer?",
    "a": "Store it partly charged in a cool, dry place rather than full or empty, and top it up every few months. LiFePO4 holds its charge well, so it will not drain as quickly as lead acid in storage. The CYCLENBATT 10Ah and GOLDENMATE 16Ah are both rated for 5,000 or more cycles, so calendar life rather than cycles is usually what limits them. Keep the terminals covered so nothing metal can short them."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Deep Cycle Battery for Trolling Motor",
    "href": "/camp-power/best-deep-cycle-battery-for-trolling-motor"
  },
  {
    "title": "Best Portable Battery for Camping Lights",
    "href": "/camp-power/best-portable-battery-for-camping-lights"
  },
  {
    "title": "Best Car Jump Starter for Camping",
    "href": "/camp-power/best-car-jump-starter-for-camping"
  },
  {
    "title": "Best LIFEPO4 Power Station 1000w",
    "href": "/camp-power/best-lifepo4-power-station-1000w"
  }
];
