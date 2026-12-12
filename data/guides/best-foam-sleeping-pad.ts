export const guideSlug = "best-foam-sleeping-pad";
export const guideTitle = "5 Best Foam Sleeping Pad in 2026";
export const metaTitle = "Best Foam Sleeping Pad in 2026";
export const metaDescription = "Five foam sleeping pads compared, from closed-cell trail pads that never deflate to thick memory foam rolls for car camping, cots and truck beds.";
export const mainKeyword = "best foam sleeping pad";
export const introParagraphs = [
  "A foam sleeping pad earns its place for one simple reason: it cannot go flat at 2 a.m. There is no valve to fail and no seam to leak, so the cushion you lie down on is the cushion you wake up on. That reliability is why thru-hikers strap closed-cell pads to the outside of their packs and why car campers roll thick foam mattresses into the back of a truck.",
  "The word foam covers two very different products, though, and buyers mix them up constantly. Closed-cell foam is light, waterproof and nearly indestructible, yet it sleeps firm and insulates modestly for its bulk. Memory foam and open-cell foam feel far plusher, but they weigh several pounds and pack like a sleeping bag rather than a yoga mat, so they belong in a vehicle, cot or RV bunk.",
  "This guide covers both camps on purpose. Each pick was weighed on thickness, insulation clues such as an R-value or reflective layer, packed size and weight, cover and base construction, and how well its design matches the trip it is sold for. The result runs from a 14 ounce accordion pad for the trail to a 3 inch roll-up mattress that doubles as a guest bed at home."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41KD4laDyKL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-foam-sleeping-pad-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Therm-a-Rest Z Lite Original Camping and Backpacking Sleeping Pad",
    "price": "$49.95",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41KD4laDyKL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B00453NA1E?tag=rvgearlab-amz-20",
    "description": "The Therm-a-Rest Z Lite Original is the closed-cell foam pad that most other accordion pads are measured against. It weighs 14 ounces, unfolds to 72 by 20 inches and folds down to a 20 by 5 by 5.5 inch block that straps neatly to a pack. The dimpled surface traps warm air, and the listing quotes an R-value of 1.7 for the original version.\n\nAgainst the FOCHIER Foam Pad, the Z Lite trades a reflective aluminum film for a dual-density build that is softer on top and denser underneath. That denser bottom layer is what lets it shrug off gravel, thorns and frozen ground night after night. Next to the OGERY Foam Pad it is a fraction of the weight, which is exactly why it rides on the outside of backpacks rather than in the trunk of a car.\n\nThis is the pad for backpackers, thru-hikers and winter campers who want a mat that never punctures and can be stacked under an inflatable for extra warmth. It also makes a sturdy sit pad at lunch stops and a ground layer under a cot. Made in the USA, it is the dependable default for anyone carrying their bed on their back.",
    "specs": [
      "72 x 20 in, 14 oz",
      "Folds to 20 x 5 x 5.5 in",
      "Dimpled closed-cell foam, R 1.7"
    ],
    "pros": [
      "Closed-cell foam cannot puncture or slowly leak overnight",
      "Weighs just 14 ounces for the full length",
      "Softer top layer and denser, tougher bottom layer",
      "Stacks under an air pad to add winter warmth"
    ],
    "cons": [
      "Firm feel will not satisfy most side sleepers",
      "Folded block is bulky enough to ride outside the pack",
      "Twenty inch width leaves broad shoulders hanging over"
    ],
    "bestFor": "Backpacking and stacking in winter"
  },
  {
    "id": "best-foam-sleeping-pad-2",
    "rank": 2,
    "badge": "Best Self-Inflating Foam",
    "name": "OGERY Self-Inflating Sleeping Pad",
    "price": "$58.79",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41wJN9HQtAL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FXX7VX7N?tag=rvgearlab-amz-20",
    "description": "The OGERY pad is a 3 inch self-inflating mattress with a memory foam core, measuring 77 by 27 inches when open. Open the valve and the foam expands on its own to draw in air, then a built-in foot pump lets you set firmness without blowing into it. Abrasion-resistant nylon covers the top, and a textured base helps keep it from sliding around a tent floor.\n\nIt sits between the closed-cell Therm-a-Rest Z Lite and the pure memory foam rolls from CYMULA and HomeMate. Compared with the Z Lite it is far wider and plusher, and the foam inside quiets the crinkle that all-air pads make every time you roll over. Compared with the CYMULA Roll Mattress it packs into a stuff sack, so a car camper can carry real cushioning without giving up half the cargo area.\n\nPick the OGERY when comfort matters most and the walk from car to tent is short. Side sleepers who find closed-cell pads punishing will appreciate the 3 inches of adjustable support. It is a strong fit for tent campers who want a quieter, warmer bed than an air mattress.",
    "specs": [
      "77 x 27 x 3 in when inflated",
      "Built-in foot pump for firmness",
      "Memory foam core, non-slip base"
    ],
    "pros": [
      "Three inches of foam suits side and back sleepers",
      "Foot pump fine-tunes firmness without lung power",
      "Foam fill keeps it quieter than air-only pads",
      "Wide 27 inch surface fits broader shoulders comfortably"
    ],
    "cons": [
      "Has a valve, so a puncture is still possible",
      "No R-value is published, so insulation is a guess",
      "Too heavy for most backpacking trips"
    ],
    "bestFor": "Car and tent campers who want plush foam"
  },
  {
    "id": "best-foam-sleeping-pad-3",
    "rank": 3,
    "badge": "Best Budget",
    "name": "FOCHIER F Foam Camping Pads for Hiking",
    "price": "$39.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51sFMmKsKfL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0FPLWS2DJ?tag=rvgearlab-amz-20",
    "description": "The FOCHIER pad is the entry pick here and a straightforward closed-cell accordion mat made from lightweight IXPE foam. A peanut-shaped outline trims material at the head and feet, and the egg-crate peaks and valleys trap warm air. An aluminum film on one face acts as a heat reflector to bounce body warmth back toward you.\n\nIt follows the same fold-and-go idea as the Therm-a-Rest Z Lite at a lower price, swapping the Z Lite's dual-density foam for a reflective coating. That shaped outline makes the folded stack lighter to carry and quicker to deploy than a full rectangle. Unlike the OGERY Foam Pad or the HomeMate Foam Mattress, there is nothing to inflate and nothing to leak, so it is ready the instant it unfolds.\n\nThis is the pad for budget backpackers, scouts and hammock campers who want a moisture-proof layer that never fails. It also protects an inflatable pad from sharp ground when laid underneath, and works as a sit pad or picnic mat. Anyone building a first lightweight kit can start here and upgrade later.",
    "specs": [
      "IXPE closed-cell foam",
      "Aluminum film heat reflector",
      "Peanut shape, accordion fold"
    ],
    "pros": [
      "Lowest cost way into a foam pad that cannot deflate",
      "Reflective aluminum film bounces body heat back up",
      "Shaped outline saves weight at the head and feet",
      "Doubles as a sit pad or shield under inflatables"
    ],
    "cons": [
      "No R-value is published, so cold-ground warmth is unproven",
      "Thin closed-cell foam sleeps firm on rocky ground",
      "Weight and exact dimensions are not stated on the listing"
    ],
    "bestFor": "Budget backpackers and hammock users"
  },
  {
    "id": "best-foam-sleeping-pad-4",
    "rank": 4,
    "badge": "Best for Vehicles and Cots",
    "name": "HomeMate 3 Inch Memory Foam Camping Mattress Pad: Portable Car Sleeping Pad",
    "price": "$44.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51jFjxJNzaL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BXPF92LT?tag=rvgearlab-amz-20",
    "description": "The HomeMate is a 3 inch roll-up camping mattress that layers memory foam over high-density support foam. It comes in sizes from a kid version through cot, single, twin and twin XL, so it can be matched to a cot frame, an SUV cargo floor or a truck bed. A waterproof, anti-slip bottom and a removable, washable zip cover make it easy to keep clean on the road.\n\nWhere the OGERY Foam Pad relies on air and a valve, the HomeMate is solid foam all the way through, so there is no setup step at all. It also comes in narrow cot sizing, which the CYMULA Roll Mattress line skips in favor of guest-bed widths up to queen. Compared with the closed-cell Therm-a-Rest Z Lite it is in a different league of cushioning, built for a vehicle rather than a backpack.\n\nChoose the HomeMate for car camping, cot camping, van builds and RV bunks where a real mattress feel matters more than packed size. The washable cover suits dusty campsites and kids. It rolls up with straps and fits into its travel bag between trips.",
    "specs": [
      "3 in memory plus support foam",
      "Kid, cot, single, twin, twin XL sizes",
      "Washable zip cover, anti-slip base"
    ],
    "pros": [
      "Memory foam over support foam gives a true mattress feel",
      "Cot size fits standard camping cots neatly",
      "Removable zip cover goes straight in the wash",
      "Waterproof, anti-slip bottom grips tent and truck floors"
    ],
    "cons": [
      "Rolled bulk needs real cargo space in the vehicle",
      "Weight is not stated, so plan for a heavy carry",
      "No insulation rating for sleeping on cold ground"
    ],
    "bestFor": "Cots, SUVs and truck beds"
  },
  {
    "id": "best-foam-sleeping-pad-5",
    "rank": 5,
    "badge": "Best Camp and Guest Bed",
    "name": "CYMULA Camping Mattress Pad Sleeping Mat",
    "price": "$57.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51hZPPWBJoL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0BZ87ZQ7W?tag=rvgearlab-amz-20",
    "description": "The CYMULA is a high-density memory foam roll-up mattress with OEKO-TEX certified materials and a fiberglass-free flame-retardant layer. It is sold in seven sizes, from a 63 by 26 inch child size up through twin XL, full and queen, all at 3 inches thick. A fleece cover with adjustable buckles, packing straps and a storage bag keep it rolled and tidy.\n\nIt pairs naturally with the HomeMate Foam Mattress as the other solid foam roll in this guide, and its edge is the wider size range and the certified, fiberglass-free build. Full and queen widths let two people share one mattress in a large tent, wall tent or camper. Against the OGERY Foam Pad it gives up packability in exchange for a bed with no valve and no pump at all.\n\nThis is the right pick for families and couples who camp out of a vehicle and want one mattress that also serves as a guest bed at home. The waterproof, non-slip bottom handles a tent floor or a living room carpet equally well. Shoppers who care about certified materials next to the skin will value the OEKO-TEX label.",
    "specs": [
      "3 in high-density memory foam",
      "Seven sizes up to queen",
      "OEKO-TEX, fiberglass-free fire layer"
    ],
    "pros": [
      "Seven sizes include full and queen for couples",
      "OEKO-TEX certified materials with no fiberglass",
      "Fleece cover buckles closed for a tight roll",
      "Doubles as a guest floor bed between trips"
    ],
    "cons": [
      "Bulky once rolled, so plan the vehicle space first",
      "Fleece cover may hold damp after humid nights",
      "No insulation rating for cold-ground camping"
    ],
    "bestFor": "Couples, families and guest-bed duty"
  }
];

