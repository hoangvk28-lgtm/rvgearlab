export const guideSlug = "best-portable-ac-for-rv";
export const guideTitle = "5 Best Portable AC for RV in 2026";
export const metaTitle = "Best Portable AC for RV in 2026";
export const metaDescription = "Portable air conditioners for RVs compared by SACC cooling, hose setup, size, noise and power draw, so you can cool a camper bedroom or a rig with no roof unit.";
export const mainKeyword = "best portable ac for rv";
export const introParagraphs = [
  "A portable air conditioner earns a place in an RV when the roof unit cannot keep up, when a bedroom at the far end stays hot, or when a small trailer or van has no roof AC at all. It rolls into place, vents its hot air through a hose out a window, and runs on shore power or a large enough generator. The catch is that portable units are sold for houses, so their room size claims need translating to the cubic feet of a camper.",
  "The first number to read is SACC, the Seasonally Adjusted Cooling Capacity, which replaced the older ASHRAE BTU figure on most labels. SACC reads lower for the same unit because it accounts for the heat a single hose pulls back in, so an 8,000 BTU ASHRAE unit might list 5,000 BTU SACC. A rough rule of thumb is about 20 BTU per square foot, which puts a 150 square foot RV bedroom near 3,000 BTU and a 250 square foot trailer near 5,000.",
  "We compared five portable units by SACC rating, stated room size, hose and window kit, footprint and weight, noise and power draw where it is published. Four are compressor units with window kits that suit an RV with a slider or crank-out window, and one is a mini unit drawing just 280 watts for power stations and small generators. Each is matched to a space and a power source."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/31NTecSYRgL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-portable-ac-for-rv-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Midea 8",
    "price": "$239.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31NTecSYRgL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DQW6R81R?tag=rvgearlab-amz-20",
    "description": "The Midea unit is rated 8,500 BTU ASHRAE and 5,000 BTU SACC and is sized for spaces up to 150 square feet, a realistic match for an RV bedroom or a small travel trailer. It runs cool, fan and dehumidifier modes, and the SmartHome app lets you switch modes and set schedules from your phone, with Alexa and Google Assistant support. A 5 foot hose and adjustable window brackets that fit openings from 26.5 to 48 inches come in the box.\n\nCompared with the Feelfunn 8000, which shares the 5,000 BTU SACC figure, the Midea adds app control and a washable, reusable filter, and it sizes its room claim honestly at 150 square feet. Against the Shinco 12000 with 7,500 BTU SACC, it targets a bedroom-sized space with a compact body that is easier to stow when you travel. It sits second from the top on price.\n\nPick the Midea 5000 SACC for a rear bedroom that the roof AC never reaches, or for a 20 foot class trailer on shore power. The app suits owners who want the bedroom cool before they walk back from the campfire.",
    "specs": [
      "5,000 BTU SACC, 150 sq ft",
      "App and voice control",
      "Window brackets fit 26.5 to 48 inches"
    ],
    "pros": [
      "Honest 150 square foot sizing suits RV rooms",
      "App lets you cool the bedroom before bedtime",
      "Washable filter cuts down on dust and pet hair",
      "Window brackets adjust from 26.5 to 48 inches"
    ],
    "cons": [
      "Single hose pulls some warm air back inside",
      "Running wattage is not stated on the listing",
      "Short 5 foot hose limits where it can sit"
    ],
    "bestFor": "RV bedrooms on shore power"
  },
  {
    "id": "best-portable-ac-for-rv-2",
    "rank": 2,
    "badge": "Best Value",
    "name": "Feelfunn 8000 BTU Portable Air Conditioner",
    "price": "$189.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/315ut-me25L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GLYCNH5P?tag=rvgearlab-amz-20",
    "description": "The Feelfunn unit delivers 8,000 BTU ASHRAE and 5,000 BTU SACC with cool, fan and dehumidifier modes, removing up to 45 pints of moisture a day. It measures 12 by 11.4 by 26.7 inches, weighs 41.5 pounds and rolls on 360 degree casters with hidden handles. A remote, LED display, sleep mode and full-water alert round out the controls, and it runs under 48 dB.\n\nThe Feelfunn is the entry pick on price and matches the Midea 5000 SACC on cooling capacity. It publishes its dimensions and weight, which helps when you plan where a 26.7 inch tall unit will ride between trips. Against the Shinco 8000, it lists a higher 5,000 BTU SACC figure in the same price neighborhood.\n\nChoose the Feelfunn 8000 if you want real 5,000 BTU SACC cooling at the lowest cost and plan to keep it in a fifth wheel bedroom or a seasonal site. Its dehumidifier mode also suits humid coastal campgrounds.",
    "specs": [
      "5,000 BTU SACC cooling",
      "12 x 11.4 x 26.7 in, 41.5 lb",
      "Up to 45 pints a day dehumidifying"
    ],
    "pros": [
      "Lowest price of the five units here",
      "Published size and weight make storage planning easy",
      "Strong dehumidifier handles muggy coastal campgrounds",
      "Full-water alert warns before the tank spills"
    ],
    "cons": [
      "350 square foot claim is generous for 5,000 SACC",
      "41.5 pounds is a lot to lift into a rig",
      "Running wattage is not stated on the listing"
    ],
    "bestFor": "budget cooling with humidity control"
  },
  {
    "id": "best-portable-ac-for-rv-3",
    "rank": 3,
    "badge": "Most Cooling Power",
    "name": "Shinco 12",
    "price": "$306.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41wpYbEG5VL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07ZPS1KVD?tag=rvgearlab-amz-20",
    "description": "The Shinco 12000 is rated 12,000 BTU ASHRAE and 7,500 BTU SACC, the highest cooling capacity in this guide, and is sized for rooms up to 450 square feet. It offers cool, fan and dry modes, an LED display and a remote with up to 23 feet of range. The exhaust hose and window sealing kit install with no tools, and four casters move it from room to room.\n\nAgainst the Midea 5000 SACC and Feelfunn 8000, the Shinco 12000 adds 2,500 BTU SACC, enough to make a real dent in a large fifth wheel living area or a toy hauler garage. Compared with the Shinco 8000, it uses the same easy window kit approach with far more output. It is the most expensive unit here.\n\nPick the Shinco 12000 for a big rig whose roof AC struggles on 100 degree afternoons, or for a toy hauler garage with the ramp closed. It suits owners on 50 amp service who have the power headroom for a larger unit.",
    "specs": [
      "7,500 BTU SACC cooling",
      "Rated for 450 square feet",
      "Remote with 23 foot range"
    ],
    "pros": [
      "Highest SACC rating in this comparison",
      "Enough output for a large living area",
      "Tool-free window kit and exhaust hose included",
      "Remote works from up to 23 feet away"
    ],
    "cons": [
      "Most expensive unit in this guide",
      "Power draw is not stated, so plan for 50 amp service",
      "Large body takes floor space in a small rig"
    ],
    "bestFor": "large fifth wheels and toy haulers"
  },
  {
    "id": "best-portable-ac-for-rv-4",
    "rank": 4,
    "badge": "Best for Overnight Comfort",
    "name": "Shinco 8",
    "price": "$199.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31znOEeOmyL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0G3NMZ9BG?tag=rvgearlab-amz-20",
    "description": "The Shinco 8000 is rated 8,000 BTU ASHRAE and 4,550 BTU SACC, with cool, fan and dry modes and a 24 hour timer. Its sleep function raises the set temperature by 1.8 F every 2 hours so the room stays comfortable rather than chilly by morning. A 59 inch telescopic exhaust hose and window sealing kit come included, and four casters make it easy to reposition.\n\nCompared with the Feelfunn 8000, the Shinco 8000 lists a slightly lower SACC figure and adds a longer 59 inch telescoping hose, which gives more freedom on where the unit sits relative to the window. Against the Shinco 12000, it uses a more compact body that suits a bedroom slide. It sits second from the bottom on price.\n\nChoose the Shinco 8000 for an RV bedroom where you want gradual cooling overnight and the window sits a few feet from the best floor spot. It suits light sleepers who wake up cold under a unit that holds one temperature.",
    "specs": [
      "4,550 BTU SACC cooling",
      "59 inch telescopic hose",
      "Sleep timer raises 1.8 F per 2 hours"
    ],
    "pros": [
      "Sleep mode eases the temperature up overnight",
      "Long 59 inch hose reaches a distant window",
      "24 hour timer for scheduled cooling",
      "Casters roll it out of the aisle easily"
    ],
    "cons": [
      "Lowest SACC rating of the compressor units here",
      "350 square foot claim is optimistic for 4,550 SACC",
      "Noise level is not stated on the listing"
    ],
    "bestFor": "bedrooms and overnight cooling"
  },
  {
    "id": "best-portable-ac-for-rv-5",
    "rank": 5,
    "badge": "Best Low-Wattage",
    "name": "Gavscient Mini Portable Air Conditioner for Small Rooms",
    "price": "$239.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41UVaG4xFxL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HBBWY38C?tag=rvgearlab-amz-20",
    "description": "The Gavscient is a mini portable AC with a real 2,700 BTU compressor that runs at 280 watts, using about 2 kWh over a full night. It offers cooling, dehumidifier and fan modes and runs at 45 dB in its quiet sleep mode. It needs no window kit or tools, venting through its exhaust hose and fitting in a tent, van or small camper.\n\nThe Gavscient is a different tool from the Midea 5000 SACC and the other window-kit units here, trading cooling capacity for a 280 watt draw that a power station or small inverter generator can carry. Its compact body and simple setup make it the easiest unit to carry between a van, a tent and a teardrop. It sits mid-pack on price.\n\nPick the Gavscient 2700 for a teardrop, van or truck camper running from a portable power station or a 2,000 watt class generator. It suits campers who want spot cooling for one sleeping area without tripping a breaker.",
    "specs": [
      "2,700 BTU compressor",
      "280 watts, about 2 kWh a night",
      "45 dB sleep mode"
    ],
    "pros": [
      "Runs on 280 watts, easy on power stations",
      "Quiet 45 dB sleep mode for small sleeping spaces",
      "No window kit or tools needed to start",
      "Compact enough for tents and teardrops"
    ],
    "cons": [
      "2,700 BTU cools one small space at most",
      "SACC rating is not published for comparison",
      "Exhaust hose still needs a vent path outside"
    ],
    "bestFor": "teardrops, vans and power stations"
  }
];

