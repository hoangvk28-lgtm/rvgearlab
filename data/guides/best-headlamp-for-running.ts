export const guideSlug = "best-headlamp-for-running";
export const guideTitle = "5 Best Headlamp for Running in 2026";
export const metaTitle = "Best Headlamp for Running in 2026";
export const metaDescription = "Five lightweight headlamps for running compared on weight, strap stability, beam width, runtime and water resistance for dawn, dusk and night runs.";
export const mainKeyword = "best headlamp for running";
export const introParagraphs = [
  "A running headlamp has to disappear on your head. Every extra ounce bounces with each stride, a loose strap slides down your forehead, and a narrow spot beam makes the ground jump around as you move. The best running headlamps are light, sit snug without pressing on the forehead and throw a wide, even beam that lets you see your next few steps. That is why weight and strap design deserve more attention than raw lumens when you choose a lamp for running.",
  "The five headlamps here range from about 2 ounces to 3.2 ounces, a weight band that most runners will not notice after the first few minutes. Beams run from a 230 degree wide flood to a standard spot and flood combination, and runtimes range from about 5 to 12 hours on the rechargeable models to 45 hours on a battery-powered model. Water resistance ratings run from IPX4 to IPX5.",
  "We compared each on stated weight, beam pattern, modes, battery and weather rating, using only the listings. Two three-packs give spares for a running group, while the single and two-pack picks suit runners who want a dependable lamp and the option of an easy AAA swap."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/519snNsU0eL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-headlamp-for-running-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Rechargeable Headlamp 3PCS",
    "price": "$26.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/519snNsU0eL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BL3ZVLLH?tag=rvgearlab-amz-20",
    "description": "The WopkDupk set gives three rechargeable headlamps with a 230 degree wide COB floodlight that lights the viewing area without turning your head. Each weighs only 2.47 ounces and has a built-in 1200mAh battery. It folds flat, which makes it simple to tuck into a running vest.\n\nFive working modes include COB high and low, LED high and low and a strobe, and a sensitive motion sensor allows a wave to switch the lamp on and off. Compared with the other lamps here, the wide COB strip gives the broadest flood, which suits a runner on a path or a track. Its wide flood is a good match for groups running side by side.\n\nAn IPX4 rating protects it on rainy or snowy days, and the lamp can fold flat into a pocket when not in use. It is the best all-round pick for runners who want a lightweight, wide-beam lamp and spares to share.",
    "specs": [
      "230 degree COB flood, 2.47 oz",
      "Five modes plus motion sensor",
      "1200mAh battery, IPX4"
    ],
    "pros": [
      "230 degree beam lights a wide area without head turns",
      "Weighs only 2.47 ounces on the forehead",
      "Three lamps cover your whole running group",
      "IPX4 rating handles rain and snow on runs"
    ],
    "cons": [
      "Built-in battery cannot be swapped mid-run",
      "Motion sensor can trigger by accident"
    ],
    "bestFor": "Wide-beam road and path running"
  },
  {
    "id": "best-headlamp-for-running-2",
    "rank": 2,
    "badge": "Lightest Pack",
    "name": "ATFIXM Rechargeable Headlamp",
    "price": "$23.98",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51gA3iQ+iYL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GZNF9JHF?tag=rvgearlab-amz-20",
    "description": "The ATFIXM set includes three rechargeable headlamps that each weigh 2.08 ounces, or 59 grams, with an ultra-light structure and an adjustable elastic headband. Six lighting modes cover a main spotlight and a side flood in high and low, plus a red light in steady and flash. The side floodlight and main spotlight can be switched to suit road or trail.\n\nCompared with the WopkDupk, it is a touch lighter and adds a red light, which helps preserve night vision. A motion sensor allows on and off control by a wave, and an LCD display shows battery level.\n\nA large built-in battery can run continuously for 5 to 12 hours after a full charge. It suits runners who want the lightest possible lamp and a red mode for early starts. The red flash mode doubles as a visibility signal on dark roads.",
    "specs": [
      "2.08 oz each, six modes",
      "Red light steady and flash",
      "5 to 12 hour battery, LCD display"
    ],
    "pros": [
      "Weighs just 59 grams per lamp",
      "Red light mode preserves night vision",
      "LCD display shows the battery level at a glance",
      "Three lamps cover a running group"
    ],
    "cons": [
      "Narrower beam than the 230 degree COB lamp",
      "Built-in battery cannot be swapped during a run"
    ],
    "bestFor": "Lightest feel on the head"
  },
  {
    "id": "best-headlamp-for-running-3",
    "rank": 3,
    "badge": "Best Runtime",
    "name": "Foxelli Headlamp Battery Powered",
    "price": "$9.97",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41uIX0r0bfL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B014JUMTXM?tag=rvgearlab-amz-20",
    "description": "The Foxelli MX20 is a 165 lumen headlamp with a 165 foot beam and a 45 degree tiltable body. White and red modes number seven in all, and a single glove-friendly button controls them. The 45 degree tilt makes it easy to aim the beam where the ground is.\n\nPowered by three included AAA Energizer batteries, it runs up to 45 hours, the longest in this guide, and it weighs 3.2 ounces with batteries. An IPX5 rating means it resists splashing or spraying water, a step above the IPX4 lamps. Energizer batteries are included, so the lamp is ready to run out of the box.\n\nAn ergonomically designed, adjustable elastic headband is built for comfort. It suits runners who do long evening or ultra-distance runs and want replaceable batteries rather than a charge cable.",
    "specs": [
      "165 lumens, 165 ft beam",
      "Up to 45 hours on 3 AAA, IPX5",
      "7 modes, 3.2 oz, 45 degree tilt"
    ],
    "pros": [
      "Up to 45 hours of runtime on AAA cells",
      "IPX5 handles hard rain and spray",
      "Single glove-friendly button controls seven modes",
      "Replaceable batteries are handy for long trips"
    ],
    "cons": [
      "Heavier at 3.2 ounces than rechargeable lamps",
      "Spot beam is narrower than a COB flood"
    ],
    "bestFor": "Long runs and easy battery swaps"
  },
  {
    "id": "best-headlamp-for-running-4",
    "rank": 4,
    "badge": "Best Simple Lamp",
    "name": "PETZL TIKKINA Headlamp",
    "price": "$19.95",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31zqt3g9TML._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FD5R6JV5?tag=rvgearlab-amz-20",
    "description": "The Petzl TIKKINA is a compact 300 lumen headlamp with a wide, uniform beam that lets you see up close and at your feet. A single button selects the lighting level. A tilt plate lets you aim it up or down in a single motion.\n\nIt comes with three standard batteries and also works with the CORE rechargeable battery, and it detects the energy source and adjusts lighting performance automatically. The headlamp can be tilted up or down with a plate, and tilted upward to see ahead when worn around the neck.\n\nThe adjustable headband is symmetrical for easy fit and is made entirely from recycled materials and can be removed, washed and replaced. It suits runners who want a simple lamp with a washable band and an option to go rechargeable. The washable headband stays fresh after sweaty runs.",
    "specs": [
      "300 lumens, wide uniform beam",
      "3 batteries included, CORE compatible",
      "Washable recycled headband"
    ],
    "pros": [
      "Wide, uniform beam suits footing at speed",
      "Washable headband is easy to keep clean",
      "Works with batteries or a CORE rechargeable pack",
      "One-button operation is easy even with gloves on"
    ],
    "cons": [
      "Weight is not stated on the listing",
      "Water resistance rating is not stated"
    ],
    "bestFor": "Simple, flexible power"
  },
  {
    "id": "best-headlamp-for-running-5",
    "rank": 5,
    "badge": "Best Dimming",
    "name": "Energizer LED Headlamp PRO",
    "price": "$14.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/413iNAhqSyS._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B092RHC2FY?tag=rvgearlab-amz-20",
    "description": "The Energizer PRO two-pack gives two 260 lumen headlamps with an 80 meter beam distance. Advanced dimming control adjusts the intensity from 10 percent to 100 percent. Dimming from 10 to 100 percent helps match brightness to the road.\n\nThree modes, high, spot and wide, let a runner switch between a long-range spot and a close wide beam. An IPX4 water-resistant build handles splashes and rain.\n\nCompared with the Foxelli, it offers fine brightness control, while the two-pack gives a spare lamp. It suits runners who like to dial brightness to the road conditions. The second lamp gives you a backup if one runs flat.",
    "specs": [
      "260 lumens, 80 m beam",
      "Dimming from 10 to 100 percent",
      "High, spot and wide modes, IPX4"
    ],
    "pros": [
      "Dimming from 10 to 100 percent for fine control",
      "Two lamps in the pack give you a spare",
      "Spot and wide beams for different terrain",
      "IPX4 water-resistant housing handles splashes and condensation"
    ],
    "cons": [
      "Weight is not stated on the listing",
      "Uses disposable batteries that add running cost"
    ],
    "bestFor": "Brightness control"
  }
];

