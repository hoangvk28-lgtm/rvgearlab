export const guideSlug = "best-rv-propane-detector";
export const guideTitle = "2 Best RV Propane Detector in 2026";
export const metaTitle = "Best RV Propane Detector in 2026";
export const metaDescription = "Hardwired 12V propane leak detectors for RVs compared on low mounting height, voltage tolerance, bracket fit, alarm volume and the 4-year replacement date.";
export const mainKeyword = "best rv propane detector";
export const introParagraphs = [
  "Propane is heavier than air, so a leak at the stove, furnace or water heater does not drift up to the ceiling. It pools along the floor, slides under cabinets and collects in the lowest corner of the coach, which is why the LP detector in an RV sits near your ankles instead of beside the smoke alarm. That low spot is also where it gets kicked, mopped around and covered in dust, and the unit has a shorter life than most owners expect. If the date on yours is more than a few years old, it is probably due.",
  "Two detectors are covered here, both hardwired to the coach's 12V system and both built to replace the factory unit. Each one also watches for carbon monoxide, so the swap renews both kinds of protection in one opening. We kept the focus on what makes a propane detector work in a camper: where it mounts, how it handles a sagging house battery and whether it fits the hole the old one leaves behind.",
  "Before buying, pull the old detector's cover and read two things: the manufacture date printed on the unit and the size of the wall opening. The first tells you whether replacement is overdue, and the second tells you whether you need a flush or surface mount. Then measure from the floor, since the propane sensor needs to sit low to catch a leak early."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41K2D1zrViL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-rv-propane-detector-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Fnwsja 4in1 RV C0&Propane Detector",
    "price": "$49.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41K2D1zrViL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HJW6YHHV?tag=rvgearlab-amz-20",
    "description": "The Fnwsja 4in1 is a hardwired 12V DC RV detector that monitors propane and carbon monoxide and also displays temperature and humidity on a 2.4 inch HD screen. It is designed to run on 12V with a plus or minus 20 percent tolerance and carries a 3-year manufacturer warranty.\n\nThree bracket sizes let it go in as a surface mount or a flush mount, so it adapts to more factory openings than the briidea 2-in-1. A lever-nut connector replaces electrical tape and crimped butt connectors, which turns the wiring into a quick clip-in job at floor level.\n\nChoose it when the factory LP detector has reached its replacement date and you want one unit that fits whatever opening you find. Owners who like a screen showing cabin temperature and humidity will also get a useful indoor gauge out of the swap.",
    "specs": [
      "LP, CO, temp and humidity",
      "3 bracket sizes",
      "12V DC, plus or minus 20 percent"
    ],
    "pros": [
      "Three brackets for surface or flush mounting",
      "Lever-nut connector speeds up low-wall wiring",
      "Wide 12V tolerance rides through battery swings",
      "Backed by a three-year manufacturer warranty"
    ],
    "cons": [
      "Title mentions CO2, so confirm it senses CO and LP before buying",
      "Listing does not name a UL standard for the gas sensors"
    ],
    "bestFor": "Replacing a factory LP detector in any opening"
  },
  {
    "id": "best-rv-propane-detector-2",
    "rank": 2,
    "badge": "Best Loud Swap",
    "name": "briidea 2-in-1 RV Accessory",
    "price": "$52.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41aG8uJQCML._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HRJRTDYZ?tag=rvgearlab-amz-20",
    "description": "The briidea 2-in-1 is a hardwired 12V gas detector with two sensors that watch two gas types, each with its own LED status light. It sounds a 100 decibel alarm and is built to swap in for old RV detectors.\n\nThat 100 decibel horn carries over road noise and a running air conditioner better than a quieter unit, which matters when the detector sits low near the floor behind the dinette. Independent indicators for each sensor make it easier than with the Fnwsja 4in1 to see at a glance which sensor is reporting a problem.\n\nChoose it if you want a straightforward, loud replacement with no screen to read and no extra functions to learn. Owners who sleep at the far end of a long fifth wheel or Class A will appreciate an alarm that can be heard from the bedroom.",
    "specs": [
      "Dual gas sensors",
      "100 dB alarm",
      "Hardwired 12V DC"
    ],
    "pros": [
      "Loud 100 decibel alarm carries through the coach",
      "Separate LED for each sensor's status",
      "Hardwired 12V means no batteries to replace",
      "Built to swap in for older RV detectors"
    ],
    "cons": [
      "Listing does not name the two gases or the UL listing",
      "No bracket options or replacement model numbers listed"
    ],
    "bestFor": "A loud, simple LP detector swap"
  }
];

