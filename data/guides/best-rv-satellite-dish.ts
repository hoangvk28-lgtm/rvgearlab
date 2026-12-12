export const guideSlug = "best-rv-satellite-dish";
export const guideTitle = "2 Best RV Satellite Dish in 2026";
export const metaTitle = "Best RV Satellite Dish in 2026";
export const metaDescription = "Compare the best RV satellite dishes for DISH service, weighing the Winegard Playmaker with receiver against the lighter KING Tailgater portable dome.";
export const mainKeyword = "best rv satellite dish";
export const introParagraphs = [
  "A satellite dish is how RV owners get live TV where broadcast towers and cell signal run out, from desert boondocking spots to national forest campgrounds. Unlike an over-the-air antenna, it pulls the same programming lineup wherever you park in the contiguous US, as long as it can see the right part of the sky. For sports fans and anyone who wants the same channels at home and on the road, that consistency is the whole appeal.",
  "Both picks here are portable automatic domes built for DISH, and that focus is deliberate. A dish has to match the provider, since a DISH antenna will not work with DIRECTV programming, and portable domes are the most flexible way to get DISH in an RV. A portable unit can sit on the ground away from trees to find a clear southern sky, ride on the roof with an optional mount, or move to your next rig when you trade in.",
  "We compared listings for portable DISH domes from Winegard and KING, setting aside refurbished copies, antenna-only bundles of the same dome and standalone receivers. That leaves two distinct approaches: a kit with the receiver in the box and a larger reflector, or a lighter dome you pair with a receiver you already own or buy separately. Either one works with DISH's pay-as-you-go or existing home service, so the choice comes down to what you already have."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/310kuoixiFL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-rv-satellite-dish-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "Winegard Dish Playmaker PL7000R Portable Satellite TV Antenna with Receiver",
    "price": "$399.11",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/310kuoixiFL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B074CPRJSD?tag=rvgearlab-amz-20",
    "description": "The Winegard PL7000R is a portable automatic DISH antenna sold with a DISH Wally HD receiver, so the kit is ready to watch out of the box. It uses a larger military grade aluminum alloy reflector for improved signal strength. The dome is powered through a single coax connection from the receiver, with no separate power supply.\n\nCompared with the KING DT4400, the Winegard PL7000R saves you buying a receiver separately, since the single tuner Wally with an RF remote, remote finder and built-in apps is included. It automatically finds DISH satellite orbital locations, including 110 and 119, to bring in HD programming. An optional RK-4000 roof kit lets you mount it permanently on the RV roof when you want it always ready.\n\nThis is the dish for RV owners starting from scratch who want one box with everything needed for DISH. It suits campers who split time between the ground and a roof mount, since the RK-4000 kit adds that option later. For a complete first DISH setup it is the strongest choice.",
    "specs": [
      "Includes DISH Wally HD receiver",
      "Larger aluminum reflector",
      "Single coax power"
    ],
    "pros": [
      "Wally HD receiver included with remote finder and apps",
      "Larger aluminum reflector for stronger signal",
      "Automatic satellite acquisition with no manual aiming",
      "Optional RK-4000 kit allows a roof install"
    ],
    "cons": [
      "Works only with DISH programming, not DIRECTV",
      "The RK-4000 roof kit is sold separately",
      "Wally is single tuner, so one TV channel at a time"
    ],
    "bestFor": "A complete first DISH setup"
  },
  {
    "id": "best-rv-satellite-dish-2",
    "rank": 2,
    "badge": "Best Lightweight Portable",
    "name": "KING DT4400 DISH Tailgater Portable/Roof Mountable Satellite TV Antenna",
    "price": "$405.57",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31ud+23tbnL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B07GNN4PMK?tag=rvgearlab-amz-20",
    "description": "The KING DT4400 is a portable and roof-mountable DISH satellite antenna that weighs only eight pounds. It automatically locks onto the signal once you point it toward the sky, which takes the guesswork out of setup. KING pairs it with DISH pay-as-you-go HD programming with no contract.\n\nAgainst the Winegard PL7000R, the KING DT4400 is the dome alone, which suits owners who already have a DISH Wally receiver or want to add the portable to home service. At eight pounds it is easy to carry to a clear spot away from trees. It can be mounted on the roof or stay unattached for flexibility.\n\nPick the KING DT4400 if you already own a compatible DISH receiver or want the lightest dome to carry around camp. It suits owners who move between rigs, tailgate at games and camp in wooded sites. For a light, flexible DISH dome it is the easy choice.",
    "specs": [
      "Eight pound dome",
      "Automatic signal lock",
      "Portable or roof-mountable"
    ],
    "pros": [
      "Eight pound dome carries easily to a clear spot",
      "Automatic locking takes guesswork out of setup",
      "Mounts to the roof or stays portable",
      "Works with DISH pay-as-you-go programming and no contract"
    ],
    "cons": [
      "Receiver is not included in the box",
      "Works only with DISH service, not other providers",
      "You must call DISH to enable it before traveling"
    ],
    "bestFor": "Owners with an existing DISH receiver"
  }
];

