export const guideSlug = "best-rv-range-hood-replacement";
export const guideTitle = "2 Best RV Range Hood Replacement in 2026";
export const metaTitle = "Best RV Range Hood Replacement in 2026";
export const metaDescription = "Replacement RV range hood vent covers and damper kits compared on rough opening size, wall depth fit and what comes in the box for a clean swap.";
export const mainKeyword = "best rv range hood replacement";
export const introParagraphs = [
  "The outside end of an RV range hood takes a beating that the hood itself never sees. Sun turns the plastic brittle, a low branch snaps the flap, and once the damper stops closing you get rain streaks down the wall, wasps nesting in the duct and a cold draft over the stove. Replacing that exterior cover is one of the easiest repairs on a trailer, as long as the new part matches the hole in your sidewall. This guide focuses on that swap rather than on the range hood fan inside.",
  "Only two products earned a place here, a full repair kit and a one-piece replacement cover, because those are the parts that actually rebuild the outside vent. The same cover sold in a second color was trimmed to one listing, since color is the only difference. Both options are sold for RV sidewalls and fit the slot-shaped opening that most range hoods use.",
  "What separates a good replacement from a bad one is fit. The rough opening, the thickness of the wall the duct passes through, and whether the damper flap swings freely decide whether the new part seals or rattles for the next five years. Each pick below is judged on those points first and on finish and color second."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/217vLkaWF7L._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-rv-range-hood-replacement-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Camco RV Range Hood Vent Repair/Replacement Kit",
    "price": "$28.95",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/217vLkaWF7L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B09K4JQ3J7?tag=rvgearlab-amz-20",
    "description": "The Camco Vent Kit renews every outside piece of the vent, with three mounting flanges of different depths, a new damper flap and a scoop in durable polyethylene. It fits sidewall openings from 10 3/4 by 3 7/8 inches up to 11 by 4 1/8 inches and handles wall depths from 5/8 to 1 5/8 inches.\n\nNext to the Camp'N White Cover, the Camco gives you a choice of flange depth, so the duct sleeve meets the inside of the hood without a gap in thin or thick walls. Because the flap and scoop come as separate parts, you can replace a broken damper and the outer hood in one job instead of reusing a tired flap.\n\nPick it when the damper no longer closes, the sleeve is cracked, or you do not know the exact wall thickness of an older trailer. It is the most complete fix for owners who want the outside vent working like new.",
    "specs": [
      "Three flange depths",
      "New flap and scoop",
      "5/8 to 1 5/8 inch walls"
    ],
    "pros": [
      "Includes flap and scoop to rebuild the full damper",
      "Three flange depths fit thin and thick sidewalls",
      "Clear opening range listed for checking before purchase",
      "Polyethylene resists cracking better than brittle old covers"
    ],
    "cons": [
      "Black only, so it may stand out on white sidewalls",
      "Costs roughly double the one-piece Camp'N cover"
    ],
    "bestFor": "Rebuilding a broken damper and sleeve"
  },
  {
    "id": "best-rv-range-hood-replacement-2",
    "rank": 2,
    "badge": "Best Simple Swap",
    "name": "Camp'N RV Exhaust Vent Cover",
    "price": "$15.47",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31s84j5XurL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07LC36CQ3?tag=rvgearlab-amz-20",
    "description": "The Camp'N White Cover is a one-piece exterior range hood vent cover sold for trailers, campers and motorhomes, with installation hardware in the box. It is made for a slot opening a little over 10 inches wide and 3 1/2 inches tall, and it comes in white to blend with most trailer sidewalls.\n\nWhere the Camco Vent Kit is a set of parts you assemble to suit your wall, the Camp'N is a finished cover that goes up in one piece. It is the entry pick here, roughly half the cost of the Camco, and the white finish disappears on light fiberglass where a black cap would draw the eye.\n\nChoose it when the old cover is faded or cracked and the duct sleeve behind it is still sound. It suits owners who want a tidy, color-matched replacement in an afternoon with a screwdriver and a tube of sealant.",
    "specs": [
      "One-piece exterior cover",
      "White, hardware included",
      "About 3 1/2 inch tall opening"
    ],
    "pros": [
      "White finish blends with most trailer sidewalls",
      "Hardware included for a quick screw-on install",
      "Entry pick on price, about half the Camco kit",
      "One-piece design goes up with no assembly needed"
    ],
    "cons": [
      "Material is not named, so UV durability is unclear",
      "No separate flange options for unusual wall depths",
      "Opening size on the listing is partly cut off"
    ],
    "bestFor": "Replacing a faded cover on a sound duct"
  }
];