export const howWeEvaluated = [
  {
    "title": "Propane sensing in a combo unit",
    "description": "We confirmed each pick is a hardwired RV unit that includes LP sensing alongside CO. A combo replacement keeps one opening in the wall and renews both sensors at once."
  },
  {
    "title": "Mounting options",
    "description": "We compared bracket choices and replacement claims, since a propane detector has to fit a low opening near the floor. Units that offer flush and surface mounting adapt to more factory cutouts."
  },
  {
    "title": "Voltage behavior",
    "description": "We evaluated stated operating voltage against what an RV house battery actually delivers. A wide tolerance keeps the detector working as the battery drops overnight."
  },
  {
    "title": "Alarm and status signals",
    "description": "Alarm volume and LED indicators were compared from the product specs. An LP alarm near the floor has to be heard from the bedroom with the door closed."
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
    "subheading": "By Replacement Situation",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Unknown or odd-size opening",
          "Fnwsja 4in1",
          "It includes three bracket sizes for flush or surface mounting."
        ],
        [
          "Bedroom far from the detector",
          "briidea 2-in-1",
          "It sounds a 100 decibel alarm that carries through a long coach."
        ],
        [
          "Weak house battery overnight",
          "Fnwsja 4in1",
          "It is designed for 12V with a plus or minus 20 percent tolerance."
        ],
        [
          "Want simple status at a glance",
          "briidea 2-in-1",
          "It shows a separate LED for each of its two sensors."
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
          "Fnwsja 4in1"
        ],
        [
          "Mid of this shortlist",
          "briidea 2-in-1"
        ]
      ]
    }
  },
  {
    "subheading": "Display Unit vs Plain Alarm",
    "cards": [
      {
        "label": "Display Unit",
        "text": "The Fnwsja 4in1 adds a 2.4 inch screen with temperature and humidity, plus three brackets and a lever-nut connector for an easier install."
      },
      {
        "label": "Plain Alarm",
        "text": "The briidea 2-in-1 skips the screen for two LED indicators and a 100 decibel horn, keeping the unit simple to read and loud."
      }
    ],
    "note": "If you are not sure what size opening you have, the Fnwsja 4in1 is the safer order."
  },
  {
    "subheading": "By Priority",
    "table": {
      "headers": [
        "Best pick",
        "Recommended pick"
      ],
      "rows": [
        [
          "Easiest wiring",
          "Fnwsja 4in1"
        ],
        [
          "Loudest alarm",
          "briidea 2-in-1"
        ],
        [
          "Extra cabin readings",
          "Fnwsja 4in1"
        ],
        [
          "Simplest to read",
          "briidea 2-in-1"
        ]
      ]
    }
  },
  {
    "subheading": "For Older Coaches With a Dated Detector Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A flush or surface bracket that fits the old cutout and a wide 12V operating range for an aging battery."
      },
      {
        "label": "In this comparison",
        "text": "The Fnwsja 4in1 covers both mounting styles with its three brackets and tolerates 12V plus or minus 20 percent, while the briidea 2-in-1 lists no bracket sizes."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "The Fnwsja 4in1 sits at about the same price as the briidea 2-in-1 yet adds a display, three brackets and a 3-year warranty, so it is the better value for most owners."
      },
      {
        "label": "Save if",
        "text": "The briidea 2-in-1 is the pick if you only need a loud, basic replacement and your old opening already matches a standard factory unit."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Sensor height off the floor",
    "explanation": "Propane is heavier than air, so a leak settles low before it spreads. A detector mounted at eye level could stay quiet while gas builds up around your feet. RV safety guidance says the LP sensor should sit within 20 inches of the floor. Measure from the floor to the center of the detector opening, and if you are moving the location of a Fnwsja 4in1 or briidea 2-in-1, keep it inside that 20 inch band."
  },
  {
    "criterion": "Keeping clear of doors, vents and fans",
    "explanation": "Airflow can carry leaking gas away from the sensor or dilute it before it reaches the alarm. A detector right beside the entry door, a floor heat duct or under a ceiling fan may react late or not at all. Guidance calls for keeping LP detectors away from entry doors, floor vents and ceiling fans. Look at the wall where your old detector sits and confirm none of those are close before installing the new unit."
  },
  {
    "criterion": "12V supply voltage tolerance",
    "explanation": "Hardwired detectors run on the house battery, and that voltage sags overnight with the furnace fan and lights running. RV detectors need roughly 11.6 volts or higher for reliable operation and can work down to about 10.6 volts, and a battery disconnect switch turns them off entirely. The Fnwsja 4in1 is designed for 12V plus or minus 20 percent, which spans about 9.6 to 14.4 volts. Check the voltage range on the listing and keep the house battery charged while the rig is occupied."
  },
  {
    "criterion": "Manufacture date and service life",
    "explanation": "LP sensors wear out, and a combo CO and LP detector should be replaced 4 years after the manufacture date printed on the unit. Many owners never look at that date and keep a detector that is long past its useful life. A new unit like the briidea 2-in-1 restarts that clock. Read the date on your current detector, and write the install date on the new one so you know when the next swap is due."
  },
  {
    "criterion": "Bracket and opening fit",
    "explanation": "Factory detectors sit in a cutout near the floor, and a replacement that does not match the opening leaves a gap or needs new trim. Flush mounts sit inside the wall, while surface mounts sit on top of it. The Fnwsja 4in1 includes three bracket sizes for flush or surface mounting. Measure the old opening and compare it with the bracket and mounting notes on the listing before ordering."
  },
  {
    "criterion": "Alarm loudness and status lights",
    "explanation": "An LP detector near the floor is the furthest alarm from your ears, and a closed bedroom door muffles it further. Clear status lights also show whether the detector has power and which sensor is reporting. The briidea 2-in-1 lists a 100 decibel horn and an independent LED for each sensor. Check the decibel rating and indicator layout on the listing, then test the alarm from your bed after installation."
  }
];

