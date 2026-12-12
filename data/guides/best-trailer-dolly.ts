export const guideSlug = "best-trailer-dolly";
export const guideTitle = "5 Best Trailer Dolly in 2026";
export const metaTitle = "Best Trailer Dolly in 2026";
export const metaDescription = "Compare manual trailer dollies for campers, boats and utility trailers by tongue weight rating, ball size, pneumatic vs solid tires and frame build.";
export const mainKeyword = "best trailer dolly";
export const introParagraphs = [
  "A trailer dolly lets you move a trailer by hand into a garage, a side yard or a tight storage spot where backing with a truck is awkward or impossible. It is a short frame with two wheels, a hitch ball and a long handle, and it carries the front of the trailer while you push and steer. Used within its limits, it saves a lot of shouting, three-point turns and scraped fences. Used beyond them, it can tip, bend or run away on a slope.",
  "The first number on any dolly is its tongue weight rating, so we built this list around that figure and the trailers each one realistically suits. We compared ratings from 600 lbs up to 3,500 lbs, hitch ball sizes, tire type and diameter, and frame construction and finish. Handling details such as wheelbase width, handle length and wheel brakes also mattered, since they decide how controllable the dolly feels with a loaded tongue. Every pick here is a manual dolly you push by hand.",
  "Work out your tongue weight before you shop. Tongue weight is usually around 10 to 15 percent of the loaded trailer weight, so a 5,000 lb camper puts roughly 500 to 750 lbs on the coupler, and a tongue scale or a bathroom scale with a lever setup gives a firmer number. Then match the coupler size stamped on the trailer: 1-7/8, 2 or 2-5/16 inch. Finally, look at the ground you will roll across, because gravel and grass favor large air-filled tires."
];
export const lastUpdated = "2026-12-12";
export const readTime = "10 min";
export const heroImage = "https://m.media-amazon.com/images/I/41xJpte0eOL._SL500_.jpg";

export interface GuideProduct {
  id: string; rank: number; badge: string; name: string; price: string; rating: number | null; reviews: number | null;
  imageUrl: string; amazonUrl: string; description: string; specs: string[]; pros: string[]; cons: string[]; bestFor: string;
}

