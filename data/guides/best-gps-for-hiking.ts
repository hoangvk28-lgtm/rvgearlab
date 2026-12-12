export const guideSlug = "best-gps-for-hiking";
export const guideTitle = "4 Best Gps for Hiking in 2026";
export const metaTitle = "Best Gps for Hiking in 2026";
export const metaDescription = "Four handheld GPS units for hiking compared on screen size, satellite support, preloaded maps, altimeter and battery claims for trail navigation.";
export const mainKeyword = "best gps for hiking";
export const introParagraphs = [
  "A handheld GPS earns its place on a hiking trip when the phone is the wrong tool: a dead battery after a long day, a cracked screen in the rain, no signal in a canyon, or a map app that will not load. A purpose-built handheld has physical buttons that work with gloves, a screen made to be read in sunlight and a battery or power plan designed for several days of tracking.",
  "The four units here run from Garmin's multi-band GPSMAP 65s with TopoActive maps down to a no-maps tracker priced for casual trips. Screens range from 2.2 to 3.2 inches, satellite support ranges from GPS and GLONASS to four-constellation receivers, and the maps included range from routable topo and public land data to none at all. Those differences decide which unit suits a weekend walker and which suits a week in the backcountry.",
  "We compared the four on what each listing states about the display, the satellite systems, the maps, the sensors and the battery. A GPS should never be your only navigation tool, so plan to carry a paper map and compass or a charged phone as a backup, and learn to use the GPS before you need it."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/31Li3CsW8VL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-gps-for-hiking-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Garmin GPSMAP 65s",
    "price": "$299.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31Li3CsW8VL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B08HR5CXCK?tag=rvgearlab-amz-20",
    "description": "The Garmin GPSMAP 65s is a button-operated handheld with a 2.6 inch sunlight-readable color display. It uses expanded GNSS support and multi-band technology, which improves accuracy in challenging locations such as steep country, urban canyons and forests with dense tree cover. Button operation also means it works with wet hands and gloves, which touch screens often struggle with.\n\nIt includes routable TopoActive mapping and a federal public land map for the United States, along with a 3-axis compass and a barometric altimeter. Compared with the eTrex 22x, it adds multi-band reception and a larger screen, and it pairs with the Garmin Explore website and app to manage tracks, routes and waypoints. Both the preloaded maps and the app pairing make it easier to plan routes before the trip.\n\nIt is the pick for serious hikers who want the most accurate fix and the richest maps in one device. The button controls work in cold and wet conditions, which touch screens often struggle with.",
    "specs": [
      "2.6 inch sunlight-readable display",
      "Multi-band GNSS, TopoActive maps",
      "3-axis compass, barometric altimeter"
    ],
    "pros": [
      "Multi-band GNSS improves accuracy in canyons and trees",
      "Preloaded TopoActive and public land maps",
      "Buttons work with gloves and in rain",
      "Pairs with Garmin Explore for route planning"
    ],
    "cons": [
      "Highest price on this shortlist of options",
      "Multi-band mode uses more battery than standard mode"
    ],
    "bestFor": "Serious backcountry hiking"
  },
  {
    "id": "best-gps-for-hiking-2",
    "rank": 2,
    "badge": "Best Simple Handheld",
    "name": "Garmin 010-02256-00 eTrex 22x",
    "price": "$197.00",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41B70UIbgzL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07RTD2PMT?tag=rvgearlab-amz-20",
    "description": "The Garmin eTrex 22x is a rugged handheld with a 2.2 inch sunlight-readable color display at 240 by 320 pixels. It is preloaded with TopoActive maps that include routable roads and trails for cycling and hiking. The micro SD card slot means more maps can be added without replacing the unit.\n\nIt supports GPS and GLONASS satellite systems, which track in more challenging environments than GPS alone. Compared with the GPSMAP 65s, it is a compact, simpler unit that carries 8 GB of internal memory with a micro SD card slot for more maps.\n\nIt suits hikers who want a trusted, simpler handheld with topo maps and routable trails. The smaller body is easy to carry on a pack strap. It also fits well in a hip-belt pocket because of its compact size.",
    "specs": [
      "2.2 inch display, 240 x 320 pixels",
      "TopoActive maps, GPS and GLONASS",
      "8 GB memory plus micro SD slot"
    ],
    "pros": [
      "Preloaded topo maps with routable trails",
      "GPS and GLONASS support improve tracking in rough terrain",
      "8 GB memory and a micro SD slot",
      "Rugged handheld with a sunlight-readable color screen"
    ],
    "cons": [
      "Smaller screen than the other handhelds",
      "No multi-band reception on this unit"
    ],
    "bestFor": "Simple, reliable trail navigation"
  },
  {
    "id": "best-gps-for-hiking-3",
    "rank": 3,
    "badge": "Best Screen and Battery",
    "name": "Handheld GPS for Hiking",
    "price": "$159.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41dqnAXTjpL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FT2DV7TP?tag=rvgearlab-amz-20",
    "description": "The NiesahYan handheld has a 3.2 inch sunlight-readable screen and physical buttons in an anti-slip body. It supports multiple satellite systems, GPS, Galileo, BeiDou and QZSS, with a listed location precision of within 6 feet. Anti-slip body design helps it stay in hand with cold or wet fingers.\n\nA rechargeable battery gives up to 36 hours of use, charging by standard USB-C, and an IP66 water-resistant rating suits any weather. It includes a USA topo map, a 3-axis compass and a barometric altimeter.\n\nCompared with the Garmins, it offers the largest screen and the longest stated battery life at a lower price. It suits hikers who want a big, easy-to-read display and long runtime. The USB-C charging makes it simple to top up from a power bank on a multi-day trip.",
    "specs": [
      "3.2 inch sunlight-readable screen",
      "Multi-GNSS, within 6 ft precision",
      "36 hour battery, IP66, USB-C"
    ],
    "pros": [
      "Largest 3.2 inch screen of the four",
      "Stated 36 hours of battery life",
      "IP66 water-resistant body with USB-C charging",
      "Includes a USA topo map for trail navigation"
    ],
    "cons": [
      "Map detail level is not described on the listing",
      "No named map data source on the listing"
    ],
    "bestFor": "Big screen, long battery"
  },
  {
    "id": "best-gps-for-hiking-4",
    "rank": 4,
    "badge": "Best Budget",
    "name": "YuisyNie S160 Handheld GPS for Hiking",
    "price": "$92.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41zHAfzutML._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HNVMG89C?tag=rvgearlab-amz-20",
    "description": "The YuisyNie S160 is a compact handheld GPS with a 2.4 inch color display and real-time tracking. It supports four satellite systems, GPS, Galileo, BeiDou and GLONASS, for accuracy in steep country and dense forests. The compact body is comfortable to carry on a chest strap or in a pocket.\n\nIt includes a 3-axis compass, a barometric altimeter, and sunrise and sunset times, and a rechargeable battery gives up to 20 hours of continuous use by USB-C. The unit has no maps, so it records your track and guides you back to your starting point. The ability to store waypoints along a track helps you find a campsite or water source again.\n\nIt is the entry pick of this shortlist. It suits hikers on known trails who want breadcrumb tracking and a return-to-start function, not turn-by-turn maps.",
    "specs": [
      "2.4 inch color display, 4 satellite systems",
      "20 hour rechargeable battery",
      "Track recording, no maps"
    ],
    "pros": [
      "Four satellite systems for steady tracking",
      "Return-to-start guidance from your recorded tracks",
      "20 hours of rechargeable battery use",
      "Lowest price among the handhelds in this guide"
    ],
    "cons": [
      "No maps on the unit, only tracks",
      "Shorter battery life than the NiesahYan"
    ],
    "bestFor": "Breadcrumb tracking on known trails"
  }
];