export const howWeEvaluated = [
  {
    "title": "Provider match",
    "description": "We limited this guide to DISH-compatible domes, since a dish only works with the provider it is built for. Both picks name DISH on the listing."
  },
  {
    "title": "Complete kit versus dome only",
    "description": "We compared what comes in the box, especially whether a receiver is included. A missing receiver changes the real cost and setup."
  },
  {
    "title": "Portability and mounting",
    "description": "We compared stated weight, handles and roof mount options. A portable dome must be easy to carry to open sky and simple to mount if you want it on the roof."
  },
  {
    "title": "Automatic acquisition",
    "description": "We checked that each dome finds satellites automatically. Manual aiming of a dish at a campsite is the main frustration these domes solve."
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
    "subheading": "By what you already own",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "No DISH receiver yet",
          "Winegard PL7000R",
          "It includes a DISH Wally HD receiver with an RF remote and built-in apps."
        ],
        [
          "Already own a DISH Wally receiver",
          "KING DT4400",
          "The dome alone pairs with your existing receiver and weighs eight pounds."
        ],
        [
          "Want a roof install later",
          "Winegard PL7000R",
          "The optional RK-4000 roof kit mounts the dome permanently on the RV."
        ],
        [
          "Camping in wooded sites",
          "KING DT4400",
          "Its light weight makes it easy to carry to a clear patch of southern sky."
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
          "Winegard PL7000R"
        ],
        [
          "Mid of this shortlist",
          "KING DT4400"
        ]
      ]
    }
  },
  {
    "subheading": "Complete kit vs dome only",
    "cards": [
      {
        "label": "Complete kit",
        "text": "The Winegard PL7000R bundles the dome with a Wally HD receiver and a larger aluminum reflector, so one purchase covers everything."
      },
      {
        "label": "Dome only",
        "text": "The KING DT4400 is the dome alone at eight pounds, ideal if a DISH receiver is already in the RV or home."
      }
    ],
    "note": "If you have never had DISH in the RV, the Winegard PL7000R avoids a second purchase."
  },
  {
    "subheading": "By priority",
    "table": {
      "headers": [
        "Best pick",
        "Recommended pick"
      ],
      "rows": [
        [
          "Everything in one box",
          "Winegard PL7000R"
        ],
        [
          "Lightest dome to carry",
          "KING DT4400"
        ],
        [
          "Stronger reflector",
          "Winegard PL7000R"
        ]
      ]
    }
  },
  {
    "subheading": "For Pay-As-You-Go Campers Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A dome that works with DISH pay-as-you-go programming and a receiver plan that matches it."
      },
      {
        "label": "In this comparison",
        "text": "The KING DT4400 is promoted for DISH pay-as-you-go HD programming with no contract, which suits seasonal campers who only pay for the months they travel."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "The Winegard PL7000R costs more up front because the Wally receiver is in the box, which is worth it if you do not already own one."
      },
      {
        "label": "Save if",
        "text": "The KING DT4400 saves money when a compatible DISH receiver is already on hand, since you only buy the dome."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Matching your TV provider",
    "explanation": "Satellite domes are built for a specific provider, and a DISH dome cannot receive DIRECTV programming. Buying the wrong one means a return and a wasted trip. Both the Winegard PL7000R and KING DT4400 are designed for DISH. Look for the provider name in the listing title before anything else."
  },
  {
    "criterion": "Receiver included or separate",
    "explanation": "A portable dome needs a compatible receiver inside the RV to show anything on screen. If you buy a dome without one, you must add a receiver before your first trip. The Winegard PL7000R includes a DISH Wally HD receiver, while the KING DT4400 does not. Check the listing for receiver included or not included wording."
  },
  {
    "criterion": "Clear view of the southern sky",
    "explanation": "In North America, DISH satellites sit in the southern sky, so trees or buildings to the south block the signal. A portable dome solves this by letting you carry it to an open patch of ground. The KING DT4400 weighs eight pounds, which makes that move easy. Survey your site's southern sky before parking if TV matters to you."
  },
  {
    "criterion": "Roof mount option",
    "explanation": "A roof-mounted dome is always ready and safe from foot traffic, while a ground-placed one can find gaps in trees. Having both options gives the most flexibility. The KING DT4400 can be roof mounted, and the Winegard PL7000R accepts the optional RK-4000 roof kit. Check whether mounting hardware is included or sold separately."
  },
  {
    "criterion": "One TV or more",
    "explanation": "Portable domes often serve one receiver and one channel at a time, so two TVs in the RV show the same channel. That is fine for most couples and frustrating for families who want different shows. The Winegard PL7000R ships with a single tuner Wally receiver. Check the listing for single TV wording and how many receivers it supports."
  }
];

