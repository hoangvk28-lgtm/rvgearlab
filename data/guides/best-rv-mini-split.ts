export const guideSlug = "best-rv-mini-split";
export const guideTitle = "6 Best RV Mini Split in 2026";
export const metaTitle = "Best RV Mini Split in 2026";
export const metaDescription = "Six 115V ductless mini splits compared for RVs and toy haulers, covering indoor head wall space, outdoor unit mounting, line sets, heat pump mode and circuits.";
export const mainKeyword = "best rv mini split";
export const introParagraphs = [
  "A mini split is a different animal from a rooftop RV air conditioner. The compressor lives in an outdoor unit, the indoor head hangs on a wall, and refrigerant lines connect the two through a hole you drill. That split is why these units run so quietly and efficiently, and it is also why fitting one to a trailer or toy hauler takes planning that a rooftop swap never needs.",
  "Every unit in this guide is a 115 volt residential system sold for homes, so none comes with RV mounting hardware or an RV-specific approval. You decide where the outdoor unit rides or sits at camp, how the line set reaches it, and whether the coach's wiring can give the system its own circuit. Owners who make that work gain heat pump heating for cool spring and fall nights, often without lighting the furnace, and cooling that does not roar over the bed.",
  "We compared listings on BTU and coverage, SEER2 rating, heat pump range, indoor noise, included installation parts and warranty, and kept the focus on details that change how the system fits a rig. The COSTWAY, GarveeHome, Mountman, ROVSUN and Rellytech systems below span 9,000 to 12,000 BTU, which brackets the sizes most RV and toy hauler owners consider."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41SUco-HqjL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-rv-mini-split-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "COSTWAY 12000BTU Mini Split Air Conditioner& Heater",
    "price": "$499.98",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41SUco-HqjL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0B539NRGY?tag=rvgearlab-amz-20",
    "description": "The COSTWAY 12000 BTU is a 20 SEER2, AHRI-certified inverter system with a heat pump, a pre-charged condenser and five modes: auto, cool, dry, heat and fan. It runs on 115 volts, lists coverage up to 750 square feet, and self-cleans at a high internal temperature with a washable filter and auto defrost.\n\nWhat sets it apart from the GarveeHome SEER 22 and the rest of this list is the warranty, which covers five years of parts and eight years on the compressor. Against the Mountman 12000 BTU it adds an auto mode and a third-party AHRI listing for its efficiency figures, at the top price on this shortlist.\n\nThis is the pick for full-timers and long-season toy hauler owners who want a documented efficiency rating and long compressor coverage on a system that will run most days of the year. The auto mode also suits shoulder seasons when a single day swings from heating at dawn to cooling by noon.",
    "specs": [
      "12,000 BTU, 20 SEER2, AHRI certified",
      "5 modes incl. auto and heat pump",
      "5 yr parts, 8 yr compressor warranty"
    ],
    "pros": [
      "Longest compressor warranty here at eight years",
      "AHRI certification backs its efficiency rating",
      "Auto mode switches between heating and cooling",
      "Self-cleaning cycle and a washable filter cut maintenance"
    ],
    "cons": [
      "Sold for homes, so plan your own outdoor unit mount",
      "Line set length is not stated on the listing",
      "Sits at the top price of this shortlist"
    ],
    "bestFor": "Full-timers who run the system most of the year"
  },
  {
    "id": "best-rv-mini-split-2",
    "rank": 2,
    "badge": "Most Efficient",
    "name": "GarveeHome SEER 22 12000BTU 115V Mini Split Air Conditioner with WiFi",
    "price": "$469.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41PgHJaKbwL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GWL7KJ5H?tag=rvgearlab-amz-20",
    "description": "The GarveeHome SEER 22 posts the highest efficiency rating in this guide and ships with line sets, a drain hose, a remote and a step-by-step guide for owners with split-system experience. It is a 12,000 BTU, 115 volt inverter system using R32 refrigerant, with WiFi control, a 24 hour timer and an anti-corrosion coating.\n\nAgainst the COSTWAY 12000 BTU, it trades the longer compressor warranty for a higher SEER rating, WiFi and an included line set, a real convenience when you are planning the run from indoor head to outdoor unit. Its indoor noise floor of 32 dB is also lower than the Rellytech 12000 BTU and Mountman 12000 BTU listings state.\n\nChoose it if efficiency on a limited power budget matters most, or if you want to control the system from your phone while you are out exploring. The anti-corrosion coating is a fit for owners who park near the coast or in humid regions.",
    "specs": [
      "SEER 22, 12,000 BTU, 115V",
      "Line sets and drain hose included",
      "WiFi, R32, as low as 32 dB"
    ],
    "pros": [
      "Highest efficiency rating in this guide",
      "Line sets and drain hose come in the box",
      "WiFi control plus a regular remote",
      "Anti-corrosion coating suits damp coastal parking"
    ],
    "cons": [
      "Line set length is not given, so measure your run first",
      "Home system with no RV mounting hardware",
      "Compressor warranty shorter than the COSTWAY 12000 BTU"
    ],
    "bestFor": "Owners watching every watt who want app control"
  },
  {
    "id": "best-rv-mini-split-3",
    "rank": 3,
    "badge": "Best Fan Control",
    "name": "Mountman 12000 BTU Mini Split AC/Heating System",
    "price": "$429.98",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41rRZt4GjBL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0F2DTS5VR?tag=rvgearlab-amz-20",
    "description": "The Mountman 12000 BTU is a 19 SEER2 inverter system on 110 to 120 volts, with cool, heat, dry and fan modes, four fan speeds and a quiet sleep mode. It arrives with a pre-charged condenser and includes self-cleaning and automatic defrost to keep the outdoor coil clear in heating mode.\n\nCompared with the GarveeHome SEER 22, it gives up WiFi and a few SEER points in exchange for a lower price, while keeping the same 12,000 BTU capacity and 750 square foot coverage. Against the Rellytech 12000 BTU, it sits a step higher on price with a similar mode set and a 24 hour timer.\n\nIt suits toy hauler owners who want full 12,000 BTU capacity, simple remote control and fine airflow adjustment without paying for app features. The four fan speeds help in a small coach where the head sits close to a bunk or dinette.",
    "specs": [
      "12,000 BTU, 19 SEER2",
      "4 fan speeds plus sleep mode",
      "Pre-charged condenser, auto defrost"
    ],
    "pros": [
      "Four fan speeds for close-quarters comfort",
      "Automatic defrost keeps heat pump mode working",
      "Self-cleaning cycle reduces filter and coil chores",
      "Pre-charged condenser simplifies the refrigerant side of installation"
    ],
    "cons": [
      "No WiFi control named on the listing",
      "Sold for homes, so plan mounting and line routing"
    ],
    "bestFor": "Toy hauler owners wanting simple full-size capacity"
  },
  {
    "id": "best-rv-mini-split-4",
    "rank": 4,
    "badge": "Best for Small Rigs",
    "name": "ROVSUN 9000 BTU Wifi Enabled Mini Split Air Conditioner & Heater with Inverter",
    "price": "$399.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41bUl8cTJvL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BS96ZG3X?tag=rvgearlab-amz-20",
    "description": "The ROVSUN 9000 BTU is the smallest system in this guide, rated for spaces up to 400 square feet with a 20 SEER2 rating on 115 volts. It drops to 28 dB in mute mode, the quietest figure here, and adds phone app and voice control through Alexa or Google Assistant along with an installation kit.\n\nAgainst the ROVSUN 11500 BTU, it trades capacity and low-temperature heating range for a quieter mute mode and a higher SEER2 rating. Compared with the 12,000 BTU systems from COSTWAY or Mountman, its smaller capacity better matches the interior volume of a single-axle trailer or small fifth wheel, so it cycles less and dehumidifies better.\n\nThis is the pick for smaller trailers and camper conversions where a 12,000 BTU unit would be oversized. Light sleepers benefit most from its 28 dB mute mode, which suits an indoor head mounted near the bed.",
    "specs": [
      "9,000 BTU, up to 400 sq ft",
      "28 dB mute mode, 20 SEER2",
      "App and voice control"
    ],
    "pros": [
      "Quietest mute mode in this guide at 28 dB",
      "Sized for smaller trailers that do not need 12,000 BTU",
      "App plus Alexa and Google Assistant control",
      "Installation kit included in the box with the unit"
    ],
    "cons": [
      "Listing recommends a licensed HVAC installer",
      "Must sit upright 24 hours before installing",
      "Home unit, so RV mounting is up to you"
    ],
    "bestFor": "Small trailers and light sleepers"
  },
  {
    "id": "best-rv-mini-split-5",
    "rank": 5,
    "badge": "Best Cold-Weather Heat",
    "name": "ROVSUN 11500 BTU Mini Split AC & Heater",
    "price": "$399.98",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/519KcPCysCL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0CVFT7J6N?tag=rvgearlab-amz-20",
    "description": "The ROVSUN 11500 BTU is a 17 SEER2 inverter heat pump on 115 volts whose title lists operation down to 5 degrees Fahrenheit, the widest stated cold range in this guide. It combines cooling, heating, dehumidifying and fan modes with app and voice control and runs at 29 dBA on low speed.\n\nNext to the ROVSUN 9000 BTU, it adds 2,500 BTU and a stated low-temperature range that keeps the heat pump useful deeper into fall and early spring. Compared with the 12,000 BTU systems, it sits slightly under them on capacity and lists the coldest operating point among them.\n\nChoose it if you camp in shoulder seasons and want the heat pump to carry the coach through cold nights before the furnace kicks in. Its quiet low speed also suits nighttime heating in a bedroom slide.",
    "specs": [
      "11,500 BTU, 17 SEER2",
      "Title lists operation down to 5 F",
      "29 dBA low speed, app and voice"
    ],
    "pros": [
      "Widest stated cold-weather range in this guide",
      "Quiet 29 dBA low speed for night heating",
      "App plus Alexa and Google Assistant voice control",
      "Dehumidify mode helps on damp shoulder-season nights"
    ],
    "cons": [
      "Lowest SEER2 rating of the six here",
      "Listing says professional installation is required",
      "Must stand upright 24 hours before install"
    ],
    "bestFor": "Shoulder-season campers who rely on heat pump mode"
  },
  {
    "id": "best-rv-mini-split-6",
    "rank": 6,
    "badge": "Best Budget",
    "name": "Rellytech Mini Split AC/Heating System",
    "price": "$359.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41pdF5z-t+L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FKN4C4Y1?tag=rvgearlab-amz-20",
    "description": "The Rellytech 12000 BTU is the entry pick in this guide and lists 12,000 BTU cooling with 12,500 BTU heating, a 19 SEER2 rating and an HSPF2 of 8.5. It offers cooling, heating, fan and dry modes, an ECO mode, four fan speeds and 90 degree vertical swing on 115 volts.\n\nAgainst the Mountman 12000 BTU, it is the lower-priced way into full 12,000 BTU capacity, and it states a separate heating figure and HSPF2 rating that the Mountman listing leaves out. Compared with the COSTWAY 12000 BTU, it skips the long warranty and auto mode in exchange for the lowest price on this shortlist.\n\nIt is the pick for owners who want a full-size heat pump split at the lowest cost and plan to handle mounting themselves. The stated heating output of 12,500 BTU makes it a good fit for owners who expect to lean on heat pump mode.",
    "specs": [
      "12,000 BTU cool, 12,500 BTU heat",
      "19 SEER2, HSPF2 8.5",
      "ECO mode, 4 fan speeds"
    ],
    "pros": [
      "Entry price on this shortlist, the lowest of the group",
      "States a heating output and HSPF2 rating",
      "ECO mode trims energy in both seasons",
      "Four fan speeds and wide vertical swing"
    ],
    "cons": [
      "42 dB is louder than most systems here",
      "No WiFi named on the listing",
      "Home system, so plan the outdoor unit mount"
    ],
    "bestFor": "Budget builds that lean on heat pump mode"
  }
];