export const howWeEvaluated = [
  {
    "title": "Opening and wall fit",
    "description": "We compared each listing's stated rough opening and wall depth range. A cover that does not match the slot in your sidewall will leak no matter how much sealant goes around it."
  },
  {
    "title": "Damper parts",
    "description": "We looked at whether each product includes a working flap, since the damper is what keeps rain, bugs and drafts out. A kit that replaces the flap ranked above a cover that relies on the old one."
  },
  {
    "title": "Completeness of the box",
    "description": "We checked for mounting hardware, flanges and instructions so owners know what else to buy. Extra trips to the hardware store are the main reason a simple repair drags on."
  },
  {
    "title": "Finish and appearance",
    "description": "We noted color options and how each cover will look on a typical white or black-accented sidewall. Duplicate listings that differ only in color were kept to one."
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
    "subheading": "By What Failed",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Damper flap broken or stuck open",
          "Camco Vent Kit",
          "It includes a new flap and scoop, so the damper is replaced along with the cover."
        ],
        [
          "Faded or cracked cover, sleeve intact",
          "Camp'N White Cover",
          "It is a one-piece cover with hardware included that screws over the existing opening."
        ],
        [
          "Unsure of wall thickness",
          "Camco Vent Kit",
          "Its three flange depths cover sidewalls from 5/8 to 1 5/8 inches thick."
        ],
        [
          "White trailer sidewall",
          "Camp'N White Cover",
          "Its white finish blends with plain fiberglass where a black cap would stand out."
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
          "Camp'N White Cover"
        ],
        [
          "Mid of this shortlist",
          "Camco Vent Kit"
        ]
      ]
    }
  },
  {
    "subheading": "Full Kit vs One-Piece Cover",
    "cards": [
      {
        "label": "Full kit",
        "text": "The Camco Vent Kit supplies flanges, flap and scoop, so you can rebuild the vent to suit your wall depth and renew the damper in one job."
      },
      {
        "label": "One-piece cover",
        "text": "The Camp'N White Cover is a finished part that installs in one step with its own hardware, which is quicker when only the outer cover has failed."
      }
    ],
    "note": "If the flap no longer closes, buy the Camco Vent Kit rather than a cover alone."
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
          "Most complete repair",
          "Camco Vent Kit"
        ],
        [
          "Lowest cost",
          "Camp'N White Cover"
        ],
        [
          "Best color match on white walls",
          "Camp'N White Cover"
        ],
        [
          "Clearest size range on the listing",
          "Camco Vent Kit"
        ]
      ]
    }
  },
  {
    "subheading": "For Older Trailers Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A range of flange depths and a new damper flap"
      },
      {
        "label": "In this comparison",
        "text": "Older trailers often have brittle sleeves and odd wall thicknesses, which the Camco Vent Kit handles with its three flange depths and fresh flap."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "The Camco Vent Kit costs about twice as much, and the extra buys a new damper flap, a scoop and three flange depths that fit walls from 5/8 to 1 5/8 inches thick."
      },
      {
        "label": "Save if",
        "text": "The Camp'N White Cover is the entry pick and does the job well when the duct sleeve and damper behind the old cover are still in good shape."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Rough opening dimensions",
    "explanation": "The rough opening is the hole cut through the sidewall for the range hood duct, and the new cover has to match it. Too small and the cover will not seat, too large and it will not cover the edges of the hole. The Camco Vent Kit lists openings from 10 3/4 by 3 7/8 inches up to 11 by 4 1/8 inches, and the Camp'N White Cover lists a slot about 3 1/2 inches tall. Remove the old cover and measure the actual hole width and height before ordering."
  },
  {
    "criterion": "Sidewall depth range",
    "explanation": "The duct sleeve runs through the wall from the outside cover to the back of the range hood, so it must match the wall thickness. If the sleeve is too short, hot greasy air leaks into the wall cavity instead of leaving the coach. The Camco includes three flange depths that cover walls from 5/8 to 1 5/8 inches thick. Measure wall thickness at the opening with a tape or ruler, and choose a part whose range covers it."
  },
  {
    "criterion": "Working damper flap",
    "explanation": "The flap is a hinged door that opens when the fan pushes air out and falls shut when it stops. A stuck-open flap lets rain, wind and insects in and lets cabin heat escape all winter. The Camco Vent Kit includes a new flap and scoop, so the damper is renewed along with the cover. Check that the flap swings freely after installation by turning on the range hood fan and watching it lift."
  },
  {
    "criterion": "Weather-resistant material",
    "explanation": "The vent cover faces sun, rain and road spray every day, and UV is what makes older covers crack and crumble. A cover that goes brittle in a couple of seasons means repeating the job. The Camco is made of polyethylene, a plastic that stays flexible and resists cracking, while the Camp'N listing does not name its material. Look for a named plastic on the listing and favor UV-resistant materials for rigs parked outdoors."
  },
  {
    "criterion": "Sealant for a vertical wall",
    "explanation": "Every exterior cover needs a seal against the sidewall to keep water out of the wall cavity. Self-leveling sealant is meant for flat roof seams and would run down a sidewall, so a non-leveling sealant or butyl tape is the right choice here. Silicone is a poor pick because it does not accept paint and other sealants will not bond over its residue later. Check that your sealant is labeled non-leveling and compatible with your sidewall material before installing the Camco Vent Kit or Camp'N White Cover."
  },
  {
    "criterion": "Color against the sidewall",
    "explanation": "The vent sits at eye level on the curb side of many trailers, so a mismatched cover is noticeable. Black covers suit rigs with dark trim, while white blends into plain fiberglass. The Camp'N White Cover comes in white, and the same cover is also sold in black, while the Camco Vent Kit is black. Look at your existing vents and trim and pick the color that matches before ordering."
  }
];

