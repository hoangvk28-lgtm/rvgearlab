export const guideSlug = "best-power-stations-for-12v-fridges";
export const guideTitle = "4 Best Power Stations for 12v Fridges in 2026";
export const metaTitle = "Best Power Stations for 12v Fridges in 2026";
export const metaDescription = "Four portable power stations for 12V camping fridges compared on watt-hours, 12V output, brand-specific fits, runtime claims and recharge options.";
export const mainKeyword = "best power stations for 12v fridges";
export const introParagraphs = [
  "A 12V camping fridge is one of the best upgrades for a camper, and the right power station turns it into a self-sufficient cold box that does not depend on the vehicle battery. The pairing works because most portable fridges run on 12V DC, which a station can supply directly through a cigarette lighter port without wasting energy in an inverter. The questions are how many hours the fridge will run, how the station connects and whether it recharges fast enough between trips.",
  "How a fridge draws power is the key to sizing. A compressor fridge reaches its set temperature and then cycles off, so its average draw is a fraction of its rated wattage, while a thermoelectric cooler runs continuously and cools only about 35 to 40 degrees Fahrenheit below ambient. Many compressor fridges average somewhere in the range of 150 to 400Wh a day depending on the heat and how often the lid opens, so a 200 to 300Wh station often covers a day rather than a weekend.",
  "We evaluated these four stations on watt-hours, the presence and rating of a 12V output, any stated fit with specific fridges, runtime claims, recharge routes and chemistry. The ranking favors stations that connect directly to a 12V fridge without an inverter and that say clearly which fridges they suit. Where a listing is silent on cell chemistry or cycle life, that is flagged so buyers know to ask before purchase."
];
export const lastUpdated = "2026-10-02";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/415+gmPhTCL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-power-stations-for-12v-fridges-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "BougeRV 266Wh Portable Power Station",
    "price": "$179.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/415+gmPhTCL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GMZ641BQ?tag=rvgearlab-amz-20",
    "description": "The BougeRV 266Wh is built around a 12V fridge, with a DC cigarette lighter output compatible with most 12V car refrigerators and a shape that fits inside the storage compartment of compatible BougeRV CRPRO fridges. The listing quotes up to 17 hours of runtime in ECO mode, depending on conditions. Recharging uses an XT60 input with a car charging cable included, a USB-C input that needs a 100W charger, AC and up to 100W of solar, with about 3 hours to recharge under optimal sun.\n\nCompared with the SetPower 216Wh, it offers more capacity, a wider fridge compatibility and a solar input. Against the IDEAPLAY 296Wh, it is purpose-built for a fridge and supports pass-through charging so the fridge keeps running while the station recharges.\n\nIt is the best pick for campers with a CRPRO fridge or any 12V compressor fridge who want a long, dependable runtime. A 2-year tech support package backs it. The 17-hour figure is a best-case ECO result, so plan on less in hot weather.",
    "specs": [
      "266Wh with DC cigarette lighter output",
      "Up to 17 hours in ECO mode",
      "100W solar input and pass-through charging"
    ],
    "pros": [
      "Direct 12V output suits most car fridges",
      "Up to 17 hours of fridge runtime in ECO mode",
      "Pass-through charging keeps the fridge running while recharging",
      "Fits inside compatible BougeRV CRPRO fridge compartments"
    ],
    "cons": [
      "Runtime depends heavily on ambient heat",
      "USB-C input needs a 100W charger for full speed"
    ],
    "bestFor": "12V compressor fridges on multi-day trips"
  },
  {
    "id": "best-power-stations-for-12v-fridges-2",
    "rank": 2,
    "badge": "Best LiFePO4 Pick",
    "name": "Arkpax 300W Portable Power Station",
    "price": "$119.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41YXuT77f6L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GV1VFMJH?tag=rvgearlab-amz-20",
    "description": "The Arkpax 192Wh pairs a LiFePO4 battery rated for more than 4,000 cycles with 300W of pure sine wave AC output and a 600W surge. Six devices can charge at once through two AC outlets, a 65W USB-C PD port, two USB-A ports and a 12V car port. A built-in UPS switches over in 10ms, and recharging takes 0 to 80 percent in about an hour on the included AC fast-charging cable.\n\nCompared with the BougeRV 266Wh, it offers a smaller capacity with a much faster recharge and AC outlets. Against the IDEAPLAY 296Wh, it adds a stated cycle life and a quicker recharge in a smaller body.\n\nIt is a good fit for campers with a small fridge who also want AC and USB power and a battery that lasts many years. The 12V car port runs a compressor fridge directly.",
    "specs": [
      "192Wh LiFePO4, 4,000-plus cycles",
      "300W pure sine AC, 12V car port",
      "0 to 80 percent in about 1 hour"
    ],
    "pros": [
      "LiFePO4 cells rated for over 4,000 cycles",
      "12V car port plus two AC outlets and USB-C PD",
      "Recharges 0 to 80 percent in about an hour",
      "Built-in UPS with 10ms switchover"
    ],
    "cons": [
      "192Wh covers only part of a day for many fridges",
      "XT60 car charging cable is sold separately"
    ],
    "bestFor": "Small fridges with quick recharging"
  },
  {
    "id": "best-power-stations-for-12v-fridges-3",
    "rank": 3,
    "badge": "Best Capacity",
    "name": "IDEAPLAY Portable Power Station 300W",
    "price": "$149.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41hCP0IraHL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HLRMBJT7?tag=rvgearlab-amz-20",
    "description": "The IDEAPLAY 296Wh offers the largest capacity of the four with 300W of output, and the listing names a mini-fridge among the loads it runs. Its 12V 10A car port provides direct power to a 12V fridge, and a 65W bi-directional USB-C port both charges devices and recharges the station. A 20W flashlight and collapsible lantern add light for the campsite.\n\nCompared with the Arkpax 192Wh, it offers about 100Wh more energy and a lantern. Against the BougeRV 266Wh, it is a general-purpose station that works with many fridge brands rather than one.\n\nIt is the pick for campers with a mix of gear who want the largest tank in this guide and a fridge plug. At 7.1 lb with a shoulder strap, it carries easily.",
    "specs": [
      "296Wh, 300W output",
      "12V 10A car port, 65W bi-directional USB-C",
      "7.1 lb with shoulder strap"
    ],
    "pros": [
      "Largest capacity at 296Wh",
      "12V 10A car port feeds a 12V fridge directly",
      "65W bi-directional USB-C recharges and charges",
      "Includes a 20W flashlight and lantern"
    ],
    "cons": [
      "Only one AC outlet",
      "Listing does not state cell chemistry or cycle life"
    ],
    "bestFor": "Longest fridge runtime per charge"
  },
  {
    "id": "best-power-stations-for-12v-fridges-4",
    "rank": 4,
    "badge": "Best Magnetic Mount for SetPower Fridges",
    "name": "SetPower 216Wh Magnetic Portable Power Station for SetPower Car Fridge",
    "price": "$129.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41mNEmfC1eL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0D1VF7ZMN?tag=rvgearlab-amz-20",
    "description": "The SetPower 216Wh is a 15,000mAh power pack designed for SetPower car fridges, weighing 3.7 lb with a magnetic design that fastens it to metal surfaces. It offers a Type-C port, a USB port and a DC socket with a 100W maximum output and supports three devices at once. The listing quotes a recharge of about three hours.\n\nCompared with the BougeRV 266Wh, it is lighter, with less capacity and no AC outlet. Against the IDEAPLAY 296Wh and Arkpax 192Wh, it is a fridge-specific accessory rather than a general station.\n\nIt is the right choice for owners of a SetPower fridge who want a light battery that clips on securely. The magnetic mount keeps it steady on a car body or a metal rack.",
    "specs": [
      "216Wh, 15,000mAh, 3.7 lb",
      "100W max output, Type-C, USB and DC",
      "Magnetic mount, built for SetPower fridges"
    ],
    "pros": [
      "Light at 3.7 lb",
      "Magnetic design fastens to metal surfaces",
      "Designed to power SetPower car fridges",
      "Recharges in about three hours"
    ],
    "cons": [
      "Listing requires a SetPower fridge for the full fit",
      "No AC outlet for other gear"
    ],
    "bestFor": "SetPower fridge owners"
  }
];