export const howWeEvaluated = [
  {
    "title": "Capacity for RV volume",
    "description": "We compared each unit's BTU rating and stated coverage against the small interior volume of a trailer or toy hauler. An oversized unit cycles on and off and dehumidifies poorly, so we gave credit to sizes that fit smaller rigs."
  },
  {
    "title": "Efficiency on limited power",
    "description": "We weighed SEER2 and HSPF2 ratings, since an efficient inverter system draws less from a campground pedestal or generator. Third-party certification, such as an AHRI listing, earned extra credit."
  },
  {
    "title": "Heat pump usefulness",
    "description": "We looked at stated heating output and low-temperature range, because heat pump mode is the main reason RV owners pick a mini split over a rooftop AC. A listed cold operating point ranked above a vague all-season claim."
  },
  {
    "title": "Installation reality",
    "description": "We noted what each box includes, such as line sets, a drain hose or an install kit, and what each listing says about professional installation. Every unit here is a home system, so we treated mounting as the owner's job and said so."
  },
  {
    "title": "Noise and controls",
    "description": "We compared stated decibel levels, fan speeds, timers and app control, since the indoor head often sits a few feet from a bed. Quiet modes and fine fan control mattered more than smart features."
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
          "Single-axle trailer or van conversion",
          "ROVSUN 9000 BTU",
          "Its 9,000 BTU capacity and 400 square foot rating match a small interior, so it runs longer cycles and removes more moisture."
        ],
        [
          "Mid-size travel trailer used in cool seasons",
          "ROVSUN 11500 BTU",
          "Its 11,500 BTU and stated operation down to 5 degrees Fahrenheit suit owners who rely on heat pump mode."
        ],
        [
          "Toy hauler with a rear deck for the outdoor unit",
          "Mountman 12000 BTU",
          "Its full 12,000 BTU capacity and four fan speeds handle a garage area and living space at a mid-pack price."
        ],
        [
          "Large fifth wheel lived in full time",
          "COSTWAY 12000 BTU",
          "Its 20 SEER2 rating, auto mode and eight-year compressor warranty suit a system that runs almost every day."
        ],
        [
          "Large rig on a tight build budget",
          "Rellytech 12000 BTU",
          "It delivers 12,000 BTU cooling and 12,500 BTU heating at the entry price on this shortlist."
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
          "Rellytech 12000 BTU or ROVSUN 11500 BTU"
        ],
        [
          "Mid of this shortlist",
          "ROVSUN 9000 BTU or Mountman 12000 BTU"
        ],
        [
          "Top of this shortlist",
          "GarveeHome SEER 22 or COSTWAY 12000 BTU"
        ]
      ]
    }
  },
  {
    "subheading": "9,000 BTU vs 12,000 BTU",
    "cards": [
      {
        "label": "9,000 BTU",
        "text": "A smaller system fits small interiors, runs longer quieter cycles and pulls more humidity out of the air. The ROVSUN 9000 BTU is the 9,000 BTU option in this guide."
      },
      {
        "label": "12,000 BTU",
        "text": "A larger system cools a big fifth wheel or toy hauler garage faster on hot days and keeps up when doors open often. The COSTWAY 12000 BTU, GarveeHome SEER 22, Mountman 12000 BTU and Rellytech 12000 BTU sit here."
      }
    ],
    "note": "Under about 400 square feet of living space, the ROVSUN 9000 BTU is the better match; above it, start with the COSTWAY 12000 BTU."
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
          "Highest stated efficiency",
          "GarveeHome SEER 22"
        ],
        [
          "Longest compressor warranty",
          "COSTWAY 12000 BTU"
        ],
        [
          "Quietest mode near a bed",
          "ROVSUN 9000 BTU"
        ],
        [
          "Coldest stated heat pump range",
          "ROVSUN 11500 BTU"
        ],
        [
          "Line set included in the box",
          "GarveeHome SEER 22"
        ]
      ]
    }
  },
  {
    "subheading": "For Toy Haulers Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Full 12,000 BTU capacity for a garage plus living space, a mount point on the rear deck or tongue for the outdoor unit, and a line set long enough to reach it."
      },
      {
        "label": "In this comparison",
        "text": "The GarveeHome SEER 22 includes line sets and an anti-corrosion coating that suit a garage exposed to the elements, while the Mountman 12000 BTU is the lower-priced full-size option."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the COSTWAY 12000 BTU for its AHRI-certified rating and eight-year compressor warranty, or on the GarveeHome SEER 22 for top efficiency and an included line set."
      },
      {
        "label": "Save if",
        "text": "Save with the Rellytech 12000 BTU for full capacity at the entry price, or the ROVSUN 9000 BTU if your rig is small enough that 12,000 BTU would be oversized."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Wall space for the indoor head",
    "explanation": "The indoor head is the long wall-mounted unit that blows conditioned air, and it needs a flat, solid section of wall with clearance above and to the sides. In an RV, that space competes with cabinets, slide-outs and windows, and the wall behind must hold screws firmly for a unit that will shake down the road. A head mounted where a slide-out or cabinet door blocks airflow will short-cycle and leave the far end of the coach warm. Measure the head's width and height from the manual or listing photos before buying, and plan backing behind thin RV paneling."
  },
  {
    "criterion": "Outdoor unit mounting and travel",
    "explanation": "The outdoor unit holds the compressor and is the heavy part of the system, so you need a place where it can ride securely or come off and sit on the ground at camp. Toy haulers often have a rear deck or tongue area that can take a bracket, while travel trailers may need a tongue platform or a removable setup. None of these residential systems comes with RV mounting hardware, so the bracket, vibration isolation and tie-downs are your design. Check the outdoor unit's dimensions and weight in the manual before committing, since they decide where it can safely live."
  },
  {
    "criterion": "Line set length and routing",
    "explanation": "The line set is the pair of insulated copper refrigerant lines plus wiring that connects indoor head to outdoor unit, and pre-charged systems are filled for a specific length. A run longer than the system was designed for can reduce performance, and a short line set limits where the outdoor unit can sit. On an RV the route often has to pass through a wall, along a frame rail, or behind a cabinet, and every bend adds length. The GarveeHome SEER 22 includes line sets, but no listing here states the length, so confirm it with the seller before planning the route."
  },
  {
    "criterion": "Heat pump range for shoulder seasons",
    "explanation": "Heat pump mode runs the refrigeration cycle in reverse to pull heat from outdoor air, and its output falls as the outside temperature drops. That is why a stated low operating point matters, such as the 5 degree Fahrenheit figure in the ROVSUN 11500 BTU title, or a stated heating output like the 12,500 BTU on the Rellytech 12000 BTU. A heat pump that works on cool spring and fall nights can save propane and keep the furnace off. Look for a heating BTU figure, an HSPF2 rating and a low-temperature limit in the listing rather than a generic heating claim."
  },
  {
    "criterion": "Circuit capacity on 30 amp",
    "explanation": "A mini split's compressor draws a steady current, and on a 30 amp RV service that draw shares roughly 3,600 total watts with the water heater, microwave and everything else. Residential systems are typically installed on their own breaker, so plan a dedicated circuit and correctly sized wire rather than plugging into an existing outlet. Running the split alongside a 1500 watt plug-in appliance, which takes about half of a 30 amp service on its own, can trip the main breaker. The listings here do not state running amps, so get the electrical spec sheet from the seller before planning wiring."
  },
  {
    "criterion": "Efficiency rating and certification",
    "explanation": "SEER2 measures cooling efficiency over a season and HSPF2 measures heating efficiency, with higher numbers meaning less power for the same comfort. On a generator or a limited pedestal, a more efficient unit leaves more headroom for other loads. The systems here range from 17 SEER2 on the ROVSUN 11500 BTU to SEER 22 on the GarveeHome SEER 22, and the COSTWAY 12000 BTU names AHRI certification. Check whether a rating is SEER or SEER2 in the listing, since the newer SEER2 test produces lower numbers for the same unit."
  }
];

