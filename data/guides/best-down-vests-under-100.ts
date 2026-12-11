export const guideSlug = "best-down-vests-under-100";
export const guideTitle = "2 Best Down Vests Under 100 in 2026";
export const metaTitle = "Best Down Vests Under 100 in 2026";
export const metaDescription = "Two women's down vests under 100 dollars compared on fill, length, hood, pockets and layering use, for campers who want a warm core without sleeve bulk.";
export const mainKeyword = "best down vests under 100";
export const introParagraphs = [
  "A down vest keeps your core warm without bulking up your arms, which makes it one of the most useful camp layers: it fits under a shell, over a fleece or alone on a cool evening, and it compresses small. Down is the best insulation for its weight, and a vest uses little of it, so even a modest fill weight gives real warmth around the torso where it matters most. Down vests are also easy to pack, since they stuff into a pocket of a duffel or a small stuff sack.",
  "Only two listings in this price tier are genuine down vests, and both are women's. Others that surface for this search are polyester or down-alternative fill, which are fine garments but not down. Every pick here lands under $100, and the difference between them is length and hood on one side and a stated fill weight on the other. That is why the guide is short: a narrow list of vests that are clearly down is more useful than a long list that mixes fills.",
  "We evaluated the two on stated fill, cut, length, hood, pockets and care. Neither carries a fill power rating or an outdoor insulation standard, so judge them as casual to light-outdoor layers, not alpine insulation. Keep down dry, since it loses warmth when wet and takes a long time to dry. Think of these as one layer in a system, with a base layer beneath and a shell above."
];
export const lastUpdated = "2026-10-02";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41yU0XInjbL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-down-vests-under-100-1",
    "rank": 1,
    "badge": "Best Stated Down Fill",
    "name": "YUCOLEN Down Puffer Vest for Women Winter Quilted Coat Black XL",
    "price": "$39.97",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41yU0XInjbL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DD7KZJTC?tag=rvgearlab-amz-20",
    "description": "The YUCOLEN puffer vest is filled with 101 g of 85 percent duck down and 15 percent feather according to the listing. It has a relaxed fit, a stand collar, a zipper closure and two side pockets, and it can be hand washed or machine washed gently in cold water. That relaxed fit leaves room for a fleece or sweater underneath.\n\nIt is the only listing here that states a fill weight and a down-to-feather ratio, which makes its warmth easy to judge. An 85 percent down fill is a typical premium ratio for a light down garment.\n\nIt is the pick for women who want a clearly specified down vest to layer over a base layer or under a shell. A good fit for cool camp evenings and fall hikes. A stated fill weight makes it simple to compare against other vests you may see.",
    "specs": [
      "101 g of 85% duck down, 15% feather",
      "Relaxed fit, stand collar, zipper",
      "Two side pockets, cold wash care"
    ],
    "pros": [
      "Stated 101 g fill weight",
      "85 percent down ratio",
      "Stand collar covers the neck",
      "Two side pockets for hands and items"
    ],
    "cons": [
      "Not a long coat, torso coverage only",
      "No fill power rating stated"
    ],
    "bestFor": "Layering on cool camp evenings"
  },
  {
    "id": "best-down-vests-under-100-2",
    "rank": 2,
    "badge": "Best Long Hooded Cut",
    "name": "Inorin Womens Down Vest with Stand Collar Sleeveless Thick Hooded Sleeveless Winter OutwearLong Coats Jacket",
    "price": "$65.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41xlyRDk3zL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0B42PLRDY?tag=rvgearlab-amz-20",
    "description": "The Inorin is a long women's down vest with a stand collar and an attached hood. The listing describes extended length from shoulders to thighs, thick padding and a sleeveless construction that layers over sweaters or thermal tops. Sleeveless construction keeps the arms free for cooking and gathering firewood.\n\nIt gives more coverage than the YUCOLEN, with a hood and a longer cut that shield the neck and hips. It is a heavier, longer garment suited to stationary use.\n\nIt suits campers who want a long warm layer to wear around camp or on a cold morning walk. A good pick for fire-side lounging. Its hood and length give it more presence at a cold campfire than a short vest.",
    "specs": [
      "Long cut shoulders to thighs",
      "Stand collar with attached hood",
      "Thick padded sleeveless construction"
    ],
    "pros": [
      "Hood and long cut give extra coverage",
      "Thick padding for cold camps",
      "Sleeveless for easy layering",
      "Stand collar covers the neck"
    ],
    "cons": [
      "Fill weight and down type not stated",
      "Long cut is bulky for a pack"
    ],
    "bestFor": "Cold camp mornings and stationary use"
  }
];