export const howWeEvaluated = [
  {
    "title": "Direct 12V output",
    "description": "We looked for a 12V cigarette-lighter or DC port, since running a fridge directly from DC avoids inverter losses. A station without one was ranked lower for this job."
  },
  {
    "title": "Capacity against fridge draw",
    "description": "We compared watt-hours with typical compressor fridge consumption and treated the 17-hour ECO figure on the BougeRV as a best case. Fridges vary a lot, so the runtime figures are guides, not promises."
  },
  {
    "title": "Fridge compatibility",
    "description": "We noted which stations are made for a particular fridge brand and which work with any 12V fridge, because a fit that depends on a brand narrows your options."
  },
  {
    "title": "Recharge routes",
    "description": "We compared wall, car, solar and USB-C recharge options and pass-through charging, which keeps a fridge running while the station refills. A station that cannot be refilled on the road is a one-trip tool."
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
    "subheading": "By Fridge and Trip Length",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "A BougeRV CRPRO or other 12V compressor fridge",
          "BougeRV 266Wh",
          "its 12V output, ECO mode and compartment fit are designed for those fridges"
        ],
        [
          "A small fridge for a weekend with quick recharges",
          "Arkpax 192Wh",
          "LiFePO4 with a 12V car port and 0 to 80 percent in about an hour"
        ],
        [
          "The longest runtime from a general station",
          "IDEAPLAY 296Wh",
          "296Wh with a 12V 10A car port works with many fridge brands"
        ],
        [
          "A SetPower car fridge",
          "SetPower 216Wh",
          "a 3.7 lb pack with a magnetic mount made for SetPower fridges"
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
          "Arkpax 192Wh or SetPower 216Wh"
        ],
        [
          "Mid of this shortlist",
          "IDEAPLAY 296Wh or BougeRV 266Wh"
        ]
      ]
    }
  },
  {
    "subheading": "Brand-Matched vs General Station",
    "cards": [
      {
        "label": "Brand-matched",
        "text": "The BougeRV 266Wh and SetPower 216Wh are made for their own fridges, which means a snug fit and simple cabling. The trade is less flexibility with other gear."
      },
      {
        "label": "General station",
        "text": "The IDEAPLAY 296Wh and Arkpax 192Wh offer AC, USB and 12V ports that work with any fridge and other devices. The trade is more cables and no tailored fit."
      }
    ],
    "note": "Choose the BougeRV 266Wh if you own a matching fridge and the IDEAPLAY 296Wh if you want one station for everything."
  },
  {
    "subheading": "By Recharge Plan",
    "table": {
      "headers": [
        "If you recharge by",
        "Recommended pick"
      ],
      "rows": [
        [
          "Solar during the day",
          "BougeRV 266Wh"
        ],
        [
          "A quick wall top-up",
          "Arkpax 192Wh"
        ],
        [
          "USB-C from a laptop charger",
          "IDEAPLAY 296Wh"
        ],
        [
          "A short drive with the car cable",
          "SetPower 216Wh"
        ]
      ]
    }
  },
  {
    "subheading": "For Weekend Car Camping Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "Enough watt-hours to cover a day at high ambient temperature, a 12V output at 10A, pass-through charging and a way to recharge between trips."
      },
      {
        "label": "In this comparison",
        "text": "The BougeRV 266Wh adds ECO mode and pass-through charging, while the IDEAPLAY 296Wh has the largest tank of the four."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Step up to the BougeRV 266Wh or IDEAPLAY 296Wh if you run a fridge for a full weekend, since the extra spend buys 266Wh to 296Wh and a direct 12V output, where the SetPower 216Wh is tuned to one brand."
      },
      {
        "label": "Save if",
        "text": "Choose the SetPower 216Wh or Arkpax 192Wh if you run a small fridge for a day, because they provide a 12V feed at the entry end of this shortlist."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Fridge type and average draw",
    "explanation": "A compressor fridge cools to its set point and then switches off, so its average power is far lower than its running wattage, while a thermoelectric cooler runs continuously and only cools about 35 to 40 degrees Fahrenheit below the air temperature. Many portable compressor fridges average roughly 150 to 400Wh a day, and a hot day or frequent lid opening pushes it up. A 266Wh station can therefore cover roughly a day, not a long weekend. Check the fridge's rated draw and the station's usable Wh, then divide to estimate days. Opening the lid on a hot afternoon can briefly send the compressor into a long run, so keep the fridge shaded and the lid shut."
  },
  {
    "criterion": "12V port rating and connection",
    "explanation": "A station should have a 12V output that matches the fridge's plug, usually a cigarette lighter socket rated at 10A or more. The IDEAPLAY 296Wh and Arkpax 192Wh list a 12V car port with 10A on the IDEAPLAY, and the BougeRV 266Wh offers a DC lighter output. A fridge that needs a different plug may need an adapter. Check the port's rating and the fridge's plug type before buying."
  },
  {
    "criterion": "Low-voltage protection",
    "explanation": "A fridge fed from a car battery can drain it flat, which is why fridges have a low-voltage cutoff. A power station has its own battery management that protects the cells, but you should still know where each cuts off. Running a fridge from a station avoids stranding the vehicle at the trailhead. Check whether the fridge has a battery protection setting and whether the station lists protection for over-discharge. Setting the fridge to its medium battery protection level, if it has one, leaves the station some reserve for a phone or a light."
  },
  {
    "criterion": "Pass-through and recharge options",
    "explanation": "Pass-through charging lets the station power the fridge while it is being charged, which keeps food cold during a solar day or a drive. The BougeRV 266Wh lists pass-through and 100W of solar input with about three hours to recharge in optimal sun. The Arkpax 192Wh recharges to 80 percent in about an hour on AC. Look for pass-through, a car cable and a solar input rating."
  },
  {
    "criterion": "Chemistry, weight and fit",
    "explanation": "LiFePO4 cells, as on the Arkpax 192Wh with over 4,000 cycles, last longer than common lithium-ion cells, which matters for a station that cycles every trip. Weight and shape matter too, since the SetPower 216Wh weighs 3.7 lb and clips on magnetically while the BougeRV fits inside a fridge compartment. Check the listing for chemistry, weight and any brand-specific fit."
  }
];