export const products: GuideProduct[] = [
  {
    "id": "best-trailer-dolly-1",
    "rank": 1,
    "badge": "Best Overall",
    "name": "VEVOR Trailer Dolly",
    "price": "$119.90",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41xJpte0eOL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DTHGKCHR?tag=rvgearlab-amz-20",
    "description": "The VEVOR dolly carries a 1,200 lb tongue weight rating with a 2 inch universal ball, which covers many small and mid-size travel trailers, boat trailers and cargo trailers. It rolls on 15.2 inch pneumatic tires, the largest on this list, which handle grass, sand and concrete smoothly. The frame is carbon steel with a rustproof powder-coated finish.\n\nAgainst the 600 lb AVGVLIJ 600lb Dolly and MaxxHaul 600lb, the VEVOR doubles the tongue rating, which opens it up to lighter travel trailers rather than just boats and utility trailers. Its widened wheelbase adds side-to-side stability when the tongue is loaded. The BESTOCEAN 3500lb carries more weight on solid casters, while the VEVOR's big air tires roll better on soft ground.\n\nThis is the best all-round dolly for owners moving a small camper, boat or cargo trailer across a mixed yard of gravel and grass. The 1,200 lb rating gives a healthy margin over most 600 to 900 lb tongues. It suits anyone who parks a trailer beside the house and needs to shuffle it into place by hand.",
    "specs": [
      "1,200 lb tongue capacity",
      "2 inch ball",
      "15.2 inch pneumatic tires"
    ],
    "pros": [
      "1,200 lb rating covers many small travel trailers",
      "Large 15.2 inch air tires roll well on grass and sand",
      "Widened wheelbase steadies a loaded tongue",
      "Powder-coated carbon steel resists rust outdoors"
    ],
    "cons": [
      "2 inch ball only, so other coupler sizes need a swap",
      "Pneumatic tires need air pressure checks"
    ],
    "bestFor": "Small campers on mixed yard surfaces"
  },
  {
    "id": "best-trailer-dolly-2",
    "rank": 2,
    "badge": "Highest Capacity",
    "name": "Trailer Dolly",
    "price": "$159.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41W3dC5MlIL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0GFV3DJLK?tag=rvgearlab-amz-20",
    "description": "The BESTOCEAN dolly is rated for 3,500 lbs of tongue weight and trailers up to 20,000 lbs, the highest figures on this list. It rides on 8 inch solid polyurethane swivel wheels with brakes and a frame of galvanized steel topped with powder coat and industrial paint. An adjustable tongue height and an included 2 inch ball help it hook up to many couplers.\n\nWhere the VEVOR 1200lb Dolly uses two large air tires, the BESTOCEAN uses swivel casters that turn in place and lock with brakes, which helps in a tight garage. Its galvanized and double-coated frame is the most corrosion-focused build here. Anti-loosening hardware and a long non-slip handle keep it solid with repeated use, and assembly takes about 20 minutes with simple tools.\n\nChoose the BESTOCEAN for heavier campers and boats on smooth concrete, where swivel casters and wheel brakes give the most control. The adjustable height suits couplers that sit high or low. It is the pick for owners who need far more tongue capacity than a 600 lb dolly can offer.",
    "specs": [
      "3,500 lb tongue capacity",
      "8 inch PU swivel wheels",
      "Galvanized steel, adjustable height"
    ],
    "pros": [
      "3,500 lb tongue rating is the highest on this list",
      "Swivel wheels with brakes lock the trailer in place",
      "Galvanized steel frame with powder coat and paint",
      "Adjustable tongue height eases hookup to many couplers"
    ],
    "cons": [
      "Small 8 inch casters struggle on gravel and grass",
      "Heavy trailers still need flat, hard ground to push by hand"
    ],
    "bestFor": "Heavier trailers on concrete floors"
  },
  {
    "id": "best-trailer-dolly-3",
    "rank": 3,
    "badge": "Best Adjustable Handle",
    "name": "Trailer Dolly",
    "price": "$39.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41oYlOlRe-L._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0HD7CWCWQ?tag=rvgearlab-amz-20",
    "description": "The AVGVLIJ dolly carries a 600 lb rating with a 2 inch hitch ball and dual 13 inch pneumatic tires. Its reinforced triangular steel frame gives dependable support under load, and a hammer-tone powder coat helps resist corrosion and wear. It is listed for RV, boat and utility trailers.\n\nCompared with the MaxxHaul 600lb, the AVGVLIJ adds an adjustable T-handle and a wide wheelbase that improve balance and handling. Its 13 inch tires sit a size up from the 12 inch tires on the MaxxHaul and JY Performance Dolly. The included 2 inch ball covers the most common small trailer coupler.\n\nPick the AVGVLIJ for pop-ups, small teardrops, boat trailers and utility trailers with tongues under 600 lbs. The adjustable handle helps owners of different heights get good leverage. It is a sensible step for anyone who wants air tires and an adjustable grip in a 600 lb class dolly.",
    "specs": [
      "600 lb capacity",
      "2 inch hitch ball",
      "13 inch pneumatic tires"
    ],
    "pros": [
      "Adjustable T-handle fits users of different heights",
      "13 inch air tires roll easily over common surfaces",
      "Reinforced triangular steel frame for solid support",
      "Hammer-tone powder coat helps resist corrosion"
    ],
    "cons": [
      "600 lb limit rules out most travel trailers",
      "No wheel brakes are listed for this dolly model"
    ],
    "bestFor": "Pop-ups, boats and small utility trailers"
  },
  {
    "id": "best-trailer-dolly-4",
    "rank": 4,
    "badge": "Best for Marinas",
    "name": "MaxxHaul Trailer Dolly",
    "price": "$97.06",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/31UoW6qEksL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B008CE0TN4?tag=rvgearlab-amz-20",
    "description": "The MaxxHaul dolly handles up to 600 lbs of tongue weight on boat, utility and jet ski trailers. Its 12 inch pneumatic tires absorb bumps and roll over gravel, grass, concrete and asphalt. The alloy steel frame carries an all-weather powder coat that resists rust, UV and moisture.\n\nThe MaxxHaul is built for repeated moves in garages, marinas and outdoor storage areas, and its weather-resistant coat suits damp lakeside lots. Its alloy steel frame is a sturdy step from the plain steel on the JY Performance Dolly, and its air tires ride softer than JY's solid tires. Against the AVGVLIJ 600lb Dolly, it is the simpler design with no adjustable handle to set.\n\nChoose the MaxxHaul for boat and personal watercraft trailers that live near water, where corrosion resistance matters. It lets one person reposition a trailer with no tow vehicle. Owners who move a small trailer around a storage lot every week will appreciate its straightforward build.",
    "specs": [
      "600 lb tongue capacity",
      "12 inch pneumatic tires",
      "Alloy steel, powder coat"
    ],
    "pros": [
      "All-weather powder coat resists rust, UV and moisture",
      "12 inch air tires absorb bumps on rough ground",
      "Alloy steel frame handles repeated heavy moves",
      "Lets one person reposition a trailer without a truck"
    ],
    "cons": [
      "Hitch ball size is not stated on the listing",
      "600 lb rating limits it to lighter trailers"
    ],
    "bestFor": "Boat and jet ski trailers near water"
  },
  {
    "id": "best-trailer-dolly-5",
    "rank": 5,
    "badge": "Best for 1-7/8 Couplers",
    "name": "Trailer Dolly",
    "price": "$69.99",
    "rating": null,
    "reviews": null,
    "imageUrl": "https://m.media-amazon.com/images/I/41Pe7ZQL2bL._SL500_.jpg",
    "amazonUrl": "https://www.amazon.com/dp/B0DV5SGTZY?tag=rvgearlab-amz-20",
    "description": "The JY Performance dolly is rated for 600 lbs and comes with a 1-7/8 inch hitch ball, the size used on many small utility and watercraft trailers. It rolls on 12 inch solid tires that never need inflation. Black powder-coated steel gives it long-term resistance to rust and wear.\n\nEvery other pick here ships with a 2 inch ball or none named, so the JY Performance is the direct match for 1-7/8 inch couplers. Its solid tires cannot go flat, unlike the pneumatic tires on the MaxxHaul 600lb and AVGVLIJ 600lb Dolly. A long handle adds leverage and control when pushing or pulling.\n\nThis is the pick for small utility trailers, jet ski trailers and light cargo trailers with 1-7/8 inch couplers. It suits garages and driveways where flat-free tires make sense. Owners who move a trailer only occasionally will like never having to check tire pressure.",
    "specs": [
      "600 lb capacity",
      "1-7/8 inch hitch ball",
      "12 inch solid tires"
    ],
    "pros": [
      "Includes a 1-7/8 inch ball for small trailer couplers",
      "Solid 12 inch tires never need air",
      "Long handle gives leverage when pushing or pulling",
      "Powder-coated steel resists rust and wear"
    ],
    "cons": [
      "Solid tires ride harder over gravel and lawn",
      "1-7/8 inch ball will not fit 2 inch couplers"
    ],
    "bestFor": "Small trailers with 1-7/8 inch couplers"
  }
];

