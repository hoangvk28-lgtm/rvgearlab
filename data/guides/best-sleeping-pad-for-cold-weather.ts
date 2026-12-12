export const guideSlug = "best-sleeping-pad-for-cold-weather";
export const guideTitle = "5 Best Sleeping Pad for Cold Weather in 2026";
export const metaTitle = "Best Sleeping Pad for Cold Weather in 2026";
export const metaDescription = "Compare cold weather sleeping pads by ASTM R-value, thickness, weight and inflation method so winter campers stay warm on frozen ground and snow.";
export const mainKeyword = "best sleeping pad for cold weather";
export const introParagraphs = [
  "In cold weather the ground steals more heat than the air does. Your sleeping bag's fill gets crushed flat under your body, so the insulation between your back and frozen soil or snow is almost entirely the pad. A bag rated for 15 F will still leave you shivering on a thin summer pad, which is why winter campers spend as much thought on R-value as on the bag itself.",
  "R-value is the number to shop by, and since the ASTM F3340 standard arrived around 2020 it has been comparable across brands that test to it. As a rough guide, under R 2 is summer only, R 2 to 4 covers three seasons, R 4 to 5.5 handles cold nights, and R 5.5 and up is for camping near 0 F. Bag temperature ratings assume a pad near R 5.4, so a winter bag on a lower pad underperforms its label.",
  "We compared listings for insulated pads on stated R-value and whether a test standard backs it, thickness, weight, packed size and how each one inflates. Foam futons and floor mattresses without a stated R-value were left out, since there is no way to judge their warmth on cold ground. Five pads made the list, from a certified R 9 single to a two-person pad and a budget thick pad with a built-in pump."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/51K8O6d2JbL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-sleeping-pad-for-cold-weather-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Elegear 4” Thick Sleeping Pad for Camping with 9 R-Value Insulated",
    "price": "$69.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/51K8O6d2JbL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0G8JGDXLG?tag=rvgearlab-amz-20",
    "description": "The Elegear R9 Pad carries an R-value of 9, SGS tested and certified to ASTM F3340-22, the highest certified rating in this guide. A 9-layer insulation system sits inside a 4 in thick mummy-shaped pad with densely spaced support cells. It weighs 2.2 lb and uses 20D tear-resistant nylon backed by a reinforced TPU layer.\n\nAgainst the Hikenture R6.2 Pad, the Elegear adds nearly 3 points of certified R-value and almost an inch of thickness, at the cost of about 0.7 lb more weight. That R 9 rating sits well past the R 5.5 mark used for camping near 0 F, so it has margin for snow camping and frozen ground. The OGERY R9 Pad claims the same number, while the Elegear names both the lab and the standard behind it.\n\nThis is the pad for winter campers who sleep on snow or frozen ground and want a rating they can trust. The mummy shape saves weight for backpackers who still need deep-winter warmth. It also suits cold sleepers in milder conditions who want a pad that never holds the sleep system back.",
    "specs": [
      "ASTM F3340-22 R 9",
      "4 in thick, 2.2 lb",
      "20D nylon with TPU layer"
    ],
    "pros": [
      "Certified R 9 is the warmest tested rating here",
      "Four inches of thickness with dense support cells",
      "Light enough at 2.2 lb for winter backpacking",
      "Names both the test lab and the standard"
    ],
    "cons": [
      "Mummy shape gives less room for side sleepers",
      "Heavier than the 1.53 lb Hikenture R6.2 Pad",
      "Inflation method is not described on the listing"
    ],
    "bestFor": "Snow camping and frozen ground"
  },
  {
    "id": "best-sleeping-pad-for-cold-weather-2",
    "rank": 2,
    "badge": "Lightest Winter Pad",
    "name": "Hikenture Sleeping Pad R-Value 6.2 Insulated Camping Mattress for Cold Weather with Pump Sack",
    "price": "$69.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41RMRvj0yoL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DKTBK87R?tag=rvgearlab-amz-20",
    "description": "The Hikenture R6.2 Pad has an R-value of 6.2 tested to ASTM F3340-22, in a 3.2 in thick pad that weighs 1.53 lb. Its storage bag doubles as a 40 L pump sack that fills the pad in about three pumps. The pad uses a TPU liner inside its shell.\n\nNext to the Elegear R9 Pad it gives up some warmth and thickness to save about 0.7 lb, which makes it the lightest pad here. R 6.2 still clears the R 5.5 level suited to camping near 0 F, so it covers most winter trips below the treeline. The pump sack keeps breath out of the valve, and three pumps means less time kneeling in the cold at camp.\n\nPick the Hikenture R6.2 Pad for winter backpacking and ski touring where every ounce counts. It is a strong match for a sleeping bag rated near 20 F, which assumes a pad in the R 5 range. Three-season backpackers who want one pad for shoulder season and winter will get the most from it.",
    "specs": [
      "ASTM F3340-22 R 6.2",
      "3.2 in thick, 1.53 lb",
      "40 L pump sack"
    ],
    "pros": [
      "Lightest pad here at 1.53 lb",
      "Tested R 6.2 suits camping near 0 F",
      "Pump sack inflates the pad in three pumps",
      "Names the ASTM test standard behind its rating"
    ],
    "cons": [
      "About 3 R points below the Elegear R9 Pad",
      "Thinner at 3.2 in than the thicker pads here",
      "Pad shape and width are not stated on the listing"
    ],
    "bestFor": "Winter backpacking where weight matters"
  },
  {
    "id": "best-sleeping-pad-for-cold-weather-3",
    "rank": 3,
    "badge": "Thickest Single Pad",
    "name": "OGERY R-Value 9.0 Sleeping Pad for Camping",
    "price": "$59.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41-R-hqE0jL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HPNP7DJC?tag=rvgearlab-amz-20",
    "description": "The OGERY R9 Pad lists an R-value of 9.0 from multiple reflective layers that cut heat loss to the ground. It inflates to 4.7 in thick, the most cushioning of the single pads here, and packs down to roughly 5.1 x 5.1 x 9.4 in. The shell is 40D nylon with a TPU coating.\n\nCompared with the Elegear R9 Pad it adds about 0.7 in of thickness and uses a tougher 40D shell, which suits rough ground and side sleepers who press their hips deep into the pad. An included pump bag inflates it without blowing into the valve, which keeps moisture from your breath out of the insulation. The air level adjusts so you can set a firmer or softer feel.\n\nThis is the pick for car campers and winter tent campers who want deep cushion and a high stated R-value in one pad. Side sleepers who bottom out on thinner pads get the most from its 4.7 in loft. It lands below the Elegear on price, which makes it a value route to a thick winter pad.",
    "specs": [
      "Stated R 9.0",
      "4.7 in thick",
      "40D nylon, TPU coated"
    ],
    "pros": [
      "Thickest single pad here at 4.7 inches",
      "Reflective layers reduce heat loss to the ground",
      "Pump bag keeps breath moisture out of the pad",
      "Tough 40D shell suits rough campsites"
    ],
    "cons": [
      "No test standard is named for its R 9.0 claim",
      "Weight is not stated on the listing",
      "Tall loft can feel tippy for restless sleepers"
    ],
    "bestFor": "Side sleepers and winter car camping"
  },
  {
    "id": "best-sleeping-pad-for-cold-weather-4",
    "rank": 4,
    "badge": "Best for Two People",
    "name": "Hikenture R5.8 Double Sleeping Pad",
    "price": "$99.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41Gs03YQDJL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HFRM9TV5?tag=rvgearlab-amz-20",
    "description": "The Hikenture Two-Person Pad is a two-person pad measuring 79 x 47.5 in, rated R 5.8 in SGS testing to ASTM F3340-18. It is 3.15 in thick with wave-shaped air chambers that spread weight evenly so the middle stays level. The storage bag doubles as a 30 L pump sack that fills it in about seven pumps.\n\nWhere the Hikenture R6.2 Pad is a solo pad, this one gives couples a single continuous surface with no gap to fall into, and sharing body heat on one pad helps on cold nights. Its R 5.8 sits just above the R 5.5 line for near 0 F camping. It rolls down compactly for a pad this wide, so it still fits in a car or a shared pack.\n\nPick the Hikenture Two-Person Pad for couples and parents sharing a tent with a child in cold weather. One pad is quicker to inflate and arrange than two singles, and it stops pads from sliding apart overnight. It suits winter car campers who want a tested rating on a full-width surface.",
    "specs": [
      "ASTM F3340-18 R 5.8",
      "79 x 47.5 in, 3.15 in thick",
      "30 L pump sack"
    ],
    "pros": [
      "One wide surface with no gap between sleepers",
      "Tested R 5.8 suits cold-weather camping",
      "Wave chambers spread weight to stop sagging",
      "Pump sack doubles as the storage bag"
    ],
    "cons": [
      "Most expensive pad in this guide",
      "Lowest tested R-value of the three certified pads",
      "Title also mentions R 6.2, which muddies the rating"
    ],
    "bestFor": "Couples camping in cold weather"
  },
  {
    "id": "best-sleeping-pad-for-cold-weather-5",
    "rank": 5,
    "badge": "Best Budget",
    "name": "Wanfifi Camping Sleeping Pad 5.5 R Crystal Velvet 6\" Thick Camping Mat",
    "price": "$32.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41wH8VamXbL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0H11MLYFC?tag=rvgearlab-amz-20",
    "description": "The Wanfifi Velvet Pad lists an R-value of 5.5 and inflates to 6 in thick, the deepest cushion in this guide. Its four-layer build pairs a soft crystal velvet top with TPU coating and a 210D nylon base with TPU coating. A built-in foot pump and a leak-proof valve mean no pump sack to carry.\n\nNext to the OGERY R9 Pad it trades several points of stated R-value for more thickness and a quiet flocked top that stays silent when you roll over. Side snap buttons join two Wanfifi pads into a shared bed. It weighs 3.3 lb and packs to about 5.6 x 5.6 x 10.6 in, close to the size of a large water bottle.\n\nThis is the pick for car campers on a budget who sleep cold and rarely camp below freezing, where R 5.5 is enough. Side sleepers who want a soft, quiet surface will like the 6 in loft and velvet top. It lands at the entry price of this guide, well below the certified pads.",
    "specs": [
      "Stated R 5.5",
      "6 in thick, 3.3 lb",
      "Built-in foot pump"
    ],
    "pros": [
      "Deepest cushion here at 6 inches",
      "Quiet velvet top does not crinkle overnight",
      "Built-in foot pump needs no extra gear",
      "Lowest price of the five pads"
    ],
    "cons": [
      "No test standard is named for its R 5.5 claim",
      "Heaviest single pad here at 3.3 lb",
      "Too heavy for most winter backpacking"
    ],
    "bestFor": "Budget winter car camping and side sleepers"
  }
];