export const faq = [
  {
    "q": "How do I know which replacement vent cover fits my RV?",
    "a": "Measure the hole in the sidewall, not the old cover, since covers overlap the opening by different amounts. The Camco Vent Kit fits openings from 10 3/4 by 3 7/8 inches up to 11 by 4 1/8 inches, with walls 5/8 to 1 5/8 inches thick. The Camp'N White Cover is made for a slot about 3 1/2 inches tall. If your hole is a different shape, such as a square or round duct, neither part will fit."
  },
  {
    "q": "What is the most common mistake when replacing a range hood vent cover?",
    "a": "Reusing old sealant or sealing with silicone is the mistake that causes most leaks. Old sealant must be scraped and cleaned off so the new bead bonds to clean siding. Silicone does not accept paint and other sealants will not bond over its residue, which makes the next repair harder. Use a non-leveling sealant or butyl tape with either the Camco Vent Kit or the Camp'N White Cover."
  },
  {
    "q": "Is the Camco kit worth it over a simple cover?",
    "a": "It is when the damper flap is broken or the sleeve behind the cover is cracked. The Camco Vent Kit replaces the flap, scoop and flange, so the whole vent works like new. If the flap still closes and the sleeve is intact, the Camp'N White Cover costs about half as much and fixes the outside appearance. Check the flap first by running the range hood fan and watching it open and close."
  },
  {
    "q": "How do I install a new exterior range hood vent cover?",
    "a": "Remove the screws on the old cover, cut through the old sealant with a plastic scraper and pull it off. Clean the siding with a mild solvent, check the duct sleeve and wall depth, and dry-fit the new Camco Vent Kit or Camp'N White Cover. Apply butyl tape or a bead of non-leveling sealant behind the flange, press the cover in place and drive the screws snug without cracking the plastic. Run the range hood fan to confirm the flap opens and closes freely."
  },
  {
    "q": "How do I keep bugs and birds out of the range hood vent?",
    "a": "A working damper flap is the first defense, since it should close whenever the fan is off. Check the flap on the Camco Vent Kit or Camp'N White Cover each season and clear any grease buildup that holds it open. Wasps like to build inside the scoop when a rig is stored, so look into the vent before your first trip of the year. Some owners also keep the inside range hood damper closed during storage for an extra barrier."
  },
  {
    "q": "Can I paint a replacement range hood vent cover?",
    "a": "Plastic covers can be painted with a paint made for plastics, but the finish wears where the flap rubs. It is usually easier to choose a cover that already matches, such as the Camp'N White Cover for white sidewalls. The Camco Vent Kit comes in black and suits rigs with dark trim. If you do paint, do it before installing and let it cure fully so the flap does not stick."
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
    "title": "Best RV Captains Chair Covers",
    "href": "/interior-comfort/best-rv-captains-chair-covers"
  }
];