export const faq = [
  {
    "q": "Will these dishes work with DIRECTV?",
    "a": "No, both picks are built for DISH programming. The Winegard PL7000R and KING DT4400 acquire DISH satellites only. DIRECTV customers need a dome built for that provider. Always check the provider name on the listing before ordering."
  },
  {
    "q": "What is the most common mistake with a portable RV dish?",
    "a": "Setting the dome where trees block the southern sky is the most common mistake. In North America the DISH satellites sit to the south, so even a lightweight dome like the KING DT4400 needs a clear view that way. Many owners place the dome on the ground away from the RV rather than on the roof in a wooded site. Another common slip is forgetting to call DISH to activate portable service before the trip."
  },
  {
    "q": "Is the Winegard with receiver worth it over the KING dome alone?",
    "a": "It is worth it if you do not already own a DISH Wally receiver, since buying one separately adds cost and a second order. The Winegard PL7000R also has a larger aluminum reflector for signal strength. If a receiver is already in your RV, the KING DT4400 is the better value. Your existing equipment decides the answer."
  },
  {
    "q": "How do I set up a portable satellite dome at camp?",
    "a": "Place the dome on level ground with a clear view of the southern sky, run the coax to the receiver and power on the receiver. The Winegard PL7000R is powered through that single coax, so no extra power cord is needed. The dome then finds the DISH satellites automatically. Run the receiver's signal check if the picture does not appear in a few minutes."
  },
  {
    "q": "Can two TVs in the RV watch different channels?",
    "a": "Usually not with these setups, since the included Wally is a single tuner receiver. With the Winegard PL7000R, every TV fed from that receiver shows the one channel it is tuned to. Families who need independent viewing on two TVs should look at other systems. For most couples one shared channel is fine."
  },
  {
    "q": "How do I care for a portable dome on the road?",
    "a": "Keep the dome in its case or strapped down while driving so it cannot slide and crack. Check the coax connectors for corrosion and keep them dry, since a poor connection causes signal loss. A roof-mounted KING DT4400 should have its mounting feet checked for tightness after rough roads. Wipe dust off the dome so it does not block the signal."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best RV Fuse Block",
    "href": "/power-electrical/best-rv-fuse-block"
  },
  {
    "title": "Best Generator Parallel Kit",
    "href": "/power-electrical/best-generator-parallel-kit"
  },
  {
    "title": "Best RV Starlink Mount",
    "href": "/power-electrical/best-rv-starlink-mount"
  },
  {
    "title": "Best RV Tv Antenna",
    "href": "/power-electrical/best-rv-tv-antenna"
  }
];