export const howWeEvaluated = [
  {
    "title": "Stated R-value and test standard",
    "description": "We ranked pads first on R-value, giving more weight to ratings backed by a named ASTM F3340 test. A number with no standard behind it was treated as a maker claim."
  },
  {
    "title": "Thickness and support",
    "description": "We compared inflated thickness and chamber design, since a pad that bottoms out at the hip loses insulation where you press hardest. Side sleepers need more depth than back sleepers."
  },
  {
    "title": "Weight and packed size",
    "description": "Listed weights and packed dimensions were compared for winter backpackers. Car campers can carry more, so heavier pads were judged on comfort instead."
  },
  {
    "title": "Inflation in the cold",
    "description": "We looked at pump sacks, built-in pumps and valves. Breath moisture inside a pad can freeze on cold nights, so pumps that keep breath out earned credit."
  },
  {
    "title": "Shell durability",
    "description": "Shell denier and coatings were compared, since winter camping puts pads on frozen, gritty or icy ground where punctures are hardest to fix."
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
    "subheading": "By Coldest Expected Night",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Snow camping and nights near 0 F",
          "Elegear R9 Pad",
          "Its certified R 9 rating gives the most margin on snow and frozen ground."
        ],
        [
          "Winter backpacking near 10 to 20 F",
          "Hikenture R6.2 Pad",
          "A tested R 6.2 at 1.53 lb balances warmth and pack weight."
        ],
        [
          "Cold car camping for a side sleeper",
          "OGERY R9 Pad",
          "Its 4.7 in loft and stated R 9.0 keep hips off the cold ground."
        ],
        [
          "Couples on cold nights",
          "Hikenture Two-Person Pad",
          "A 47.5 in wide surface rated R 5.8 lets two people share body heat."
        ],
        [
          "Cool nights just above freezing",
          "Wanfifi Velvet Pad",
          "A stated R 5.5 with 6 in of cushion covers mild cold on a budget."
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
          "Wanfifi Velvet Pad or OGERY R9 Pad"
        ],
        [
          "Mid of this shortlist",
          "Elegear R9 Pad or Hikenture R6.2 Pad"
        ],
        [
          "Top of this shortlist",
          "Hikenture Two-Person Pad"
        ]
      ]
    }
  },
  {
    "subheading": "Certified Rating vs Maker Claim",
    "cards": [
      {
        "label": "Certified to ASTM F3340",
        "text": "The Elegear R9 Pad, Hikenture R6.2 Pad and Hikenture Two-Person Pad publish R-values from the ASTM F3340 test, so their numbers compare fairly across brands."
      },
      {
        "label": "Stated without a standard",
        "text": "The OGERY R9 Pad and Wanfifi Velvet Pad state R 9.0 and R 5.5 without naming a test, and they win on thickness and price instead."
      }
    ],
    "note": "When your safety depends on staying warm, buy the certified Elegear R9 Pad; for milder car camping the OGERY R9 Pad is a sound value."
  },
  {
    "subheading": "By Sleep Style",
    "table": {
      "headers": [
        "Best pick",
        "Recommended pick"
      ],
      "rows": [
        [
          "Back sleeper counting ounces",
          "Hikenture R6.2 Pad"
        ],
        [
          "Side sleeper on frozen ground",
          "OGERY R9 Pad"
        ],
        [
          "Restless sleeper who hates crinkle noise",
          "Wanfifi Velvet Pad"
        ],
        [
          "Two sleepers sharing one surface",
          "Hikenture Two-Person Pad"
        ],
        [
          "Cold sleeper in deep winter",
          "Elegear R9 Pad"
        ]
      ]
    }
  },
  {
    "subheading": "For Snow Camping Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "An ASTM F3340 R-value of 5.5 or higher, a durable shell, a pump that keeps breath moisture out and ideally a foam pad underneath for backup."
      },
      {
        "label": "In this comparison",
        "text": "The Elegear R9 Pad is the snow pick with a certified R 9 and a TPU-backed 20D shell; the Hikenture R6.2 Pad is the lighter option, best stacked on a foam pad for the coldest nights."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend more on the Elegear R9 Pad or Hikenture Two-Person Pad if you camp on snow, since a certified rating is the one number you can rely on when the ground is frozen."
      },
      {
        "label": "Save if",
        "text": "Save with the Wanfifi Velvet Pad for car camping just above freezing, or stack a foam pad under the Hikenture R6.2 Pad instead of buying a second high R pad."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "ASTM-tested R-value",
    "explanation": "R-value measures how well a pad resists heat flowing from your body into the ground, and a higher number means more warmth. Since around 2020 the ASTM F3340 test has made ratings comparable across brands that use it, while untested numbers can be inflated. For cold weather, aim for R 4 to 5.5, and go to R 5.5 or more for camping near 0 F or on snow. The Elegear R9 Pad, Hikenture R6.2 Pad and Hikenture Two-Person Pad all name ASTM F3340 in their listings, while the OGERY and Wanfifi state a number without a standard."
  },
  {
    "criterion": "Stacking pads to add warmth",
    "explanation": "R-values add when you stack pads, so a closed-cell foam pad under an inflatable raises total warmth and protects against a puncture. That makes stacking a cheaper route to a winter rating than buying one very high R pad. Lay the foam pad on the bottom so it shields the inflatable from frozen ground and ice. A foam pad near R 2 under the Hikenture R6.2 Pad pushes the combined rating past R 8."
  },
  {
    "criterion": "Thickness for your sleep position",
    "explanation": "Thickness decides whether your hip and shoulder press through to the ground, which matters for warmth as well as comfort because compressed pads insulate less at the pressure point. Back sleepers are usually fine near 3 in, while side sleepers often want 4 in or more. Look for the inflated thickness in inches on the listing. The Wanfifi Velvet Pad reaches 6 in and the OGERY R9 Pad 4.7 in, while the Hikenture R6.2 Pad sits at 3.2 in."
  },
  {
    "criterion": "Matching the pad to your bag",
    "explanation": "Sleeping bag ratings under EN 13537 and ISO 23537 assume you are lying on a pad around R 5.4. Put a 15 F bag on an R 2 pad and you lose much of that rating through your back. Pair any bag rated near or below freezing with a pad at R 5 or more. The Hikenture Two-Person Pad at R 5.8 and the Hikenture R6.2 Pad both meet that bar."
  },
  {
    "criterion": "Inflation without breath moisture",
    "explanation": "Blowing into a pad puts warm, wet breath inside, and on a freezing night that moisture can condense or freeze within the insulation. Pump sacks and built-in pumps avoid that and save effort at altitude. Check whether a pump sack, a built-in pump or neither comes with the pad. The OGERY R9 Pad includes a pump bag for this reason, the Wanfifi Velvet Pad has a built-in foot pump, and both Hikenture pads use pump sacks."
  },
  {
    "criterion": "Weight against the trip",
    "explanation": "A winter pad for backpacking should stay near 1.5 to 2.5 lb, while car campers can carry a heavier, thicker pad without penalty. Heavier pads usually add thickness or wider shapes rather than warmth. Compare the listed weight with your pack plan and ignore words like ultralight without a number. The Hikenture R6.2 Pad weighs 1.53 lb, while the Wanfifi Velvet Pad weighs 3.3 lb."
  }
];