export const faq = [
  {
    "q": "Will a replacement LP detector fit my RV's wall opening?",
    "a": "It depends on the opening size and whether the old unit was flush or surface mounted. The Fnwsja 4in1 includes three bracket sizes that cover both mounting styles, so it fits more openings. The briidea 2-in-1 is built to swap in for older detectors but lists no bracket sizes. Measure the cutout before ordering."
  },
  {
    "q": "Why does my propane detector keep beeping when nothing is leaking?",
    "a": "A low house battery is a frequent cause, since hardwired detectors need about 11.6 volts or more to run reliably. Charge the battery or plug into shore power and see if the alarm stops. An old detector past its 4-year replacement date can also misbehave. Swapping in a unit with a wide voltage range like the Fnwsja 4in1 helps if your battery often runs low overnight."
  },
  {
    "q": "Is a detector with a display worth it over a basic LED model?",
    "a": "It is if you will use the extra readings. The Fnwsja 4in1 shows temperature and humidity on a 2.4 inch screen, which helps track condensation and cabin comfort. The briidea 2-in-1 keeps things simple with two LEDs and a louder 100 decibel alarm. Both renew LP and CO sensing in the same opening."
  },
  {
    "q": "How do I wire a new propane detector in an RV?",
    "a": "Turn off the battery disconnect, unscrew the old detector and note the positive and ground wires. Connect the new unit to the matching wires, using the lever-nut connector on the Fnwsja 4in1 or secure crimp connectors for the briidea 2-in-1. Mount it within 20 inches of the floor with the bracket that fits the opening. Restore power and press the test button before you light any propane appliance."
  },
  {
    "q": "What should I do if the LP alarm goes off?",
    "a": "Get everyone out of the coach, and do not flip switches, start the engine or light anything. Close the propane valve at the tank if you can reach it safely from outside, then open doors to air the rig out. Only return once the alarm on the Fnwsja 4in1 or briidea 2-in-1 has cleared, and have the leak found and fixed before using propane again. If the alarm sounds again, call an RV technician or the fire department."
  },
  {
    "q": "Can I move my propane detector to a better spot?",
    "a": "Yes, as long as the new spot is within 20 inches of the floor and away from entry doors, floor vents and ceiling fans. You will need to extend the 12V wiring to the new location and patch the old opening. A surface-mount bracket like those included with the Fnwsja 4in1 avoids cutting a new hole. Keep the detector where it will not be kicked or blocked by stored items."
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