export const howWeEvaluated = [
  {
    "title": "SACC cooling capacity",
    "description": "We compared each unit by its SACC rating rather than the larger ASHRAE figure, since SACC reflects real cooling with a single hose. Room size claims were checked against the roughly 20 BTU per square foot rule."
  },
  {
    "title": "RV fit and portability",
    "description": "We looked at dimensions, weight, casters and hose length against the tight floor plans of travel trailers and fifth wheels. A unit has to ride somewhere between trips, so stated size and weight earned credit."
  },
  {
    "title": "Power budget",
    "description": "We noted published wattage and matched units to 30 amp, 50 amp or power station setups. A 30 amp pedestal supplies about 3,600 watts, which the roof AC and water heater already lean on."
  },
  {
    "title": "Comfort controls",
    "description": "We compared sleep modes, timers, app control, noise figures and dehumidifier output. Features that make a night in a small bedroom more comfortable weighed more than general home features."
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
    "subheading": "By Space You Are Cooling",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Rear bedroom the roof AC misses",
          "Midea 5000 SACC",
          "it is sized for 150 square feet with 5,000 BTU SACC and app control"
        ],
        [
          "Small trailer on a tight budget",
          "Feelfunn 8000",
          "it delivers 5,000 BTU SACC at the lowest cost with published size and weight"
        ],
        [
          "Large fifth wheel living area",
          "Shinco 12000",
          "its 7,500 BTU SACC rating is the highest in this guide"
        ],
        [
          "Bedroom with a distant window",
          "Shinco 8000",
          "its 59 inch telescopic hose reaches farther and sleep mode eases cooling overnight"
        ],
        [
          "Teardrop or van on a power station",
          "Gavscient 2700",
          "it runs a 2,700 BTU compressor on 280 watts"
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
          "Feelfunn 8000 or Shinco 8000"
        ],
        [
          "Mid of this shortlist",
          "Midea 5000 SACC or Gavscient 2700"
        ],
        [
          "Top of this shortlist",
          "Shinco 12000"
        ]
      ]
    }
  },
  {
    "subheading": "Window-Kit Unit vs Mini Low-Wattage Unit",
    "cards": [
      {
        "label": "Window-kit unit",
        "text": "Full-size units deliver 4,550 to 7,500 BTU SACC and vent through an adjustable window panel, which suits a rig on shore power. The Midea 5000 SACC, Feelfunn 8000, Shinco 12000 and Shinco 8000 all work this way."
      },
      {
        "label": "Mini low-wattage unit",
        "text": "A mini compressor unit cools one small space on a fraction of the power, so it can run from a power station or small generator. The Gavscient 2700 works this way at 280 watts."
      }
    ],
    "note": "On shore power, the Midea 5000 SACC is the best all-round RV choice."
  },
  {
    "subheading": "By Comfort Feature",
    "table": {
      "headers": [
        "Best match",
        "Recommended pick"
      ],
      "rows": [
        [
          "Phone app and voice control",
          "Midea 5000 SACC"
        ],
        [
          "Gradual overnight temperature rise",
          "Shinco 8000"
        ],
        [
          "Strongest stated dehumidifying",
          "Feelfunn 8000"
        ],
        [
          "Quietest stated sleep mode",
          "Gavscient 2700"
        ],
        [
          "Longest remote range",
          "Shinco 12000"
        ]
      ]
    }
  },
  {
    "subheading": "For 30 Amp Travel Trailers Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A SACC rating near 5,000 BTU for a 150 to 250 square foot space, a window kit that fits your opening, and a plan to run it in place of the roof AC rather than alongside it."
      },
      {
        "label": "In this comparison",
        "text": "The Midea 5000 SACC sizes itself honestly at 150 square feet with an adjustable bracket, and the Feelfunn 8000 gives the same SACC rating at a lower cost."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the Shinco 12000 for a large rig on 50 amp service, or on the Midea 5000 SACC for app control and a washable filter in a bedroom."
      },
      {
        "label": "Save if",
        "text": "Save with the Feelfunn 8000 for 5,000 BTU SACC at the lowest cost, or the Shinco 8000 for a long hose and sleep mode."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "SACC rating, not ASHRAE",
    "explanation": "Portable AC labels now list two numbers: the older ASHRAE BTU figure and the newer SACC, or Seasonally Adjusted Cooling Capacity. SACC reads lower for the same machine, as with the Midea at 8,500 ASHRAE and 5,000 SACC, because it accounts for heat that sneaks back in. Comparing one unit's ASHRAE to another's SACC makes the wrong unit look stronger. Find the SACC figure in the title or specs and compare SACC to SACC."
  },
  {
    "criterion": "Sizing to your RV space",
    "explanation": "A common rule of thumb is about 20 BTU per square foot, which means a 150 square foot bedroom needs around 3,000 BTU and a 250 square foot trailer around 5,000 BTU. RVs gain heat fast through thin walls, single-pane windows and dark roofs, so sizing at the upper end of that rule is safer in the sun. Many room size claims on portable units are based on the larger ASHRAE number and run generous. Measure the length and width of the space you want to cool and match it to the SACC rating, not the room claim."
  },
  {
    "criterion": "Single hose versus dual hose",
    "explanation": "A single hose unit blows hot air out the window but pulls the replacement air from inside the RV, which draws warm outside air in through every gap. Dual hose units pull outside air through a second hose to cool the condenser, which makes them more efficient in the same footprint. Every unit in this guide uses a single exhaust hose, so a well sealed window kit matters more. Check the hose count in the description and seal the window panel gaps with foam."
  },
  {
    "criterion": "Power draw on your hookup",
    "explanation": "A 30 amp RV pedestal supplies about 3,600 watts at 120 volts, and the roof AC, microwave and water heater compete for it. A portable unit that adds a large load can trip the main breaker when another appliance kicks on, while 50 amp service at roughly 12,000 watts leaves far more room. The Gavscient publishes 280 watts, while the larger units do not state running wattage. Look for running watts or amps on the label, and on 30 amp service, run the portable unit instead of the roof AC rather than alongside it."
  },
  {
    "criterion": "Window kit and hose length",
    "explanation": "Portable ACs vent through a window kit built for house sliders, while RV windows are often crank-out, small sliders or high and narrow. The Midea's brackets fit openings from 26.5 to 48 inches, and the Shinco 8000's 59 inch telescopic hose gives more freedom on where the unit sits. A hose stretched to its limit or kinked around furniture cuts efficiency. Measure your window opening and the distance to the floor spot, then compare them with the bracket range and hose length on the listing."
  },
  {
    "criterion": "Water drainage and humidity",
    "explanation": "Every compressor AC pulls moisture out of the air, and in humid campgrounds that water has to go somewhere. Some units evaporate most of it through the exhaust, while others collect it in a tank with an alert, like the Feelfunn's full-water warning. A tank that fills overnight shuts the unit down when you need it most. Check the dehumidifier rating and drain options, and plan for a drain hose to an outside spot if you camp in muggy regions."
  }
];