export const faq = [
  {
    "q": "How long will a 266Wh station run a 12V fridge?",
    "a": "The BougeRV 266Wh quotes up to 17 hours in ECO mode, and a typical day is closer to one day than three. Heat, lid openings and how full the fridge is all change the answer. Pre-chill food at home to cut the load. Placing the station in shade and off hot ground helps it hold charge and run cooler."
  },
  {
    "q": "Do I need an inverter for a 12V fridge?",
    "a": "No. A 12V fridge runs from DC, so use the station's 12V port directly, which avoids inverter losses. The IDEAPLAY 296Wh and Arkpax 192Wh list a 12V car port for this. An inverter is only needed for AC-only fridges. If the fridge has a different plug, a short adapter lead usually solves it, but confirm the amp rating first."
  },
  {
    "q": "Is the BougeRV 266Wh worth it over a general station?",
    "a": "It is worth it if you own a compatible BougeRV fridge or want ECO mode and pass-through charging. The IDEAPLAY 296Wh offers slightly more capacity and a wider range of fits. Compare plug types before choosing. Whichever you choose, fully charging before you leave makes the biggest difference to how long the fridge runs."
  },
  {
    "q": "How should I connect the fridge?",
    "a": "Plug the fridge's 12V cord into the station's lighter-style socket and set the fridge's battery protection to the right level. Pre-chill the fridge on AC at home first. Keep the station shaded and ventilated. Check the plug fits snugly, because a loose connection can cause intermittent power loss and wasted energy."
  },
  {
    "q": "How do I keep the fridge running on a long trip?",
    "a": "Recharge with solar during the day, using the pass-through feature of the BougeRV 266Wh, or top up from the car while driving. Open the lid as little as possible and keep the fridge in shade. A second battery doubles the time. A small bag of ice in the fridge also acts as a thermal buffer if power drops."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Solar Power Banks Under 50",
    "href": "/camp-power/best-solar-power-banks-under-50"
  },
  {
    "title": "Best 100w Solar Panels Under 150",
    "href": "/camp-power/best-100w-solar-panels-under-150"
  },
  {
    "title": "Best LIFEPO4 Batteries Under 300",
    "href": "/camp-power/best-lifepo4-batteries-under-300"
  },
  {
    "title": "Best Inverter Generators Under 500",
    "href": "/camp-power/best-inverter-generators-under-500"
  }
];
