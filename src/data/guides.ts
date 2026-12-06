// Long-form guides for the /guides/ section (added December 2026).

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
  table?: { head: string[]; rows: string[][] };
}

export interface Guide {
  slug: string;
  title: string;
  emoji: string;
  description: string;
  keywords: string;
  intro: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  relatedPets: string[];
}

export const guides: Guide[] = [
  {
    slug: 'best-exotic-pets-for-beginners',
    title: 'Best Exotic Pets for Beginners (2026)',
    emoji: '🌱',
    description: 'The 10 best exotic pets for first-time owners, ranked by care difficulty, cost, lifespan and legality across the US.',
    keywords: 'best exotic pets for beginners, easy exotic pets, first exotic pet, beginner reptiles, easy pet lizard',
    intro: 'A good first exotic pet is forgiving of small mistakes, legal almost everywhere, eats a simple diet and has a vet community that knows how to treat it. These species tick all four boxes.',
    sections: [
      {
        heading: 'Our top picks',
        table: {
          head: ['Pet', 'Lifespan', 'Setup cost', 'Why it suits beginners'],
          rows: [
            ['Leopard gecko', '15-20 yrs', '$150-$450', 'Calm, small, simple insect diet'],
            ['Crested gecko', '15-20 yrs', '$100-$350', 'Room temperature, powdered diet'],
            ['Corn snake', '15-20 yrs', '$150-$500', 'Reliable eater, gentle, hardy'],
            ['Ball python', '20-30 yrs', '$200-$650', 'Docile, rarely bites'],
            ['Bearded dragon', '10-15 yrs', '$300-$700', 'Interactive and tolerant of handling'],
            ['Western hognose', '15-20 yrs', '$150-$400', 'Small and easy to house'],
            ['Pacman frog', '10-15 yrs', '$80-$200', 'Tiny setup, minimal maintenance'],
            ['Cockatiel', '15-25 yrs', '$200-$400', 'Affectionate, quieter than most parrots'],
            ['Chinchilla', '10-20 yrs', '$200-$450', 'Odorless, legal in all states'],
            ['Tarantula (New World)', '15-30 yrs (female)', '$30-$120', 'Very low cost and maintenance'],
          ],
        },
      },
      {
        heading: 'What makes an exotic pet beginner-friendly',
        list: [
          'Wide legal status - no permits in most states',
          'Captive-bred animals are easy to find',
          'Stable diet available year-round (insects, pellets or prepared diets)',
          'Tolerates small temperature or humidity swings',
          'Manageable adult size',
          'Exotic vets in most metro areas treat the species routinely',
        ],
      },
      {
        heading: 'Pets that are NOT good first exotics',
        paragraphs: [
          'Fennec foxes, sugar gliders, skunks, capybaras, iguanas and large parrots appear on many "cute pet" lists, but they need specialized diets, expensive housing, permits in many states and hours of daily attention. Gain experience with an easier species first.',
        ],
      },
      {
        heading: 'Before you buy',
        list: [
          'Confirm legality in your state and city',
          'Set up and test the full enclosure for a week before the animal arrives',
          'Find an exotic vet in advance',
          'Budget for the full lifespan, not just the purchase',
        ],
      },
    ],
    faq: [
      { q: 'What is the easiest exotic pet to take care of?', a: 'Leopard geckos and crested geckos are usually considered the easiest: small enclosures, simple diets and calm temperaments.' },
      { q: 'What is the best exotic pet for a child?', a: 'Leopard geckos, corn snakes and bearded dragons are good family pets with adult supervision. Avoid fragile or nocturnal animals for young children.' },
    ],
    relatedPets: ['gecko', 'crested-gecko', 'corn-snake', 'ball-python', 'bearded-dragon'],
  },

  {
    slug: 'exotic-pets-legal-in-all-50-states',
    title: 'Exotic Pets That Are Legal in All 50 States',
    emoji: '🗺️',
    description: 'Which exotic pets can you own anywhere in the US without a permit? A state-by-state legality overview with the most common exceptions.',
    keywords: 'exotic pets legal in all states, legal exotic pets, which exotic pets are legal, exotic pet laws by state',
    intro: 'Exotic pet law in the US is set mainly by states, with extra rules from counties and cities. A handful of species are legal essentially everywhere, while others are banned in some of the largest states.',
    sections: [
      {
        heading: 'Legal virtually everywhere',
        list: [
          'Leopard gecko and crested gecko',
          'Bearded dragon',
          'Chinchilla',
          'Cockatiel and budgie',
          'Russian tortoise (CITES rules apply to imports)',
          'Hermit crab',
          'Most tarantulas (Hawaii restricts import)',
        ],
      },
      {
        heading: 'Legal in most states with notable bans',
        table: {
          head: ['Pet', 'Commonly banned in'],
          rows: [
            ['Ferret', 'California, Hawaii, Washington D.C., New York City'],
            ['Hedgehog', 'California, Hawaii, Georgia, Pennsylvania, New York City, D.C.'],
            ['Sugar glider', 'California, Alaska, Hawaii; permits in some states'],
            ['Axolotl', 'California, Maine, New Jersey, Virginia, D.C.'],
            ['Degu', 'California and some others'],
            ['Quaker parakeet', 'California, Georgia and several other states'],
            ['Green iguana', 'Florida (prohibited since 2021), Hawaii'],
          ],
        },
      },
      {
        heading: 'Heavily restricted',
        paragraphs: [
          'Fennec foxes, skunks, capybaras, primates and large constrictors are banned or require permits in most states. Rules change often, so always check the current statute and your local ordinance.',
        ],
      },
      {
        heading: 'How to verify the law where you live',
        list: [
          'Check your state fish and wildlife or agriculture department website',
          'Search your county and city code for "exotic animal" or "wild animal"',
          'Ask your landlord or HOA for written permission',
          'Keep purchase records and any permits with the animal',
        ],
      },
    ],
    faq: [
      { q: 'Are bearded dragons legal in every state?', a: 'Yes. Bearded dragons do not require a permit in any US state, though leases and local rules may restrict reptiles.' },
      { q: 'Why are ferrets illegal in California?', a: 'California classifies ferrets as wild animals and is concerned about feral populations harming native wildlife.' },
    ],
    relatedPets: ['bearded-dragon', 'ferret', 'hedgehog', 'axolotl', 'sugar-glider'],
  },

  {
    slug: 'exotic-pet-cost-guide',
    title: 'How Much Does an Exotic Pet Cost? First-Year and Yearly Costs',
    emoji: '💵',
    description: 'Purchase price, setup cost and yearly cost of 20 popular exotic pets, plus hidden expenses like vet visits and UVB bulbs.',
    keywords: 'exotic pet cost, how much does a bearded dragon cost, axolotl cost, sugar glider cost, ball python price, exotic pet budget',
    intro: 'The animal itself is usually the smallest part of the cost. Enclosures, heating, lighting, food and specialist vet care add up quickly. These are typical 2026 US ranges.',
    sections: [
      {
        heading: 'Cost by species',
        table: {
          head: ['Pet', 'Animal', 'Setup', 'Yearly'],
          rows: [
            ['Leopard gecko', '$50-$300', '$150-$450', '$200-$400'],
            ['Crested gecko', '$75-$300', '$100-$350', '$150-$300'],
            ['Bearded dragon', '$60-$400', '$300-$700', '$400-$800'],
            ['Ball python', '$75-$500+', '$200-$650', '$200-$400'],
            ['Corn snake', '$50-$200', '$150-$500', '$150-$300'],
            ['Axolotl', '$40-$150', '$300-$600', '$200-$400'],
            ['Hedgehog', '$150-$350', '$120-$350', '$300-$600'],
            ['Chinchilla', '$150-$400', '$200-$450', '$300-$600'],
            ['Ferret', '$100-$400', '$250-$500', '$600-$1,200'],
            ['Sugar glider (pair)', '$300-$1,000', '$300-$500', '$500-$900'],
            ['Cockatiel', '$100-$300', '$200-$400', '$300-$600'],
            ['African grey', '$1,500-$3,500', '$800-$2,000', '$800-$1,500'],
            ['Russian tortoise', '$100-$250', '$150-$450', '$150-$300'],
            ['Fennec fox', '$2,000-$4,000', '$1,000+', '$1,000-$2,000'],
          ],
        },
      },
      {
        heading: 'Hidden costs owners forget',
        list: [
          'Exotic vet exams: $70-$150 per visit, emergencies $300-$2,000+',
          'UVB bulb replacement every 6-12 months: $30-$70',
          'Electricity for heating: $5-$25 per month',
          'Live insects: $20-$60 per month for insectivores',
          'Permits and inspections for restricted species',
          'Pet sitter who knows exotics when you travel',
        ],
      },
      {
        heading: 'How to save money responsibly',
        list: [
          'Buy the adult-size enclosure once instead of upgrading three times',
          'Adopt from reptile, bird and small-animal rescues',
          'Breed feeder insects at home',
          'Never cut corners on thermostats or UVB',
        ],
      },
    ],
    faq: [
      { q: 'What is the cheapest exotic pet?', a: 'Tarantulas, pacman frogs and hermit crabs have the lowest setup and yearly costs.' },
      { q: 'Are exotic pets covered by pet insurance?', a: 'Some insurers offer exotic pet plans that cover birds, reptiles and small mammals. Coverage varies widely - read exclusions carefully.' },
    ],
    relatedPets: ['bearded-dragon', 'axolotl', 'sugar-glider', 'ball-python', 'fennec-fox'],
  },

  {
    slug: 'low-maintenance-exotic-pets',
    title: 'Low-Maintenance Exotic Pets for Busy People',
    emoji: '⏱️',
    description: 'Exotic pets that need the least daily time: weekly feedings, simple cleaning and no daily handling required.',
    keywords: 'low maintenance exotic pets, easy pets for busy people, pets that dont need much attention, low maintenance reptiles',
    intro: 'No pet is truly zero-maintenance, but some species need only a few minutes a day and are content without daily interaction.',
    sections: [
      {
        heading: 'Lowest daily time commitment',
        table: {
          head: ['Pet', 'Feeding', 'Daily time'],
          rows: [
            ['Tarantula', 'Every 1-2 weeks', '1-2 minutes'],
            ['Ball python', 'Every 2-3 weeks (adults)', '2-5 minutes'],
            ['Corn snake', 'Every 10-14 days', '2-5 minutes'],
            ['Pacman frog', 'Every 7-10 days', '2-5 minutes'],
            ['Crested gecko', 'Every 2-3 days', '5 minutes'],
            ['Leopard gecko', 'Every 2-3 days', '5-10 minutes'],
          ],
        },
      },
      {
        heading: 'Pets that are NOT low-maintenance',
        paragraphs: ['Ferrets, sugar gliders, parrots, degus and skunks need hours of interaction daily. Bearded dragons need daily fresh salads and frequent insects. Aquatic turtles need heavy water maintenance.'],
      },
      {
        heading: 'Automation that helps',
        list: ['Thermostats with alarms', 'Light timers', 'Automatic misting systems', 'Bioactive enclosures with cleanup crews'],
      },
    ],
    faq: [{ q: 'Can I leave my snake alone for a week?', a: 'Healthy adult snakes can usually be left for a week with fresh water and stable temperatures, but have someone check the enclosure.' }],
    relatedPets: ['tarantula', 'ball-python', 'corn-snake', 'pacman-frog', 'crested-gecko'],
  },

  {
    slug: 'exotic-pets-for-apartments',
    title: 'Best Exotic Pets for Apartments',
    emoji: '🏢',
    description: 'Quiet, small and odor-free exotic pets that suit apartment living, plus what to ask your landlord.',
    keywords: 'exotic pets for apartments, quiet exotic pets, small exotic pets, apartment reptiles, pets allowed in apartments',
    intro: 'Apartment pets need to be quiet, compact and low-odor - and allowed by your lease. Many reptiles and invertebrates fit perfectly.',
    sections: [
      {
        heading: 'Top apartment-friendly exotics',
        list: [
          'Leopard and crested geckos - silent and compact',
          'Corn snakes and hognose snakes - quiet, small enclosures',
          'Tarantulas - tiny footprint',
          'Hedgehogs - quiet, though they run on wheels at night',
          'Pacman frogs and axolotls - small aquatic or semi-aquatic setups',
        ],
      },
      {
        heading: 'Poor apartment choices',
        list: ['Parrots and cockatoos (very loud)', 'Fennec foxes (night screaming)', 'Ferrets (musky odor, high energy)', 'Iguanas and tortoises (space)'],
      },
      {
        heading: 'Landlord checklist',
        list: ['Get written permission naming the species', 'Show the secure, locking enclosure', 'Offer proof of renter\'s insurance', 'Mention that reptiles do not scratch or bark'],
      },
    ],
    faq: [{ q: 'Do reptiles count as pets in a no-pet lease?', a: 'Usually yes. Many leases ban all animals, so ask before buying.' }],
    relatedPets: ['gecko', 'crested-gecko', 'hognose-snake', 'hedgehog', 'axolotl'],
  },

  {
    slug: 'how-to-find-an-exotic-vet',
    title: 'How to Find a Qualified Exotic Animal Vet',
    emoji: '🩺',
    description: 'How to find and vet an exotic animal veterinarian: certifications, questions to ask, costs and what to do in an emergency.',
    keywords: 'exotic vet near me, how to find exotic vet, reptile vet, avian vet, exotic animal veterinarian',
    intro: 'Most general-practice vets see few reptiles, birds or exotic mammals. Finding the right vet before your pet gets sick can save its life.',
    sections: [
      {
        heading: 'Where to look',
        list: [
          'Association of Reptile and Amphibian Veterinarians (ARAV) member directory',
          'Association of Avian Veterinarians (AAV) "find a vet" tool',
          'Association of Exotic Mammal Veterinarians (AEMV)',
          'Local reptile, bird or ferret clubs and rescues',
          'University veterinary teaching hospitals',
        ],
      },
      {
        heading: 'Credentials to look for',
        list: [
          'ABVP board certification in Avian Practice, Reptile & Amphibian Practice or Exotic Companion Mammal Practice',
          'Membership in ARAV, AAV or AEMV',
          'In-house X-ray and lab capability',
        ],
      },
      {
        heading: 'Questions to ask on the phone',
        list: ['How many of my species do you see per month?', 'Do you offer after-hours emergency care or referrals?', 'What does a wellness exam cost?', 'Can you perform fecal tests and bloodwork in house?'],
      },
      {
        heading: 'Typical costs',
        paragraphs: ['Wellness exams usually cost $70-$150. Fecal tests add $25-$50, bloodwork $100-$250 and radiographs $150-$300. Emergency visits often start at $150-$250 before treatment.'],
      },
    ],
    faq: [{ q: 'Can a regular vet treat my reptile?', a: 'Some can, but reptile anesthesia, diet and husbandry differ greatly from dogs and cats. Choose a vet with documented reptile experience.' }],
    relatedPets: ['ferret', 'parrot', 'bearded-dragon', 'sugar-glider', 'chinchilla'],
  },

  {
    slug: 'how-to-choose-a-reputable-breeder',
    title: 'How to Choose a Reputable Exotic Pet Breeder',
    emoji: '🔍',
    description: 'Signs of a good exotic pet breeder, red flags to avoid, and questions to ask before buying a reptile, bird or small mammal.',
    keywords: 'reputable exotic pet breeder, reptile breeder, how to buy exotic pet, exotic pet scam, captive bred reptiles',
    intro: 'Where you buy an exotic pet affects its health, temperament and legality. Captive-bred animals from responsible breeders are healthier and better for wild populations.',
    sections: [
      {
        heading: 'Signs of a good breeder',
        list: ['Shares hatch dates, weights and feeding records', 'Animals are captive-bred, not wild-caught', 'Clean, species-appropriate enclosures', 'Offers a live-arrival or health guarantee', 'Asks about your setup and experience', 'Holds required USDA or state licenses'],
      },
      {
        heading: 'Red flags',
        list: ['Prices far below market', 'Payment only by gift card or wire transfer', 'No photos or video of the actual animal', 'Will ship restricted species to any state', 'Sick, thin or lethargic animals'],
      },
      {
        heading: 'Questions to ask',
        list: ['Is the animal eating consistently? On what food?', 'Has it been checked for parasites?', 'Can I see the parents?', 'What paperwork or permits come with it?'],
      },
    ],
    faq: [{ q: 'Are reptile expos a good place to buy?', a: 'Expos let you meet many breeders at once. Choose vendors with reviews and ask the same questions you would online.' }],
    relatedPets: ['ball-python', 'sugar-glider', 'parrot', 'crested-gecko', 'axolotl'],
  },

  {
    slug: 'uvb-lighting-guide-for-reptiles',
    title: 'UVB Lighting for Reptiles: Complete Guide',
    emoji: '💡',
    description: 'Which reptiles need UVB, how to choose T5 vs T8 bulbs, distances, replacement schedules and common mistakes.',
    keywords: 'uvb lighting reptiles, t5 uvb, uvb for bearded dragon, uvb for leopard gecko, reptile lighting guide',
    intro: 'UVB light lets reptiles make vitamin D3 in their skin so they can absorb calcium. Without it, many species develop metabolic bone disease.',
    sections: [
      {
        heading: 'Which reptiles need UVB',
        table: {
          head: ['Species', 'UVB level'],
          rows: [
            ['Bearded dragon, iguana, tortoises, blue-tongued skink', 'High (T5 10-12%)'],
            ['Chameleons, aquatic turtles', 'Medium (T5 5-6% / T5 10-12% at distance)'],
            ['Leopard gecko, crested gecko, snakes', 'Low (5-6% or shade-dweller), beneficial'],
          ],
        },
      },
      {
        heading: 'Choosing a bulb',
        list: ['T5 HO linear tubes are the modern standard', 'Avoid coil compact UVB bulbs', 'Mount inside or over thin mesh - mesh blocks 30-50% of UVB', 'Glass and plastic block UVB completely'],
      },
      {
        heading: 'Replacement',
        paragraphs: ['UVB output fades long before visible light does. Replace T5 tubes every 12 months and T8 tubes every 6 months, or measure with a Solarmeter 6.5.'],
      },
    ],
    faq: [{ q: 'Can a window provide UVB?', a: 'No. Window glass blocks nearly all UVB.' }],
    relatedPets: ['bearded-dragon', 'iguana', 'russian-tortoise', 'blue-tongued-skink', 'veiled-chameleon'],
  },

  {
    slug: 'reptile-quarantine-guide',
    title: 'How to Quarantine a New Reptile',
    emoji: '🧪',
    description: 'Why and how to quarantine new reptiles and amphibians: setup, duration, fecal testing and hygiene.',
    keywords: 'reptile quarantine, quarantine new snake, reptile mites, new reptile setup, reptile parasites',
    intro: 'Quarantine protects your existing animals from mites, parasites and viruses that new arrivals can carry without symptoms.',
    sections: [
      {
        heading: 'Quarantine basics',
        list: ['Separate room if possible', 'Minimum 60-90 days', 'Simple setup: paper towel substrate, plastic hides', 'Handle quarantine animals last', 'Use separate tools and wash hands'],
      },
      {
        heading: 'Health checks during quarantine',
        list: ['Fecal test at the start and end', 'Watch for mites in water bowls', 'Track weight and feeding', 'Look for respiratory signs'],
      },
    ],
    faq: [{ q: 'Do captive-bred reptiles need quarantine?', a: 'Yes. Captive-bred animals can still carry mites, parasites and viruses.' }],
    relatedPets: ['ball-python', 'corn-snake', 'bearded-dragon', 'gecko', 'blue-tongued-skink'],
  },

  {
    slug: 'moving-with-exotic-pets',
    title: 'Moving or Traveling With Exotic Pets Across State Lines',
    emoji: '🚚',
    description: 'How to move reptiles, birds and small mammals safely and legally: permits, health certificates, temperature control and airline rules.',
    keywords: 'moving with exotic pets, travel with reptile, transport exotic pet across state lines, health certificate exotic pet',
    intro: 'A pet that is legal in your current state may be banned in your new one. Plan the legal side first, then the logistics.',
    sections: [
      {
        heading: 'Legal checklist',
        list: ['Confirm the species is legal in the destination state, county and city', 'Ask about import permits and health certificates (CVI)', 'Carry purchase records and existing permits'],
      },
      {
        heading: 'Transport tips',
        list: ['Use insulated containers and monitor temperature', 'Reptiles: secure deli cups or snake bags inside a cooler', 'Birds: covered carrier, never in a hot car', 'Small mammals: carrier with hide and water source'],
      },
      {
        heading: 'Flying',
        paragraphs: ['Most US airlines do not accept reptiles in the cabin, and some do not accept them at all. Specialized animal shippers are often the safest option.'],
      },
    ],
    faq: [{ q: 'Do I need a health certificate to move my bird?', a: 'Many states require a certificate of veterinary inspection for birds. Check the destination state veterinarian\'s rules.' }],
    relatedPets: ['parrot', 'ferret', 'hedgehog', 'ball-python', 'sugar-glider'],
  },

  {
    slug: 'best-exotic-pets-for-kids',
    title: 'Best Exotic Pets for Kids and Families',
    emoji: '👨‍👩‍👧',
    description: 'Safe, gentle exotic pets for families with children, ages to consider, and hygiene rules for reptiles and amphibians.',
    keywords: 'exotic pets for kids, best reptile for kids, family exotic pets, safe pets for children',
    intro: 'The best exotic pets for kids are sturdy, gentle and active during the day - and always have an adult as the primary caretaker.',
    sections: [
      {
        heading: 'Good choices',
        list: ['Bearded dragon - daytime activity and calm handling', 'Leopard gecko - small and tolerant', 'Corn snake - gentle and easy to handle', 'Cockatiel - affectionate, whistles tunes', 'Russian tortoise - long-lived family pet'],
      },
      {
        heading: 'Hygiene rules',
        list: ['Wash hands after every handling session', 'Keep reptiles out of kitchens', 'Children under 5 should not handle reptiles or amphibians (CDC guidance)', 'Supervise all handling'],
      },
    ],
    faq: [{ q: 'At what age can a child care for a reptile?', a: 'Children around 10-12 can help with feeding and cleaning, but an adult should remain responsible for husbandry and vet care.' }],
    relatedPets: ['bearded-dragon', 'gecko', 'corn-snake', 'cockatiel', 'russian-tortoise'],
  },
];