export const howWeEvaluated = [
  {
    "title": "Foam type versus trip type",
    "description": "We sorted each pad by its core, closed-cell, self-inflating foam or solid memory foam, and judged it against the trip its maker designed it for. A pad that is excellent in a truck bed can be a poor choice on a 10 mile approach, so the category drove the comparison."
  },
  {
    "title": "Insulation evidence",
    "description": "We looked for a stated R-value first and design clues such as dimpled surfaces or reflective films second. Pads with no published rating were noted as such, because warmth on cold ground is the most common surprise with foam."
  },
  {
    "title": "Packed size and weight",
    "description": "We compared listed weights and folded or rolled dimensions to decide whether each pad can realistically be carried or must ride in a vehicle. Missing weights were treated as a sign to plan for a heavy carry."
  },
  {
    "title": "Cover, base and cleaning",
    "description": "We evaluated washable covers, non-slip and waterproof bases, and fabric durability, since foam that cannot be cleaned or that slides off a cot loses its appeal fast. Certified materials earned credit where the listing named them."
  },
  {
    "title": "Size range and fit",
    "description": "We compared lengths and widths against common body sizes, cot frames and cargo floors. Pads offered in multiple sizes were judged on how well each size matches a real use case."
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
    "subheading": "By How You Get to Camp",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Backpacking or thru-hiking",
          "Therm-a-Rest Z Lite",
          "14 ounces and a 20 by 5 by 5.5 inch fold strap easily to any pack"
        ],
        [
          "Ultralight on a tight budget",
          "FOCHIER Foam Pad",
          "IXPE closed-cell foam with a reflective film costs the least here and cannot deflate"
        ],
        [
          "Tent camping a short walk from the car",
          "OGERY Foam Pad",
          "3 inch self-inflating memory foam packs into a sack and adjusts with a foot pump"
        ],
        [
          "Cot, SUV or truck bed",
          "HomeMate Foam Mattress",
          "solid 3 inch memory and support foam comes in a dedicated cot size"
        ],
        [
          "Couple sharing one bed",
          "CYMULA Roll Mattress",
          "full and queen sizes put two sleepers on one foam surface"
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
          "FOCHIER Foam Pad or HomeMate Foam Mattress"
        ],
        [
          "Mid of this shortlist",
          "Therm-a-Rest Z Lite or CYMULA Roll Mattress"
        ],
        [
          "Top of this shortlist",
          "OGERY Foam Pad"
        ]
      ]
    }
  },
  {
    "subheading": "Closed-Cell Foam vs Memory Foam",
    "cards": [
      {
        "label": "Closed-cell foam",
        "text": "Sealed-cell foam cannot absorb water or puncture, weighs about a pound and packs flat, yet sleeps firm. The Therm-a-Rest Z Lite and FOCHIER Foam Pad are both closed-cell accordion pads built for carrying."
      },
      {
        "label": "Memory foam",
        "text": "Soft open-cell foam contours to hips and shoulders for a bed-like feel, at the cost of several pounds and a large rolled size. The OGERY Foam Pad, HomeMate Foam Mattress and CYMULA Roll Mattress all use memory foam."
      }
    ],
    "note": "Carry the Therm-a-Rest Z Lite on the trail; drive with the HomeMate Foam Mattress or OGERY Foam Pad."
  },
  {
    "subheading": "By Sleeping Position",
    "table": {
      "headers": [
        "Best match",
        "Recommended pick"
      ],
      "rows": [
        [
          "Back sleeper on the trail",
          "Therm-a-Rest Z Lite"
        ],
        [
          "Side sleeper in a tent",
          "OGERY Foam Pad"
        ],
        [
          "Side sleeper on a cot",
          "HomeMate Foam Mattress"
        ],
        [
          "Two people who move a lot",
          "CYMULA Roll Mattress"
        ],
        [
          "Back sleeper in a hammock or bivy",
          "FOCHIER Foam Pad"
        ]
      ]
    }
  },
  {
    "subheading": "For Cold-Weather Stacking Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A full-length closed-cell pad with a published R-value that lies flat under an inflatable and protects it from sharp ground."
      },
      {
        "label": "In this comparison",
        "text": "The Therm-a-Rest Z Lite is the clear pick, with a published R-value and a denser bottom layer, while the FOCHIER Foam Pad is the budget alternative whose reflective film adds warmth."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the OGERY Foam Pad or CYMULA Roll Mattress if you sleep on your side and drive to camp, since 3 inches of memory foam and wide sizing change sleep quality far more than any other upgrade."
      },
      {
        "label": "Save if",
        "text": "Save with the FOCHIER Foam Pad or Therm-a-Rest Z Lite if you carry your bed on your back, because closed-cell foam is cheaper, lighter and more reliable than anything thicker."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Closed-cell or memory foam",
    "explanation": "Closed-cell foam is a stiff, waterproof foam full of sealed bubbles, while memory foam is soft open-cell foam that molds to your body. The choice decides almost everything else: closed-cell pads weigh about a pound and cannot puncture, whereas a 3 inch memory foam mattress weighs several pounds and rolls up to the size of a duffel. A backpacker who buys a memory foam roll will leave it in the car after one trip, and a car camper on a closed-cell pad often sleeps badly. Read the title and first bullet for the words closed-cell, IXPE, memory foam or self-inflating before anything else."
  },
  {
    "criterion": "R-value and ground warmth",
    "explanation": "R-value measures how well a pad blocks heat from flowing into the ground, and under the ASTM F3340 standard used since about 2020 the numbers are comparable across brands. As a rough guide, below R 2 is summer only, R 2 to 4 covers three seasons, and R 4 to 5.5 handles cold nights. The Therm-a-Rest Z Lite listing quotes R 1.7, while the brand's current ASTM rating for it is R 2.0, which is three-season on its own and much warmer when stacked. Many foam mattresses publish no R-value at all, so treat a missing figure as a reason to add a closed-cell layer underneath in cold weather."
  },
  {
    "criterion": "Stacking potential",
    "explanation": "R-values add when pads are stacked, which is the single biggest advantage of a cheap closed-cell pad in a winter kit. Laying an R 2 foam pad under an R 3 inflatable gives roughly R 5, enough for genuinely cold nights, and the foam also shields the air pad from thorns and rock. This only works if the foam pad is full length or close to it and lies flat without curling. Look for the folded or rolled length and whether the listing mentions use under an inflatable mattress, as the FOCHIER Foam Pad does."
  },
  {
    "criterion": "Thickness and sleeping position",
    "explanation": "Thickness decides whether your hip and shoulder reach the ground when you lie on your side. Closed-cell accordion pads are usually well under an inch and suit back sleepers, while 3 inch memory foam or self-inflating pads keep a side sleeper's hip off hard dirt. Heavier sleepers compress foam more, so they generally need the thicker options. Find the thickness in inches in the title or dimensions bullet, and be wary of pads that list length and width but skip thickness."
  },
  {
    "criterion": "Packed size and carry weight",
    "explanation": "Foam does not compress the way air does, so packed size is fixed and often large. The Therm-a-Rest Z Lite folds to about 20 by 5 by 5.5 inches at 14 ounces, a size that straps outside a pack, while full-size memory foam rolls need dedicated cargo space. If the listing gives no weight, assume it is heavy, since light pads always advertise their weight. Measure your trunk, cot bag or pack straps against the folded or rolled dimensions before ordering."
  },
  {
    "criterion": "Cover, base and cleanability",
    "explanation": "Foam soaks up spills and body oils, so a removable, washable cover extends a mattress's life considerably. A waterproof, non-slip base matters just as much on nylon tent floors and smooth cot fabric, where an unsecured pad slides all night. Closed-cell pads need no cover because they wipe clean, which is part of why they last for years. Check the listing for a zip or buckle cover, machine-washable wording and an anti-slip or waterproof bottom."
  }
];