export const howWeEvaluated = [
  {
    "title": "Tongue weight rating",
    "description": "We compared stated tongue capacities from 600 lbs to 3,500 lbs and matched them to typical trailer types. A dolly rated below your tongue weight was treated as unsafe for that trailer."
  },
  {
    "title": "Hitch ball size",
    "description": "We evaluated which ball each dolly includes, 1-7/8 inch or 2 inch, and whether any listing leaves it out. The ball must match the coupler, so this shaped one badge."
  },
  {
    "title": "Tires and terrain",
    "description": "We compared pneumatic tires from 12 to 15.2 inches against solid tires and polyurethane casters. Large air tires suit soft ground, while solid wheels suit smooth floors."
  },
  {
    "title": "Frame and finish",
    "description": "We looked at carbon, alloy and galvanized steel frames and their coatings. Dollies stored outdoors or near water need a finish that resists rust."
  },
  {
    "title": "Control features",
    "description": "We considered wheelbase width, handle design and wheel brakes. These decide whether one person can steer and stop a loaded trailer safely."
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
    "subheading": "By trailer and tongue weight",
    "table": {
      "headers": [
        "Your situation",
        "Recommended pick",
        "Why"
      ],
      "rows": [
        [
          "Small travel trailer, tongue up to about 1,000 lbs",
          "VEVOR 1200lb Dolly",
          "It is rated for 1,200 lbs of tongue weight on 15.2 inch pneumatic tires."
        ],
        [
          "Heavier camper on a concrete floor",
          "BESTOCEAN 3500lb",
          "It is rated for 3,500 lbs of tongue weight with braked swivel wheels."
        ],
        [
          "Pop-up or small boat trailer",
          "AVGVLIJ 600lb Dolly",
          "It carries 600 lbs on 13 inch air tires with an adjustable T-handle."
        ],
        [
          "Boat or jet ski trailer near water",
          "MaxxHaul 600lb",
          "Its alloy steel frame has an all-weather powder coat against rust and moisture."
        ],
        [
          "Utility trailer with a 1-7/8 inch coupler",
          "JY Performance Dolly",
          "It includes a 1-7/8 inch ball and runs on 12 inch solid tires."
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
          "AVGVLIJ 600lb Dolly or JY Performance Dolly"
        ],
        [
          "Mid of this shortlist",
          "MaxxHaul 600lb or VEVOR 1200lb Dolly"
        ],
        [
          "Top of this shortlist",
          "BESTOCEAN 3500lb"
        ]
      ]
    }
  },
  {
    "subheading": "Large pneumatic tires vs solid wheels",
    "cards": [
      {
        "label": "Large pneumatic tires",
        "text": "Air tires flex over stones and roll on soft ground with less effort. The VEVOR 1200lb Dolly, AVGVLIJ 600lb Dolly and MaxxHaul 600lb use them."
      },
      {
        "label": "Solid wheels",
        "text": "Solid tires and polyurethane casters never go flat and stay predictable on smooth floors. The BESTOCEAN 3500lb and JY Performance Dolly use solid wheels."
      }
    ],
    "note": "For yards with gravel or grass, the VEVOR 1200lb Dolly is the better choice."
  },
  {
    "subheading": "By the feature that matters most",
    "table": {
      "headers": [
        "Best match",
        "Recommended pick"
      ],
      "rows": [
        [
          "Highest tongue capacity",
          "BESTOCEAN 3500lb"
        ],
        [
          "Largest tires for soft ground",
          "VEVOR 1200lb Dolly"
        ],
        [
          "Adjustable handle height",
          "AVGVLIJ 600lb Dolly"
        ],
        [
          "No tire pressure to maintain",
          "JY Performance Dolly"
        ]
      ]
    }
  },
  {
    "subheading": "For a Small Travel Trailer Specifically",
    "cards": [
      {
        "label": "Look for",
        "text": "A tongue rating comfortably above your measured tongue weight, a 2 inch ball and large tires for driveway and lawn."
      },
      {
        "label": "In this comparison",
        "text": "The VEVOR 1200lb Dolly covers tongues up to 1,200 lbs with a 2 inch ball and 15.2 inch pneumatic tires, a good fit for many small campers."
      }
    ]
  },
  {
    "subheading": "When to Spend More",
    "cards": [
      {
        "label": "Spend more if",
        "text": "The BESTOCEAN 3500lb is worth the step up when your tongue weight is beyond what 600 to 1,200 lb dollies can safely carry, and its braked swivel wheels add control in a garage."
      },
      {
        "label": "Save if",
        "text": "The JY Performance Dolly and MaxxHaul 600lb handle light boat and utility trailers well, so there is no need to pay for capacity a small trailer will never use."
      }
    ]
  }
];