export const howWeEvaluated = [
  {
    "title": "Weight and bounce",
    "description": "We compared stated weights from 59 grams to 3.2 ounces. A lighter lamp bounces less and is easier on the neck over a long run. We also noted whether the weight includes the batteries."
  },
  {
    "title": "Beam pattern",
    "description": "We looked at wide COB floods, spot and flood combinations and tilt range. A wide, even beam helps footing at speed."
  },
  {
    "title": "Strap and fit",
    "description": "We noted elastic bands, symmetrical adjustment and washable straps. A snug strap prevents slipping."
  },
  {
    "title": "Battery and runtime",
    "description": "We compared rechargeable and AAA lamps with runtimes of 5 to 45 hours. Choose by run length and charging habits."
  },
  {
    "title": "Weather rating",
    "description": "We checked IPX4 and IPX5 ratings. Runners get caught in rain and sweat all year."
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
    "subheading": "By Run Type",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Road or path running at night",
          "WopkDupk 3-Pack Headlamps",
          "A 230 degree wide COB flood at 2.47 ounces."
        ],
        [
          "Early starts, lightest feel",
          "ATFIXM 3-Pack Headlamps",
          "Weighs 2.08 ounces with a red light."
        ],
        [
          "Long evening or ultra runs",
          "Foxelli MX20 Headlamp",
          "Up to 45 hours on AAA cells."
        ],
        [
          "Simple lamp with a washable band",
          "Petzl TIKKINA Headlamp",
          "A wide uniform 300 lumen beam."
        ],
        [
          "Varied terrain, brightness control",
          "Energizer PRO 2-Pack",
          "Dimming from 10 to 100 percent."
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
          "Foxelli MX20 Headlamp or Energizer PRO 2-Pack"
        ],
        [
          "Mid of this shortlist",
          "Petzl TIKKINA Headlamp or ATFIXM 3-Pack Headlamps"
        ],
        [
          "Top of this shortlist",
          "WopkDupk 3-Pack Headlamps"
        ]
      ]
    }
  },
  {
    "subheading": "Rechargeable vs AAA",
    "cards": [
      {
        "label": "Rechargeable",
        "text": "The WopkDupk 3-Pack Headlamps and ATFIXM 3-Pack Headlamps charge by USB and weigh less. They suit regular runners who charge between runs."
      },
      {
        "label": "AAA powered",
        "text": "The Foxelli MX20 Headlamp, Petzl TIKKINA Headlamp and Energizer PRO 2-Pack use replaceable cells. They suit long trips and quick swaps."
      }
    ],
    "note": "For daily running choose the WopkDupk 3-Pack Headlamps; for long runs pick the Foxelli MX20 Headlamp."
  },
  {
    "subheading": "By Feature",
    "table": {
      "headers": [
        "Priority",
        "Recommended pick"
      ],
      "rows": [
        [
          "Lightest",
          "ATFIXM 3-Pack Headlamps"
        ],
        [
          "Widest beam",
          "WopkDupk 3-Pack Headlamps"
        ],
        [
          "Longest runtime",
          "Foxelli MX20 Headlamp"
        ],
        [
          "Dimming",
          "Energizer PRO 2-Pack"
        ]
      ]
    }
  },
  {
    "subheading": "For Night Running Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A weight around 2 to 3 ounces, a wide beam and a snug strap."
      },
      {
        "label": "In this comparison",
        "text": "The WopkDupk 3-Pack Headlamps give the widest flood, and the ATFIXM 3-Pack Headlamps give the lightest weight."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more if you run often: the WopkDupk 3-Pack Headlamps and ATFIXM 3-Pack Headlamps add multi-lamp packs and rechargeable convenience that the Foxelli MX20 Headlamp does not offer."
      },
      {
        "label": "Save if",
        "text": "Save if you run occasionally: the Foxelli MX20 Headlamp is the entry pick of this shortlist, and the Energizer PRO 2-Pack is a small step above it."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Weight and balance",
    "explanation": "Weight is the first feature a runner feels, because the lamp bounces with each stride. The ATFIXM weighs 2.08 ounces, the WopkDupk 2.47 ounces and the Foxelli 3.2 ounces with batteries. A heavier lamp can cause a headache or sag over time. Check the stated weight and whether it includes batteries. Wear it low on the forehead for the best balance."
  },
  {
    "criterion": "Beam width and pattern",
    "explanation": "A wide flood shows the ground around your feet, while a spot reaches farther. The WopkDupk offers a 230 degree COB flood, the Energizer provides spot and wide modes and the Petzl a wide, uniform beam. A narrow spot makes the ground seem to jump as you run. Choose a flood for trails and roads at moderate speed. Aim the beam slightly downward so it lights your footing."
  },
  {
    "criterion": "Strap stability",
    "explanation": "A strap that slips is a constant distraction. Elastic bands that adjust easily, as on the ATFIXM and Petzl, hold the lamp in place, and the Petzl band is washable. Sweat can loosen a strap over a long run. Check the strap material and adjustment style."
  },
  {
    "criterion": "Runtime and battery type",
    "explanation": "Runtime tells you how long you can run before the light fades. The Foxelli lists up to 45 hours on AAA cells, while the ATFIXM lists 5 to 12 hours rechargeable. Cold weather shortens both. Check the hours and carry spare power. Recharge before every long run to avoid surprises."
  },
  {
    "criterion": "Water resistance",
    "explanation": "Sweat and rain reach the lamp on every run. The Foxelli lists IPX5, which resists sprays, and the WopkDupk and Energizer list IPX4, which resists splashes. A lamp without a rating should be avoided in storms. Check the rating in the listing."
  },
  {
    "criterion": "Modes and control",
    "explanation": "Simple controls matter when you run with gloves. The Foxelli has one glove-friendly button for seven modes, the Petzl uses one button, and the WopkDupk adds a motion sensor. A red mode, as on the ATFIXM, helps at the start of an early run. Look for a clear control layout."
  }
];

