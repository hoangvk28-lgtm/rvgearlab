export const guideSlug = "best-rv-solar-lights";
export const guideTitle = "5 Best RV Solar Lights in 2026";
export const metaTitle = "Best RV Solar Lights in 2026";
export const metaDescription = "Five magnetic solar motion lights for RV exteriors compared on LED count, lumens, motion range, battery runtime and IP65 weatherproofing.";
export const mainKeyword = "best rv solar lights";
export const introParagraphs = [
  "Solar lights give an RV exterior light at the steps, awning and storage bays without any wiring, and without draining the house batteries. The best ones attach with magnets or adhesive plates, charge in a few hours of sun and wake up when someone walks by. That makes them ideal for dry camping, where every amp-hour counts and no one wants to trip on the entry step at night.",
  "The five lights here are all motion-sensing magnetic or plate-mounted models with IP65 weather resistance, but they differ in brightness, sensing range, battery capacity and mode control. LED counts run from 100 to 230, and stated output reaches 800 lumens on the brighter models. Some come as single lights and others in two-packs, which matters when you want to cover both sides of the rig. Those differences are worth knowing before you buy, because they decide how well each light copes with a cloudy week.",
  "We compared each on its stated LED count, lumens, detection range, charging time and runtime, and on how it mounts. The right choice depends on whether you want a bright floodlight at the door, a gentle path light along the awning or a pair for both ends of the rig."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41--wc6ziGL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-rv-solar-lights-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "LUHLEE 178LED Magnetic Solar Lights Outdoor",
    "price": "$32.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41--wc6ziGL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FRF9FXPT?tag=rvgearlab-amz-20",
    "description": "The LUHLEE light has 178 LEDs producing a stated 800 lumens across a 270 degree lighting angle. Two super strong magnets give a tool-free attachment to any metal surface, and a high-efficiency solar panel charges it for all-night use.\n\nThree lighting modes include a dimming mode that activates at full brightness on motion and then stays dim, with a 270 degree motion detection area. Compared with the DZGKGM, it offers higher stated brightness and a wider detection area.\n\nAn IP65 rating protects it against heavy rain, dust and snow, so it can stay mounted year-round. It suits RV owners who want one bright light for a door, step or awning. The dimming mode keeps a gentle glow after the first burst, which saves battery.",
    "specs": [
      "178 LEDs, 800 lumens",
      "270 degree lighting and detection",
      "Two magnets, IP65"
    ],
    "pros": [
      "Bright 800 lumen output with 178 LEDs",
      "270 degree coverage lights a wide area",
      "Strong magnets mount in seconds without tools",
      "IP65 rating handles rain, dust and snow"
    ],
    "cons": [
      "Sold as a single light, not a pair",
      "Needs a magnetic surface or added plates"
    ],
    "bestFor": "Bright light at the door"
  },
  {
    "id": "best-rv-solar-lights-2",
    "rank": 2,
    "badge": "Best Two-Pack",
    "name": "2-Pack Magnetic Solar Light Outdoor",
    "price": "$23.53",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/417+PfO4WaL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HFHQFRGJ?tag=rvgearlab-amz-20",
    "description": "The Tuedp two-pack gives two lights with 176 LEDs each, delivering a stated 800 lumens across a 270 degree lighting angle. They attach directly to smooth iron or steel, with included adhesive metal plates for flat nonmetal surfaces.\n\nCompared with the single LUHLEE, the pack covers both ends of the rig. A motion detection range of up to 16 feet and modes for high-to-dim, motion on and off, or steady dim lighting give flexible control.\n\nThe solar panel charges in 6 to 8 hours of full sunlight and powers 10 to 12 hours of lighting, and the IP65 build handles rain, dust and snow. It suits owners who want two bright lights to light steps, porches and awnings. The ability to move the lights with the camp makes them useful at every site.",
    "specs": [
      "Two lights, 176 LEDs each, 800 lm",
      "Motion range up to 16 ft",
      "6 to 8 hour charge"
    ],
    "pros": [
      "Two bright lights cover both sides of the rig",
      "Motion sensor reaches up to 16 feet",
      "Adhesive plates let magnets fit non-metal surfaces",
      "10 to 12 hours of light per charge"
    ],
    "cons": [
      "Adhesive plates need a clean, dry surface to bond",
      "Mounting is not tool-free on non-metal walls"
    ],
    "bestFor": "Both ends of the rig"
  },
  {
    "id": "best-rv-solar-lights-3",
    "rank": 3,
    "badge": "Best Battery and Remote",
    "name": "DZGKGM Magnetic Solar RV Outdoor Light",
    "price": "$29.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41HX0tZen7L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0F486HFGD?tag=rvgearlab-amz-20",
    "description": "The DZGKGM light has 118 LEDs and an upgraded 2400mAh rechargeable battery that is described as double the capacity of standard RV solar lights. Two ultra-strong magnets snap onto any metal RV surface with no drilling.\n\nCompared with the LUHLEE, it adds a remote control as well as a back switch, so you can change between three lighting modes from your chair. The motion sensor, manual switch and remote give three smart lighting modes.\n\nAn IP65 housing protects it from rain, dust and dirt. It suits boondockers who want longer run time and remote control without climbing up to the light. The manual switch on the back still works if the remote battery runs flat.",
    "specs": [
      "118 LEDs, 2400mAh battery",
      "Remote control and back switch",
      "Two magnets, IP65"
    ],
    "pros": [
      "2400mAh battery for longer all-night runtime",
      "Remote control changes modes from a distance",
      "Two strong magnets mount with no tools",
      "IP65 housing resists rain and dust"
    ],
    "cons": [
      "Fewer LEDs than the brightest models",
      "Remote needs its own battery to work"
    ],
    "bestFor": "Boondocking with remote control"
  },
  {
    "id": "best-rv-solar-lights-4",
    "rank": 4,
    "badge": "Best LED Count",
    "name": "230LED Magnetic Solar Lights Outdoor with Motion Sensor and 3 Modes",
    "price": "$27.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41s-K1L9p7L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GVF3PHSX?tag=rvgearlab-amz-20",
    "description": "The sunlight encounter set is a two-pack with 230 high-efficiency LEDs on each light. The solar panel charges in 6 to 8 hours and delivers up to 10 to 12 hours of steady illumination.\n\nA PIR motion sensor detects movement within 14 feet at a 120 degree wide angle, and three modes include a steady dim dusk-to-dawn setting and motion-triggered brightening. Compared with the Tuedp, it has a higher LED count and a shorter stated detection range.\n\nStrong magnets, ABS plastic construction and an IP65 rating suit RV exteriors. It suits owners who want a pair of high-LED lights for steps and storage bays. A pair also gives a spare if one light is moved to a shed or picnic table.",
    "specs": [
      "Two lights, 230 LEDs each",
      "14 ft, 120 degree PIR sensor",
      "6 to 8 hour charge, IP65"
    ],
    "pros": [
      "Highest LED count at 230 per light",
      "Two lights in the pack cover both sides of the rig",
      "Steady dim mode for dusk-to-dawn lighting",
      "Charges in 6 to 8 hours of sun"
    ],
    "cons": [
      "Detection range is shorter than the Tuedp",
      "Lumen output is not stated on the listing"
    ],
    "bestFor": "Steps and storage bays"
  },
  {
    "id": "best-rv-solar-lights-5",
    "rank": 5,
    "badge": "Best Compact Pair",
    "name": "2 Pack Magnetic RV Solar Lights",
    "price": "$19.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51x5r8WtqqL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0H6HJ5B83?tag=rvgearlab-amz-20",
    "description": "The Cprnru two-pack gives two compact lights, each 4.9 by 3.7 by 1.1 inches, with 100 LEDs across four angled light panels. A 120 degree PIR sensor detects movement for steps, doors, awnings and shed entrances.\n\nThree modes include motion only, dim plus motion and constant dim light. Compared with the LUHLEE and Tuedp, it uses supplied 40 mm adhesive-backed metal plates so the magnets can attach to a wider range of surfaces.\n\nSolar charging takes 6 to 8 hours in direct sunlight before first use, and the pair is intended for parked rigs. It is the entry pick of this shortlist, suited to owners who want compact lights for entrances. Four light panels aim the beams in several directions rather than one.",
    "specs": [
      "Two lights, 100 LEDs each",
      "Four-panel design, 120 degree PIR",
      "Compact 4.9 x 3.7 x 1.1 inches"
    ],
    "pros": [
      "Compact size fits near doors and steps",
      "Four angled panels spread the light",
      "Adhesive plates let magnets attach to many surfaces",
      "Pair costs less than the brighter models"
    ],
    "cons": [
      "Lowest LED count of the five",
      "Magnet attachment must be verified on the surface"
    ],
    "bestFor": "Compact entrance lighting"
  }
];