export const faq = [
  {
    "q": "Can a residential mini split be installed on an RV?",
    "a": "Owners do fit them, but every unit in this guide is sold for homes, so you design the outdoor unit mount, line routing and wiring yourself. The ROVSUN 9000 BTU and ROVSUN 11500 BTU listings both recommend or require professional installation, and that advice applies to the others too. Plan a secure bracket with vibration isolation, backing for the indoor head, and a weather-sealed wall penetration. Check with your RV maker before drilling, since a wall opening can affect the coach's structure."
  },
  {
    "q": "What is the most common mistake when putting a mini split in a trailer?",
    "a": "Buying too much capacity is a frequent one, because a 12,000 BTU unit in a small trailer cools quickly, shuts off and leaves the air damp. The ROVSUN 9000 BTU suits interiors up to about 400 square feet for that reason. Another mistake is planning the outdoor unit location after buying, then discovering the line set will not reach. Map the indoor head, outdoor unit and line route before you order."
  },
  {
    "q": "Is the COSTWAY 12000 BTU worth it over the Rellytech 12000 BTU?",
    "a": "For a system that will run most days of the year, the COSTWAY's eight-year compressor warranty and AHRI-certified 20 SEER2 rating are worth the higher price. The Rellytech 12000 BTU offers the same cooling capacity with a stated 12,500 BTU heating output and the lowest price here. Part-season campers who want to keep costs down are well served by the Rellytech. Full-timers usually get more value from the COSTWAY's longer coverage."
  },
  {
    "q": "How do I plan the electrical side of an RV mini split?",
    "a": "Give the system its own breaker with wire sized to the manufacturer's spec, rather than plugging into a shared outlet. Get the running amps and recommended breaker size from the seller or manual, since the listings for the Mountman 12000 BTU and the others do not state them. Remember that a 30 amp service supplies about 3,600 watts in total, so plan which loads stay off while the split runs. An electrician familiar with RV wiring can confirm the plan."
  },
  {
    "q": "Will a mini split heat my RV in cold weather?",
    "a": "It will in cool to cold weather, but heat pump output drops as the outside temperature falls. The ROVSUN 11500 BTU lists operation down to 5 degrees Fahrenheit, and the Rellytech 12000 BTU states 12,500 BTU of heating, the clearest figures in this guide. Below the stated range, plan on the furnace or another heat source. Automatic defrost, named on the Mountman 12000 BTU and COSTWAY 12000 BTU, keeps the outdoor coil working on frosty nights."
  },
  {
    "q": "How do I maintain a mini split that travels?",
    "a": "Clean or rinse the indoor filter every few weeks of use, and run the self-cleaning cycle on models like the COSTWAY 12000 BTU or Mountman 12000 BTU. Check the outdoor unit's bracket, bolts and line set clamps after every long drive, since road vibration loosens hardware. Keep the outdoor coil clear of leaves and road grime. Inspect the wall penetration seal each season to keep water out of the wall."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Day Night Shades",
    "href": "/interior-comfort/best-rv-day-night-shades"
  },
  {
    "title": "Best RV Insulated Window Covers",
    "href": "/interior-comfort/best-rv-insulated-window-covers"
  },
  {
    "title": "Best RV Heated Mattress Pad",
    "href": "/interior-comfort/best-rv-heated-mattress-pad"
  },
  {
    "title": "Best RV Range Hood Replacement",
    "href": "/interior-comfort/best-rv-range-hood-replacement"
  }
];