export const buyingCriteria = [
  {
    "criterion": "Tongue weight capacity",
    "explanation": "Tongue weight is the downward force the trailer coupler puts on the ball, and the dolly must be rated above it. It typically runs about 10 to 15 percent of loaded trailer weight, so a 6,000 lb camper can put 600 to 900 lbs on the tongue. Manual dollies are commonly rated from about 600 to over 1,000 lbs, and heavier-duty models go higher. Weigh or estimate your tongue weight and choose a dolly with a clear margin above it."
  },
  {
    "criterion": "Hitch ball size match",
    "explanation": "The ball on the dolly has to match the coupler on the trailer, and common sizes are 1-7/8, 2 and 2-5/16 inches. A ball that is too small can pop out of the coupler under load, which is how trailers roll away. The size is usually stamped on top of the coupler. Check that stamp and match it to the ball the dolly includes, or plan to swap the ball."
  },
  {
    "criterion": "Pneumatic or solid tires",
    "explanation": "Air-filled pneumatic tires roll over gravel, grass and sand far more easily, because they absorb bumps and spread the load. Solid tires never go flat and suit smooth concrete garages. Large diameters, such as 13 to 15 inches, also roll over cracks and edges better than small casters. Match the tire type and size to the ground you will push across."
  },
  {
    "criterion": "Frame material and coating",
    "explanation": "A dolly often lives outside or in a damp garage, so rust is a real threat to the frame and hardware. Powder coat, hammer-tone finishes and galvanized steel each slow corrosion, and galvanized steel adds the most protection near salt or lake water. A bent or rusted frame can fail under a heavy tongue. Check the steel type and finish in the listing description."
  },
  {
    "criterion": "Stability and braking",
    "explanation": "A loaded tongue makes a dolly top-heavy, and a narrow wheelbase can tip sideways on a slope or uneven ground. Wider wheelbases and triangular frames resist that, while wheel brakes hold the trailer still once it is parked. Without brakes, chock the trailer wheels before letting go of the handle. Look for wheelbase, frame shape and brake details on the listing."
  },
  {
    "criterion": "Handle length and adjustability",
    "explanation": "A long handle gives leverage to start a heavy trailer rolling and to steer it precisely. Adjustable handles let users of different heights keep a comfortable, strong posture. A short or fixed handle forces you to bend, which makes control harder with a heavy tongue. Check the handle design and whether it adjusts."
  }
];