export const howWeEvaluated = [
  {
    "title": "Fill and down ratio",
    "description": "We compared the YUCOLEN's stated 101 g fill and 85 percent down with the Inorin's general down description. Where a listing gave only the word down, we noted that gap."
  },
  {
    "title": "Length and coverage",
    "description": "We compared a standard-length vest to a long, hooded cut. Length changes both warmth and packability."
  },
  {
    "title": "Hood and collar",
    "description": "We looked at stand collars and hoods for neck warmth."
  },
  {
    "title": "Pockets and closures",
    "description": "We compared zippers and pocket layouts."
  },
  {
    "title": "Care",
    "description": "We noted wash instructions and down handling. Down needs gentle care, so we favored listings with clear instructions."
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
    "subheading": "By Use",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Layering and light outdoor use",
          "YUCOLEN Down Puffer Vest",
          "A stated 101 g of 85 percent duck down fill."
        ],
        [
          "Cold mornings and camp lounging",
          "Inorin Women's Hooded Down Vest",
          "A long hooded cut with thick padding."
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
          "YUCOLEN Down Puffer Vest"
        ],
        [
          "Mid of this shortlist",
          "Inorin Women's Hooded Down Vest"
        ]
      ]
    }
  },
  {
    "subheading": "Standard vs Long Hooded",
    "cards": [
      {
        "label": "Standard",
        "text": "The YUCOLEN Down Puffer Vest is shorter, lighter and easier to layer."
      },
      {
        "label": "Long hooded",
        "text": "The Inorin Women's Hooded Down Vest covers the thighs and head."
      }
    ],
    "note": "Choose standard for active use and long hooded for stationary warmth."
  },
  {
    "subheading": "By Priority",
    "table": {
      "headers": [
        "Priority",
        "Recommended pick"
      ],
      "rows": [
        [
          "Known fill weight",
          "YUCOLEN Down Puffer Vest"
        ],
        [
          "Maximum coverage",
          "Inorin Women's Hooded Down Vest"
        ]
      ]
    }
  },
  {
    "subheading": "For Camp Evenings Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A warm torso layer that slides under a shell and a collar or hood for the neck."
      },
      {
        "label": "In this comparison",
        "text": "The YUCOLEN Down Puffer Vest has a stand collar and the Inorin Women's Hooded Down Vest adds a hood. Both are sleeveless, so they leave your arms free for cooking and chopping wood."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "Spend toward the YUCOLEN Down Puffer Vest if you want a known fill weight for layering. Choose the stated down weight over a longer cut if you want to compare warmth."
      },
      {
        "label": "Save if",
        "text": "Save with the Inorin Women's Hooded Down Vest if you want a hooded cut for camp evenings, since both vests here sit in the same modest band for real down. The YUCOLEN Down Puffer Vest is the better buy only if a stated fill weight matters more to you than the hood."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Down content and fill weight",
    "explanation": "The warmth of a down garment depends on how much down is inside and how well it lofts. The YUCOLEN lists 101 g of 85 percent duck down with 15 percent feather. A listing that says only down insulation, as the Inorin does, gives you nothing to compare. Look for a gram figure and a down-to-feather ratio. For context, 101 g is a light fill, closer to a layering piece than a belay parka, so expect cool evening warmth rather than winter expedition performance. Pair it with a base layer from the same price tier for a complete cold-camp system."
  },
  {
    "criterion": "Fill power and loft",
    "explanation": "Fill power measures how much space an ounce of down fills, with 600 to 850 plus being typical for outdoor gear. Neither listing states it, so loft and warmth are harder to judge. A higher fill power gives more warmth for the weight. Treat vests without a rating as casual layers. Without a fill power figure, the best clue is how the vest looks when it arrives: lofty and rounded baffles mean the down has recovered from shipping. The Inorin listing does not state a rating, so shake it out before first use."
  },
  {
    "criterion": "Length and coverage",
    "explanation": "A short vest warms the torso and leaves your hips free for movement. A long vest like the Inorin covers the thighs, which helps when sitting on a cold seat but is bulky in a pack. Decide whether you are hiking or sitting. A vest that reaches the hips holds in warmth when you bend over a stove, while a short one rides up under a pack hip belt. Measure the back length against your torso before ordering."
  },
  {
    "criterion": "Hood and collar",
    "explanation": "A stand collar blocks wind from the neck, and a hood adds head protection. The Inorin has both and the YUCOLEN has a stand collar. A hood that cannot be removed adds warmth but also bulk. Check the collar height against your neck. A hood cannot be removed on every garment, which matters if you wear a helmet or a rain jacket hood over the top. Try the vest with the layers you plan to wear."
  },
  {
    "criterion": "Shell and water resistance",
    "explanation": "Down loses warmth when wet, so a water-resistant shell helps in drizzle. Neither listing states a water-resistance rating, so wear a shell over the vest in rain. Avoid washing and drying too often. Even a light drizzle can saturate the quilted seams over a long walk, so carry a packable shell for rain. Quilted baffles, the stitched channels that hold the down in place, also matter, because wide channels let down shift and leave cold spots. Check the product photos for even quilting across the chest and back."
  },
  {
    "criterion": "Care and storage",
    "explanation": "Wash down gently in cold water and dry on low with dryer balls to restore loft. The YUCOLEN lists hand or gentle machine wash in cold water, no bleach. Store uncompressed to keep loft. A damp vest should be shaken and dried slowly rather than left in a stuff sack. A vest with a clearly stated care routine, as the YUCOLEN offers, is easier to keep lofty over several seasons."
  }
];