export const faq = [
  {
    "q": "How much should a running headlamp weigh?",
    "a": "Under about 3 ounces is comfortable for most runners. The ATFIXM 3-Pack Headlamps weigh 2.08 ounces and the Foxelli MX20 Headlamp 3.2 ounces with batteries. Lighter lamps bounce less. Most runners stop noticing a lamp in this range after the first mile, as long as the strap is snug."
  },
  {
    "q": "Is a wide beam better than a spot for running?",
    "a": "For most runs, yes, since a wide beam shows the ground around your feet. The WopkDupk 3-Pack Headlamps offer a 230 degree COB flood. Use a spot when you need to see far down a trail. A flood also keeps your depth perception steady, since there are no hard edges to the light."
  },
  {
    "q": "Can I run in the rain with a headlamp?",
    "a": "Yes, if it has a water resistance rating. The Foxelli MX20 Headlamp lists IPX5 and the Energizer PRO 2-Pack lists IPX4. Wipe it dry after the run. Rechargeable lamps with a built-in battery should be dried before charging."
  },
  {
    "q": "How do I stop a headlamp from bouncing?",
    "a": "Adjust the strap snugly, wear it low on the forehead and consider an over-the-head strap. The Petzl TIKKINA Headlamp has a symmetrical adjustable band. Choose a lighter lamp when possible."
  },
  {
    "q": "Do I need a red light for running?",
    "a": "It is handy for early starts or running with others, since red preserves night vision. The ATFIXM 3-Pack Headlamps and Foxelli MX20 Headlamp both include red modes. White is better for seeing ground detail. Many runners use red on quiet trails and switch to white on roads."
  },
  {
    "q": "Should I wear the lamp on my head or my waist?",
    "a": "A headlamp points where you look, which helps on trails and turns, but it bounces more than a waist light. Lightweight lamps like the ATFIXM 3-Pack Headlamps reduce that bounce to almost nothing, and a snug elastic band keeps the beam steady. Some runners combine a waist light for the ground with a small headlamp for scanning ahead. If you use only one, choose a lamp under about 3 ounces and test it on a short run first."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Red Light Headlamps Under 35",
    "href": "/campsite-gear/best-red-light-headlamps-under-35"
  },
  {
    "title": "Best Headlamps",
    "href": "/campsite-gear/best-headlamps"
  },
  {
    "title": "Best Headlamps Under 100",
    "href": "/campsite-gear/best-headlamps-under-100"
  }
];