export const howWeEvaluated = [
  {
    "title": "Brightness",
    "description": "We compared stated lumens and LED counts, from 100 to 230 LEDs and 800 lumens. A brighter light covers more area but should be aimed carefully."
  },
  {
    "title": "Sensing and modes",
    "description": "We looked at detection range and angle, from 14 to 16 feet and 120 to 270 degrees, and at mode choices. A steady dim mode helps with safe steps."
  },
  {
    "title": "Battery and charging",
    "description": "We compared battery capacity, charge time and stated runtime. A larger battery gives more nights of light between sunny days."
  },
  {
    "title": "Mounting",
    "description": "We checked magnets, adhesive plates and screw options. A tool-free magnetic mount suits a metal body, and plates extend it to other surfaces."
  },
  {
    "title": "Weather resistance",
    "description": "We noted IP65 ratings and body materials. Outdoor RV lights face rain, dust and snow all year."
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
    "subheading": "By Lighting Job",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "One bright light at the door",
          "LUHLEE 178LED Light",
          "A stated 800 lumens and a 270 degree angle."
        ],
        [
          "Lights for both ends of the rig",
          "Tuedp 2-Pack 176LED",
          "Two 800 lumen lights with a 16 ft sensor."
        ],
        [
          "Remote control and longer runtime",
          "DZGKGM 118LED Light",
          "A 2400mAh battery and a remote."
        ],
        [
          "Steps and storage bays",
          "sunlight encounter 230LED",
          "230 LEDs per light and a dusk-to-dawn dim mode."
        ],
        [
          "Compact pair for entrances",
          "Cprnru 2-Pack 100LED",
          "Each light is 4.9 x 3.7 x 1.1 inches."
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
          "Cprnru 2-Pack 100LED or Tuedp 2-Pack 176LED"
        ],
        [
          "Mid of this shortlist",
          "sunlight encounter 230LED or DZGKGM 118LED Light"
        ],
        [
          "Top of this shortlist",
          "LUHLEE 178LED Light"
        ]
      ]
    }
  },
  {
    "subheading": "Single Bright Light vs Two-Pack",
    "cards": [
      {
        "label": "Single bright light",
        "text": "The LUHLEE 178LED Light and DZGKGM 118LED Light put out strong light from one mount. They suit a door or step."
      },
      {
        "label": "Two-pack",
        "text": "The Tuedp 2-Pack 176LED, sunlight encounter 230LED and Cprnru 2-Pack 100LED cover both sides. They suit larger rigs."
      }
    ],
    "note": "For one bright spot choose the LUHLEE 178LED Light; for both ends pick the Tuedp 2-Pack 176LED."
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
          "Highest stated lumens",
          "LUHLEE 178LED Light"
        ],
        [
          "Longest sensor range",
          "Tuedp 2-Pack 176LED"
        ],
        [
          "Remote control",
          "DZGKGM 118LED Light"
        ],
        [
          "Most LEDs",
          "sunlight encounter 230LED"
        ]
      ]
    }
  },
  {
    "subheading": "For Dry Camping Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A stated battery capacity, a solar panel that gets direct sun and an IP65 rating."
      },
      {
        "label": "In this comparison",
        "text": "The DZGKGM 118LED Light has the 2400mAh battery and a remote, and the LUHLEE 178LED Light has the brightest stated output."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more if you want one strong light: the LUHLEE 178LED Light and DZGKGM 118LED Light add 800 lumens or a 2400mAh battery and remote that the Cprnru 2-Pack 100LED does not offer."
      },
      {
        "label": "Save if",
        "text": "Save if you want two lights: the Cprnru 2-Pack 100LED and Tuedp 2-Pack 176LED sit at the entry end of this shortlist."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Brightness and LED count",
    "explanation": "Brightness is stated in lumens and often paired with an LED count. The LUHLEE and Tuedp list 800 lumens, while the sunlight encounter lists 230 LEDs and the Cprnru 100 LEDs per light. More LEDs usually means a wider, brighter spread, but quality varies. Look for a lumen figure in the listing, since LED count alone can mislead. Brightness aimed at a neighbor's rig is a courtesy issue too, so angle the light down at your own steps."
  },
  {
    "criterion": "Motion detection range and angle",
    "explanation": "A motion sensor wakes the light when someone approaches, and its range and angle decide how soon it reacts. The Tuedp reaches 16 feet, the sunlight encounter 14 feet at 120 degrees and the LUHLEE covers 270 degrees. A wide angle catches movement from the side. Check the range and angle in the listing and aim the sensor toward the approach path."
  },
  {
    "criterion": "Battery capacity and runtime",
    "explanation": "The battery stores solar energy for the night. The DZGKGM lists 2400mAh, double the capacity of standard RV solar lights, and the Tuedp and sunlight encounter list 10 to 12 hours per charge. A bigger battery runs more nights after a cloudy day. Look for the capacity and runtime in the listing. A battery that is well charged in summer may only run a few hours in a short winter day, so expect shorter runs in cold, dark seasons."
  },
  {
    "criterion": "Solar panel and charging",
    "explanation": "The solar panel size and placement decide how fast the battery fills. These lights list 6 to 8 hours of full sun for a charge. A panel in shade, or one facing away from the sun, charges slowly. Place the light where it gets direct sun, or use a model with a separate panel. Wipe dust and pollen from the panel now and then, since a dirty panel can cut charging noticeably."
  },
  {
    "criterion": "Mounting method",
    "explanation": "Magnets attach directly to steel or iron, while adhesive plates give magnets a hold on non-metal surfaces. The LUHLEE and DZGKGM use two magnets, and the Tuedp and Cprnru add adhesive plates. Many RV bodies are aluminum or fiberglass, which are not magnetic, so plates matter. Confirm the surface type before you buy. Test the grip by hand before relying on it for a light above head height."
  },
  {
    "criterion": "Weatherproof rating",
    "explanation": "IP65 means the light is dust tight and resists water jets, which covers rain and hose spray. All five lights list IP65, but they are not made for pressure washing or immersion. Check the rating, and bring a light in if it will be hit by a high-pressure wash. Seals and the solar panel edge are the first places water gets in, so wipe them dry after a wash."
  }
];