export const faq = [
  {
    "q": "Is a foam sleeping pad warm enough for winter camping?",
    "a": "A single closed-cell pad usually is not, because most sit around R 2, which is three-season territory. The trick is stacking: R-values add, so a Therm-a-Rest Z Lite under an insulated air pad can push the system near R 5. Memory foam mattresses like the HomeMate Foam Mattress publish no R-value, so pair them with a closed-cell layer underneath on frozen ground. A cot also helps, since it lifts you off the coldest surface entirely."
  },
  {
    "q": "Why does my foam pad feel thin compared with an air mattress?",
    "a": "Closed-cell foam is dense, so it supports you at well under an inch, and it is meant to insulate and protect rather than to feel plush. Side sleepers notice this most because the hip carries a small area of body weight. If you need cushioning, the OGERY Foam Pad or HomeMate Foam Mattress gives 3 inches of memory foam. Another option is laying the FOCHIER Foam Pad under a thicker pad for both comfort and protection."
  },
  {
    "q": "Is the Therm-a-Rest Z Lite worth it over the FOCHIER Foam Pad?",
    "a": "For frequent trips, usually yes. The Z Lite has a published R-value, a stated 14 ounce weight and dual-density foam that resists crushing for years. The FOCHIER Foam Pad costs less and adds a reflective film, but its weight and R-value are not published. Occasional campers and scouts will be well served by the FOCHIER, while thru-hikers tend to justify the Z Lite."
  },
  {
    "q": "How do I set up a self-inflating foam pad like the OGERY?",
    "a": "Unroll it, open the valve and let the foam expand on its own for several minutes, ideally before you set up the rest of camp. Once it has drawn in air, use the built-in foot pump to add firmness, then close the valve. To pack it, open the valve, roll from the far end toward the valve to push the air out, and close it before the final roll. Store it unrolled at home with the valve open so the foam keeps its rebound."
  },
  {
    "q": "How should I clean and store a memory foam camping mattress?",
    "a": "Remove the cover and machine wash it, as both the HomeMate Foam Mattress and CYMULA Roll Mattress allow. Never soak the foam itself, since it holds water for days; spot clean it and air it out in shade. Store the mattress flat or loosely rolled in a dry place rather than tightly strapped for months. Closed-cell pads such as the Therm-a-Rest Z Lite need only a wipe and can be stored folded."
  },
  {
    "q": "Can I use a foam pad on a camping cot?",
    "a": "Yes, and it is often the best way to make a cot comfortable and warm, because the open air under a cot steals heat. The HomeMate Foam Mattress sells a dedicated cot size, so it fits most frames without hanging over the rails. A closed-cell pad like the Therm-a-Rest Z Lite adds insulation on a cot for very little weight. Measure the cot's inside width before choosing a mattress size."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Closed Cell Foam Pad",
    "href": "/sleep-gear/best-closed-cell-foam-pad"
  },
  {
    "title": "Best Memory Foam Camping Pillow",
    "href": "/sleep-gear/best-memory-foam-camping-pillow"
  },
  {
    "title": "Best Elevated Camping Cot",
    "href": "/sleep-gear/best-elevated-camping-cot"
  },
  {
    "title": "Best Hammock Sleeping Pad",
    "href": "/sleep-gear/best-hammock-sleeping-pad"
  }
];