export const faq = [
  {
    "q": "What R-value do I need for winter camping?",
    "a": "For nights below freezing, aim for R 4 to 5.5, and for camping near 0 F or on snow, R 5.5 or higher. The Elegear R9 Pad and Hikenture R6.2 Pad both clear that higher bar with ASTM-tested ratings. Cold sleepers should add a margin. Stacking a foam pad underneath is a cheap way to raise the total."
  },
  {
    "q": "Why am I cold in a winter sleeping bag?",
    "a": "The pad is often the cause, since your body crushes the bag's fill underneath you and the ground pulls heat straight through. Bag ratings assume a pad near R 5.4, so a summer pad undoes a good bag. Switching to a pad like the Hikenture R6.2 Pad or Elegear R9 Pad usually fixes it. Eating before bed and wearing a dry base layer and hat help too."
  },
  {
    "q": "Is a certified R-value worth paying more for?",
    "a": "When temperatures are low enough to be risky, yes, because an ASTM F3340 rating is comparable across brands while an untested number may be optimistic. The Elegear R9 Pad names both the lab and the standard. The OGERY R9 Pad states the same R 9.0 without a test, and it lands lower on price. For milder trips the claim matters less than thickness and comfort."
  },
  {
    "q": "Should I inflate my pad by mouth in the cold?",
    "a": "It is better not to, because breath moisture inside the pad can condense or freeze on a cold night. Use a pump sack like those with the Hikenture R6.2 Pad and Hikenture Two-Person Pad, or a built-in pump like the Wanfifi Velvet Pad's foot pump. The OGERY R9 Pad includes a pump bag as well. Top off the pressure after the pad has cooled to the outside temperature, since cold air contracts."
  },
  {
    "q": "Can two people share one pad in winter?",
    "a": "Yes, and sharing body heat on one surface helps on cold nights. The Hikenture Two-Person Pad measures 79 x 47.5 in with a tested R 5.8, so neither sleeper rolls into a gap. Two Wanfifi Velvet Pads also snap together at the sides. Pair a shared pad with a two-person quilt or two bags zipped together for the best warmth."
  },
  {
    "q": "How do I repair a pad punctured on frozen ground?",
    "a": "Find the leak at home by inflating the pad and brushing on soapy water, then patch it dry with the kit or a TPU patch. In camp, a foam pad laid under the inflatable keeps you insulated even if it goes flat. Tough shells like the OGERY R9 Pad's 40D nylon resist punctures better than thin fabrics. Clear stones and ice chunks before laying out any pad."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Sleeping Bag for Hot Weather",
    "href": "/sleep-gear/best-sleeping-bag-for-hot-weather"
  },
  {
    "title": "Best Sleeping Pad for Car Camping",
    "href": "/sleep-gear/best-sleeping-pad-for-car-camping"
  },
  {
    "title": "Best Camping Mattress for Back Pain",
    "href": "/sleep-gear/best-camping-mattress-for-back-pain"
  },
  {
    "title": "Best Camping Bed for Truck Bed",
    "href": "/sleep-gear/best-camping-bed-for-truck-bed"
  }
];