export const faq = [
  {
    "q": "Do magnetic solar lights stick to an aluminum RV?",
    "a": "Not directly, since aluminum is not magnetic. The Tuedp 2-Pack 176LED and Cprnru 2-Pack 100LED include adhesive metal plates that give the magnets something to grip. Clean and dry the surface and follow the plate instructions."
  },
  {
    "q": "How long do solar RV lights run each night?",
    "a": "Several listings state 10 to 12 hours per charge after 6 to 8 hours of full sun. The Tuedp 2-Pack 176LED and sunlight encounter 230LED both list that range. Cloudy days shorten the runtime."
  },
  {
    "q": "Can I use the lights while parked in shade?",
    "a": "They will charge slowly or not at all. Place the light in direct sun during the day and move it to the area you need at night, as magnets make that easy. The DZGKGM 118LED Light has a larger battery to help carry extra nights."
  },
  {
    "q": "What does IP65 mean?",
    "a": "IP65 means the light is dust tight and protected against low-pressure water jets. It handles rain and hose spray. It is not rated for pressure washing or immersion."
  },
  {
    "q": "Can the lights run in a steady dim mode?",
    "a": "Yes, several models offer one. The sunlight encounter 230LED lists a steady dim dusk-to-dawn mode, and the Cprnru 2-Pack 100LED lists a constant dim mode. A dim steady light marks steps all night while saving battery."
  },
  {
    "q": "Are solar RV lights bright enough for security?",
    "a": "They are enough to light steps, doors and awnings and to alert you to movement, but they are not a replacement for a floodlight. The LUHLEE 178LED Light lists 800 lumens at a 270 degree angle and the Tuedp 2-Pack 176LED lists the same output with a 16 foot sensor. Mounting a pair at both ends of the rig gives better coverage than one light. Keep lights angled down so they do not shine into neighbors' windows."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Awning Lights",
    "href": "/camping-travel/best-rv-awning-lights"
  },
  {
    "title": "Best Portable Power Stations for Car",
    "href": "/camping-travel/best-portable-power-stations-for-car"
  },
  {
    "title": "Best Power Stations for Van Life",
    "href": "/camping-travel/best-power-stations-for-van-life"
  }
];