export const faq = [
  {
    "q": "Can I run a portable AC on a 30 amp RV hookup?",
    "a": "Usually yes, as long as you manage other loads. A 30 amp pedestal supplies about 3,600 watts, and running a portable unit alongside the roof AC, microwave and electric water heater can trip the breaker. The Gavscient 2700 draws just 280 watts, while the Midea 5000 SACC and Feelfunn 8000 do not publish running watts. Start the portable unit with other big loads off, and switch the water heater to propane on hot days."
  },
  {
    "q": "Why does my portable AC struggle to cool the RV?",
    "a": "The most common cause is a room size claim based on the ASHRAE rating instead of SACC, so the unit is undersized from the start. Single hose units also pull warm outside air in through gaps, and a poorly sealed window panel makes that worse. The Feelfunn 8000 and Shinco 8000 claim 350 square feet on ratings of 5,000 and 4,550 BTU SACC, which is optimistic. Close blinds on the sun side, seal the window kit and cool one zone rather than the whole rig."
  },
  {
    "q": "Is the Shinco 12000 worth it over the Midea 5000 SACC?",
    "a": "Only if you have a large space and the power to run it. The Shinco 12000 adds 2,500 BTU SACC for a fifth wheel living area or toy hauler garage, but it costs more and takes more floor space. The Midea 5000 SACC suits a bedroom or small trailer and adds app control and a washable filter. On 30 amp service, the Midea is usually the better match."
  },
  {
    "q": "How do I vent a portable AC through an RV window?",
    "a": "Measure the window opening first, since RV windows are often smaller than the house sliders these kits are built for. The Midea 5000 SACC brackets fit openings from 26.5 to 48 inches, and the Shinco 8000 includes a 59 inch telescopic hose. For crank-out windows, many owners cut a panel from rigid foam board with a hole for the hose. Keep the hose as short and straight as possible for best efficiency."
  },
  {
    "q": "How do I maintain a portable AC in an RV?",
    "a": "Clean the filter every couple of weeks in use, especially with pets aboard, and the Midea 5000 SACC has a washable, reusable filter for this. Empty or drain the water tank before travel so it does not slosh into the unit. Secure the unit upright on travel days so it does not tip, and let it stand upright for a while after transport before running it. Before storage, run fan mode to dry the inside and prevent mildew."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Fan for Bedroom",
    "href": "/interior-comfort/best-rv-fan-for-bedroom"
  },
  {
    "title": "Best 12v Fan for RV",
    "href": "/interior-comfort/best-12v-fan-for-rv"
  },
  {
    "title": "Best RV Under Sink Organizer",
    "href": "/interior-comfort/best-rv-under-sink-organizer"
  },
  {
    "title": "Best RV Refrigerator 12v",
    "href": "/interior-comfort/best-rv-refrigerator-12v"
  }
];
