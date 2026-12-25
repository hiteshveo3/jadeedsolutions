// Illustrative customer requests. Each file stem
// corresponds to a PNG in public/illustrations/industries-png/<business key>/.
type Job = [file: string, label: string, question: string];
type Business = { key: string; name: string; jobs: [Job, Job, Job] };

export const businesses: Business[] = [
  {
    key: "accountants", name: "Accountants",
    jobs: [
      ["a-accounts", "Annual accounts", "Can you prepare year-end accounts for my limited company?"],
      ["b-bookkeeping", "Bookkeeping", "Could you take over our monthly bookkeeping?"],
      ["c-planning", "Savings planning", "Can we discuss setting money aside for our tax bill?"],
    ],
  },
  {
    key: "barbers", name: "Barbers",
    jobs: [
      ["a-pole", "Barbershop", "Do you take walk-ins on Saturday mornings?"],
      ["b-shave", "Traditional wet shaves", "Could I book a hot towel shave before my wedding?"],
      ["c-cut", "Clipper cuts", "Is there space for a skin fade after five today?"],
    ],
  },
  {
    key: "bathrooms", name: "Bathroom fitting",
    jobs: [
      ["a-bath", "Freestanding baths", "Would a freestanding bath fit under our window?"],
      ["b-vanity", "Vanity units", "Can you fit a basin with drawers underneath?"],
      ["c-wet-room", "Walk-in showers", "Could you replace our bath with a walk-in shower?"],
    ],
  },
  {
    key: "building", name: "Builders & renovations",
    jobs: [
      ["a-extension", "Home extensions", "Could you extend our kitchen into the side return?"],
      ["b-framing", "Timber framing", "Can you put up a timber frame for a garden office?"],
      ["c-conservatory", "Conservatories", "Could you build a conservatory with doors onto the patio?"],
    ],
  },
  {
    key: "garages", name: "Car garages",
    jobs: [
      ["a-servicing", "Car servicing", "Can I book a full service before our summer trip?"],
      ["b-tyres", "Tyre fitting", "Could you fit two new front tyres on Saturday?"],
      ["c-engine", "Engine repairs", "Can you find out why the engine warning light is on?"],
    ],
  },
  {
    key: "cleaning", name: "Cleaning",
    jobs: [
      ["a-vacuum", "Home cleaning", "Could you clean our two-bedroom flat every other Friday?"],
      ["b-window", "Window cleaning", "Do you clean upstairs windows as well as the ground floor?"],
      ["c-carpet", "Carpet cleaning", "Can you get a coffee stain out of a wool carpet?"],
    ],
  },
  {
    key: "curtains", name: "Curtains & blinds",
    jobs: [
      ["a-drapes", "Made-to-measure curtains", "Can you measure our bay window for lined curtains?"],
      ["b-venetian", "Venetian blinds", "Could you fit wooden blinds inside the window recess?"],
      ["c-roman", "Roman blinds", "Do you make Roman blinds in blackout fabric?"],
    ],
  },
  {
    key: "dental", name: "Dental clinics",
    jobs: [
      ["a-checkup", "Dental check-ups", "Are you taking new patients for routine check-ups?"],
      ["b-chair", "Dental appointments", "Do you have any appointments after school this week?"],
      ["c-aligners", "Clear aligners", "Could I book a consultation about clear aligners?"],
    ],
  },
  {
    key: "electrical", name: "Electricians",
    jobs: [
      ["a-socket", "Socket fitting", "Could you add a double socket behind the TV?"],
      ["b-lighting", "Lighting installation", "Can you fit two pendant lights over our kitchen island?"],
      ["c-charger", "EV charging", "Could you install a charger by our driveway?"],
    ],
  },
  {
    key: "property", name: "Estate agents",
    jobs: [
      ["a-sales", "Property sales", "Could you value our house before we put it on the market?"],
      ["b-lettings", "Key handovers", "Can we collect the keys on the morning we move in?"],
      ["c-apartments", "Apartment listings", "Can I view the two-bedroom flat near the station?"],
    ],
  },
  {
    key: "fencing", name: "Fencing & gates",
    jobs: [
      ["a-gate", "Garden gates", "Could you make a side gate to fit an uneven opening?"],
      ["b-pickets", "Picket fencing", "Can you put a low picket fence around our front garden?"],
      ["c-privacy", "Privacy screens", "Could you fit a privacy screen beside our patio?"],
    ],
  },
  {
    key: "flooring", name: "Flooring & carpets",
    jobs: [
      ["a-parquet", "Parquet flooring", "Can you lay oak parquet in a herringbone pattern?"],
      ["b-carpet", "Carpet fitting", "Could you carpet the stairs and landing in one day?"],
      ["c-tiles", "Floor tiling", "Can you fit patterned tiles in our hallway?"],
    ],
  },
  {
    key: "joinery", name: "Furniture & joinery",
    jobs: [
      ["a-wardrobe", "Fitted wardrobes", "Could you build wardrobes under our sloping ceiling?"],
      ["b-kitchen", "Bespoke kitchens", "Can you make an oak island with seating for three?"],
      ["c-alcove", "Alcove cabinetry", "How much for storage on both sides of our fireplace?"],
    ],
  },
  {
    key: "salons", name: "Hair & beauty",
    jobs: [
      ["a-styling", "Blow-dry styling", "Could I book a blow-dry before a Saturday wedding?"],
      ["b-backwash", "Hair washing", "Can I add a wash to my haircut appointment?"],
      ["c-manicure", "Nail treatments", "Do you have space for two manicures after work?"],
    ],
  },
  {
    key: "handyman", name: "Handyman services",
    jobs: [
      ["a-shelving", "Shelf installation", "Can you put up two shelves on a plasterboard wall?"],
      ["b-mounting", "TV mounting", "Could you mount the TV and hide the cables?"],
      ["c-assembly", "Furniture assembly", "How much to assemble a wardrobe and two bedside tables?"],
    ],
  },
  {
    key: "climate", name: "Heating & cooling",
    jobs: [
      ["a-air-conditioning", "Air conditioning", "Could you fit a quiet air conditioner in our bedroom?"],
      ["b-heat-pump", "Heat pumps", "Can you check whether our house would suit a heat pump?"],
      ["c-boiler", "Boiler installation", "How much to replace our boiler before winter?"],
    ],
  },
  {
    key: "interiors", name: "Interior design",
    jobs: [
      ["a-materials", "Material selection", "Could you help us choose fabrics to go with our oak floor?"],
      ["b-lounge", "Living room design", "Where could we fit a second sofa in this narrow room?"],
      ["c-office", "Home office design", "Can we turn the space by the window into a study?"],
    ],
  },
  {
    key: "gardens", name: "Landscaping",
    jobs: [
      ["a-planting", "Garden planting", "What could we plant along a shady garden wall?"],
      ["b-patio", "Patios & paths", "Could you lay a path from the patio to our shed?"],
      ["c-lawn", "Lawn care", "Can you mow our front and back lawns every fortnight?"],
    ],
  },
  {
    key: "locks", name: "Locksmiths",
    jobs: [
      ["a-keys", "Key cutting", "Can you cut three spare keys while I wait?"],
      ["b-deadlock", "Door locks", "Could you change the locks before we move in?"],
      ["c-padlock", "Padlocks", "Do you sell weatherproof padlocks for a garden gate?"],
    ],
  },
  {
    key: "removals", name: "Moving & removals",
    jobs: [
      ["a-trolley", "Moving day", "Can you move us from a third-floor flat with no lift?"],
      ["b-packing", "Packing service", "Could you pack our kitchen the day before we move?"],
      ["c-protected-chair", "Furniture protection", "How would you protect a velvet chair during the move?"],
    ],
  },
  {
    key: "decorating", name: "Painting & decorating",
    jobs: [
      ["a-roller", "Interior painting", "Can you paint our hallway and landing in one visit?"],
      ["b-woodwork", "Woodwork finishes", "Could you repaint the skirting boards and doors?"],
      ["c-wallpaper", "Wallpaper hanging", "Can you hang patterned wallpaper around a fireplace?"],
    ],
  },
  {
    key: "pest-control", name: "Pest control",
    jobs: [
      ["a-sprayer", "Pest treatments", "Could you check where the ants are getting into our kitchen?"],
      ["b-screen", "Insect screens", "Can you fit a removable fly screen to a sash window?"],
      ["c-insect-lamp", "Fly control", "Do you supply fly control units for café kitchens?"],
    ],
  },
  {
    key: "physio", name: "Physiotherapy",
    jobs: [
      ["a-couch", "Treatment sessions", "Can I book a first appointment for a shoulder problem?"],
      ["b-strength", "Strength exercises", "Do you offer supervised strength sessions for runners?"],
      ["c-mobility", "Muscle recovery", "Could we review my recovery plan before I return to sport?"],
    ],
  },
  {
    key: "plumbing", name: "Plumbing",
    jobs: [
      ["a-waste-trap", "Leak repair", "Can you fix the leak under my bathroom sink?"],
      ["b-shower", "Shower fitting", "Could you fit a new shower without changing the tiles?"],
      ["c-radiator", "Heating repairs", "Can you check why the upstairs radiators stay cold?"],
    ],
  },
  {
    key: "restaurants", name: "Restaurants",
    jobs: [
      ["a-table", "Table reservations", "Can I book a quiet table for two on Friday evening?"],
      ["b-pasta", "Signature dishes", "Is there a vegetarian version of your house pasta?"],
      ["c-takeaway", "Takeaway orders", "Can I order lunch now and collect it at one?"],
    ],
  },
  {
    key: "roofing", name: "Roofers",
    jobs: [
      ["a-tiles", "Re-tiling", "Can you replace the tiles that came loose in the storm?"],
      ["b-skylight", "Roof windows", "Could you fit an opening roof window in the loft?"],
      ["c-guttering", "Guttering", "Can you fix the gutter that overflows above our door?"],
    ],
  },
  {
    key: "storage", name: "Self-storage",
    jobs: [
      ["a-unit", "Storage units", "What size unit would hold the contents of a one-bed flat?"],
      ["b-container", "Container storage", "Can I drive right up to the container to unload my van?"],
      ["c-lockers", "Personal lockers", "Do you rent small lockers for a few weeks?"],
    ],
  },
  {
    key: "skip-hire", name: "Skip hire",
    jobs: [
      ["a-builders", "Builders’ skips", "Which size skip should we book for a kitchen refit?"],
      ["b-delivery", "Skip delivery", "Could you deliver a skip to our driveway on Monday?"],
      ["c-bag", "Skip bags", "Can you collect a filled skip bag from our front garden?"],
    ],
  },
  {
    key: "solicitors", name: "Solicitors",
    jobs: [
      ["a-advice", "Legal advice", "Could I book a first meeting about a tenancy dispute?"],
      ["b-agreements", "Legal agreements", "Can you review a lease before I sign it?"],
      ["c-conveyancing", "Conveyancing", "What would you charge to handle our first home purchase?"],
    ],
  },
  {
    key: "windows-doors", name: "Windows & doors",
    jobs: [
      ["a-entrance", "Front doors", "Can you fit a new front door in the existing frame?"],
      ["b-casement", "Casement windows", "Can you replace two upstairs windows that no longer close?"],
      ["c-bifold", "Bifold doors", "How much for bifold doors across a three-metre opening?"],
    ],
  },
];