export const howWeEvaluated = [
  {
    "title": "Screen and controls",
    "description": "We compared screen sizes from 2.2 to 3.2 inches and button operation. A screen readable in sunlight and buttons that work with gloves matter on trails."
  },
  {
    "title": "Satellite support and accuracy",
    "description": "We looked at GPS, GLONASS, Galileo and multi-band reception. More systems and multi-band help in canyons and under dense trees."
  },
  {
    "title": "Maps and sensors",
    "description": "We noted preloaded maps, compasses and barometric altimeters. A unit with maps does more than record a track. Map ownership matters, since preloaded maps save time and data."
  },
  {
    "title": "Battery and charging",
    "description": "We compared stated runtimes of 20 and 36 hours and USB-C charging. Multi-day trips need a power plan."
  },
  {
    "title": "Durability",
    "description": "We checked IP66 and rugged build claims. A GPS has to survive rain and drops."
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
    "subheading": "By Trip Type",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Backcountry in canyons and forests",
          "Garmin GPSMAP 65s",
          "Multi-band GNSS and TopoActive maps."
        ],
        [
          "Trail hiking with topo maps",
          "Garmin eTrex 22x",
          "Preloaded TopoActive maps with 8 GB memory."
        ],
        [
          "Multi-day trips, wants a big screen",
          "NiesahYan 3.2 Inch GPS",
          "A 3.2 inch screen and 36 hour battery."
        ],
        [
          "Known trails, return to start",
          "YuisyNie S160 GPS",
          "Records tracks and guides back to the start."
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
          "YuisyNie S160 GPS or NiesahYan 3.2 Inch GPS"
        ],
        [
          "Mid of this shortlist",
          "Garmin eTrex 22x or Garmin GPSMAP 65s"
        ]
      ]
    }
  },
  {
    "subheading": "Maps Included vs Track Only",
    "cards": [
      {
        "label": "Preloaded maps",
        "text": "The Garmin GPSMAP 65s, Garmin eTrex 22x and NiesahYan 3.2 Inch GPS show trails and terrain. They suit off-trail and unfamiliar routes."
      },
      {
        "label": "Track only",
        "text": "The YuisyNie S160 GPS records where you have been and guides you back. It suits known trails."
      }
    ],
    "note": "For route finding choose the Garmin GPSMAP 65s; for simple breadcrumbs pick the YuisyNie S160 GPS."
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
          "Multi-band accuracy",
          "Garmin GPSMAP 65s"
        ],
        [
          "8 GB plus SD card",
          "Garmin eTrex 22x"
        ],
        [
          "Largest screen and 36 hours",
          "NiesahYan 3.2 Inch GPS"
        ],
        [
          "Lowest price",
          "YuisyNie S160 GPS"
        ]
      ]
    }
  },
  {
    "subheading": "For Hiking Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A sunlight-readable screen, preloaded maps, a compass and an altimeter."
      },
      {
        "label": "In this comparison",
        "text": "The Garmin GPSMAP 65s combines topo maps with multi-band accuracy, and the NiesahYan 3.2 Inch GPS offers a large screen."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more if you hike off-trail: the Garmin GPSMAP 65s and Garmin eTrex 22x add proven topo maps that the YuisyNie S160 GPS does not include."
      },
      {
        "label": "Save if",
        "text": "Save if you stick to marked trails: the YuisyNie S160 GPS is the entry pick of this shortlist, and the NiesahYan 3.2 Inch GPS is a small step above it."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Screen size and readability",
    "explanation": "Screen size sets how much map you see at once, and sunlight readability decides whether you can read it on a bright ridge. The NiesahYan offers 3.2 inches, the GPSMAP 65s 2.6 inches and the eTrex 22x 2.2 inches. A bigger screen is easier to read but takes more space in a pocket. Check the stated size and a sunlight-readable claim. A larger screen also draws more battery, so look at both size and runtime together. Zooming the map in and out is easier on a larger display."
  },
  {
    "criterion": "Satellite systems and accuracy",
    "explanation": "A GPS fix gets better with more satellite systems and, on some units, multi-band signals. The GPSMAP 65s uses expanded GNSS with multi-band technology, which improves accuracy near cliffs and trees but uses more battery. The eTrex 22x uses GPS and GLONASS, and the NiesahYan and YuisyNie add Galileo and BeiDou. Check the systems listed and think about your terrain. Open sky always gives a better fix than a narrow gorge, so give the unit a minute to settle before you set off."
  },
  {
    "criterion": "Preloaded maps",
    "explanation": "Maps are what turn a dot on a screen into a route. The GPSMAP 65s includes routable TopoActive maps and a federal public land map, the eTrex 22x preloads TopoActive maps and the NiesahYan includes a USA topo map. The YuisyNie has no maps. Check what is preloaded and whether you can add more. Learning the map controls at home saves frustration on the trail."
  },
  {
    "criterion": "Battery life and charging",
    "explanation": "Battery life limits how long you can track. The NiesahYan lists 36 hours and the YuisyNie lists 20 hours of continuous use, both by USB-C. Cold weather and multi-band mode reduce runtime. Carry a small power bank or spare cells, and check the stated hours. Turning off the backlight and tracking at a longer interval stretches the run."
  },
  {
    "criterion": "Sensors: compass and altimeter",
    "explanation": "A 3-axis compass gives a heading even when you are standing still, and a barometric altimeter tracks climbs more reliably than satellite height. The GPSMAP 65s, NiesahYan and YuisyNie list both. A good altimeter helps with weather changes too. Check the sensor list. Calibrate the compass after changing batteries so the heading stays true."
  },
  {
    "criterion": "Water resistance and build",
    "explanation": "A hiking GPS gets rained on and dropped. The NiesahYan lists IP66 and the Garmins are described as rugged. A unit without a rating should be kept in a pocket during storms. Check the rating in the listing. A lanyard or carabiner clip keeps the unit from being dropped on a steep slope."
  }
];