export const faq = [
  {
    "q": "Is a down vest warm enough for camping?",
    "a": "As a layer, yes. It warms the core but leaves arms free. Combine it with a base layer and a shell on cold nights. Add a hat and gloves for the extremities, since a vest leaves them uncovered. Remember that body warmth depends on the whole layering system."
  },
  {
    "q": "What does 85 percent down mean?",
    "a": "It means 85 percent of the filling is down and 15 percent is small feathers, as on the YUCOLEN. A higher down percentage gives more loft for the weight. Fill weight, not just percentage, tells you how warm the vest will be, so look for both numbers. The YUCOLEN listing names duck down specifically."
  },
  {
    "q": "Should I wear a vest over or under a jacket?",
    "a": "Either. Under a shell it traps heat, and over a fleece it adds warmth without sleeve bulk. A long cut like the Inorin works best over. Try both options on a cool evening to see which fits your jacket. Either way, keep the zipper clear of the layer above."
  },
  {
    "q": "How do I wash a down vest?",
    "a": "Follow the label. The YUCOLEN lists hand or gentle machine wash in cold water. Dry on low with dryer balls. Avoid fabric softener, which coats down clusters and reduces loft."
  },
  {
    "q": "Does down work when wet?",
    "a": "No, it loses loft and warmth. Keep it dry and wear a shell in rain. Dry thoroughly before storing. Wet down takes a long time to dry, so avoid soaking it."
  },
  {
    "q": "Are other vests in this price range real down?",
    "a": "Many are polyester or down-alternative fill. Check the listing for down percentage or fill weight, as the YUCOLEN lists. Fiber insulation is a fine choice for damp weather, but it is a different product. This guide names only the vests whose listings clearly describe a down fill."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best Rain Jackets Under 100",
    "href": "/clothing-footwear/best-rain-jackets-under-100"
  },
  {
    "title": "Best Hiking Socks Under 25",
    "href": "/clothing-footwear/best-hiking-socks-under-25"
  },
  {
    "title": "Best Heated Jackets Under 150",
    "href": "/clothing-footwear/best-heated-jackets-under-150"
  },
  {
    "title": "Best Heated Gloves Under 100",
    "href": "/clothing-footwear/best-heated-gloves-under-100"
  }
];