export const faq = [
  {
    "q": "How do I know if a dolly can handle my trailer?",
    "a": "Compare your trailer's tongue weight to the dolly's rating, not the trailer's total weight. Tongue weight is usually 10 to 15 percent of the loaded trailer, so a 4,000 lb trailer often puts 400 to 600 lbs on the coupler. A 600 lb dolly like the AVGVLIJ 600lb Dolly is tight for that, while the VEVOR 1200lb Dolly leaves a margin. Weigh the tongue if you are close to a limit."
  },
  {
    "q": "Can I move a travel trailer with a manual dolly?",
    "a": "Yes, on flat, firm ground with a tongue weight inside the dolly's rating. Lighter travel trailers pair well with the VEVOR 1200lb Dolly, and heavier ones on concrete can use the BESTOCEAN 3500lb. Avoid slopes, because a loaded trailer can roll faster than you can stop it. Chock the wheels before you unhook."
  },
  {
    "q": "What is the most common mistake when using a trailer dolly?",
    "a": "Using the wrong ball size is the most dangerous one, since a small ball in a large coupler can pop free under load. Another is pushing across a slope, which lets the trailer run away. The JY Performance Dolly ships with a 1-7/8 inch ball and the VEVOR 1200lb Dolly with a 2 inch ball, so match the coupler stamp first. Always lock the coupler latch before moving."
  },
  {
    "q": "Are pneumatic tires worth it over solid tires?",
    "a": "They are if you cross gravel, grass or sand, because air tires roll over rough ground with far less effort. The VEVOR 1200lb Dolly and MaxxHaul 600lb both use pneumatic tires. Solid tires, as on the JY Performance Dolly, never go flat and suit smooth garage floors. Choose by the surface you will push across most."
  },
  {
    "q": "How do I hook a trailer to a dolly safely?",
    "a": "Chock the trailer wheels, then lower the coupler onto the dolly ball with the trailer jack and close the latch fully. Raise the jack foot clear of the ground before you move. On the BESTOCEAN 3500lb, set the adjustable height first so the tongue sits level. Remove chocks only when you have both hands on the handle."
  },
  {
    "q": "How do I maintain a trailer dolly?",
    "a": "Check tire pressure on pneumatic models such as the AVGVLIJ 600lb Dolly before each use. Tighten bolts and inspect welds for cracks after heavy moves, and grease the hitch ball lightly. Touch up chips in the powder coat to stop rust from spreading. Store the dolly out of standing water when possible."
  }
];

export const relatedGuides: { href: string; title: string }[] = [
  {
    "title": "Best ST Trailer Tires",
    "href": "/towing-leveling/best-st-trailer-tires"
  },
  {
    "title": "Best Aftermarket Trailer Brake Controller",
    "href": "/towing-leveling/best-aftermarket-trailer-brake-controller"
  },
  {
    "title": "Best Bluetooth Trailer Brake Controller",
    "href": "/towing-leveling/best-bluetooth-trailer-brake-controller"
  }
];