export const faq = [
  {
    "q": "Is a handheld GPS better than a phone for hiking?",
    "a": "It is more reliable in rain, cold and low battery, and its buttons work with gloves. The Garmin GPSMAP 65s is button operated with a sunlight-readable screen. A phone is a good backup, so carry both. A handheld also leaves your phone battery free for photos and emergency calls, which is a real advantage on a long day."
  },
  {
    "q": "What is multi-band GNSS?",
    "a": "Multi-band receivers use more than one frequency from each satellite, which improves accuracy where signals bounce, such as near cliffs and in dense forest. The Garmin GPSMAP 65s lists it. The trade-off is higher battery use."
  },
  {
    "q": "Do I need maps on my GPS?",
    "a": "Maps help you find routes off marked trails. The Garmin eTrex 22x preloads TopoActive maps, and the YuisyNie S160 GPS has none and only records tracks. Learn the unit before relying on it. Maps also show contour lines, water sources and trail junctions that a plain track cannot."
  },
  {
    "q": "How long will the battery last?",
    "a": "It depends on the unit and settings. The NiesahYan 3.2 Inch GPS lists up to 36 hours and the YuisyNie S160 GPS lists up to 20 hours of continuous use. Carry a power bank for longer trips. Cold temperatures can reduce runtime, so keep the unit in an inner pocket on winter hikes."
  },
  {
    "q": "Should I carry a paper map too?",
    "a": "Yes, always. Electronics can fail, and a paper map and compass cost little and weigh almost nothing. Use the GPS to confirm your position. Learn to read both so you can check the GPS against the terrain around you. A small whistle and a spare battery are also worth adding to the kit."
  },
  {
    "q": "Can a hiking GPS work without cell service?",
    "a": "Yes, a handheld GPS receives signals directly from satellites and needs no cell coverage, which is why it suits remote trails. The Garmin GPSMAP 65s and Garmin eTrex 22x use preloaded maps, so route display works fully offline. Features that rely on a phone, such as the Garmin Explore app sync, need a connection only when you plan or review a trip. Download any extra maps before you leave home and test the unit on a short local walk first."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Dog Boots for Hiking",
    "href": "/campsite-gear/best-dog-boots-for-hiking"
  },
  {
    "title": "Best Dog Water Bottle for Hiking",
    "href": "/campsite-gear/best-dog-water-bottle-for-hiking"
  },
  {
    "title": "Best Dog Backpack for Hiking",
    "href": "/campsite-gear/best-dog-backpack-for-hiking"
  }
];
