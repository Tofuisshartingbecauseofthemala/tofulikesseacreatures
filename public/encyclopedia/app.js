const creatures = [
  {
    id: 'micromelo-undatus',
    name: 'Micromelo undatus',
    type: 'slug',
    region: 'South Africa to Japan and Hawaii',
    habitat: 'Soft substrates and algal turf on rocky reefs',
    size: '3 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Not commonly found; distinct undulating brown lines.',
    summary: 'Shelled sea slug with undulating brown lines and spiral bands.'
  },
  {
    id: 'hydatina-physis',
    name: 'Hydatina physis',
    type: 'slug',
    region: 'South Africa, Red Sea, Arabian Sea, Maldives, Philippines to Hawaii, Australia and New Zealand',
    habitat: 'Shallow sandy areas, usually 0-5 m',
    size: '4 cm',
    diet: 'Polychaete worms (Cirratulidae)',
    conservation: 'Not evaluated',
    fact: 'Egg mass is attached to sand by a mucous thread.',
    summary: 'Shelled sea slug with a large body that cannot fully retract.'
  },
  {
    id: 'hydatina-amplustre',
    name: 'Hydatina amplustre',
    type: 'slug',
    region: 'South Africa to Hawaii and Australia',
    habitat: 'Shallow reefs with sand, rock, and turf algae',
    size: '4 cm',
    diet: 'Polychaete worms',
    conservation: 'Not evaluated',
    fact: 'A specialized predator of polychaete worms.',
    summary: 'Shallow-water shelled sea slug found on mixed reef habitats.'
  },
  {
    id: 'bullina-lineata',
    name: 'Bullina lineata',
    type: 'slug',
    region: 'Japan to Australia',
    habitat: 'Sublittoral zone',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Small black eyes visible on the head between headshield processes.',
    summary: 'Sublittoral species first described from New Zealand.'
  },
  {
    id: 'bulla-ampulla',
    name: 'Bulla ampulla',
    type: 'slug',
    region: 'South Africa, Mauritius to the Western Pacific',
    habitat: 'Rocky reefs and seagrass beds',
    size: '5 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Populations can boom and bust dramatically.',
    summary: 'Herbivorous shelled sea slug common on reefs and seagrass.'
  },
  {
    id: 'bulla-vernicosa',
    name: 'Bulla vernicosa',
    type: 'slug',
    region: 'South Africa to Hawaii',
    habitat: 'Unknown',
    size: '5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Widely distributed across the Indo-Pacific.',
    summary: 'Large shelled sea slug found from South Africa to Hawaii.'
  },
  {
    id: 'bulla-quoyii',
    name: 'Bulla quoyii',
    type: 'slug',
    region: 'South Africa to Hawaii',
    habitat: 'Rocky reefs and sand',
    size: '5 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Often found crawling on reefs and sandy patches.',
    summary: 'Shelled sea slug that grazes algae on temperate reefs.'
  },
  {
    id: 'atys-naucum',
    name: 'Atys naucum',
    type: 'slug',
    region: 'Indo-Pacific excluding the Red Sea',
    habitat: 'Sandy substrates',
    size: '3.5 cm',
    diet: 'Small crustaceans',
    conservation: 'Not evaluated',
    fact: 'Common species, rarely red-striped.',
    summary: 'Sand-burrowing sea slug with a flattened headshield.'
  },
  {
    id: 'haminoea-cymbalum',
    name: 'Haminoea cymbalum',
    type: 'slug',
    region: 'Indonesia to Hawaii',
    habitat: 'Shallow waters down to 20 m',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Uncommon, but when found it is often in large aggregations.',
    summary: 'Beautiful shelled sea slug found in shallow waters.'
  },
  {
    id: 'atys-debilis',
    name: 'Atys debilis',
    type: 'slug',
    region: 'Hawaii',
    habitat: 'Sandy substrates',
    size: '1 cm',
    diet: 'Small crustaceans',
    conservation: 'Not evaluated',
    fact: 'Uses a flattened headshield to burrow through sand.',
    summary: 'Tiny sand-burrowing atyd with a specialized headshield.'
  },
  {
    id: 'navanax-inermis',
    name: 'Navanax inermis',
    type: 'slug',
    region: 'California',
    habitat: 'Soft substrates and reefs',
    size: '22 cm',
    diet: 'Bulla and Haminoea species',
    conservation: 'Not evaluated',
    fact: 'Premating ritual involves rubbing alongside in a tight embrace.',
    summary: 'Large, voracious carnivore of other shelled sea slugs.'
  },
  {
    id: 'navanax-aenigmaticus',
    name: 'Navanax aenigmaticus',
    type: 'slug',
    region: 'Baja California to Panama and Galapagos',
    habitat: 'Reefs and soft bottoms',
    size: '7.5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Blue spots border the parapodia margins.',
    summary: 'Eastern Pacific species with internal shell and blue marginal spots.'
  },
  {
    id: 'navanax-polyalphus',
    name: 'Navanax polyalphus',
    type: 'slug',
    region: 'Central California to the Sea of Cortez',
    habitat: 'Reefs and soft substrates',
    size: '4.5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Profusion of white spots inspired the name polyalphus.',
    summary: 'Less common Navanax with dense white spotting.'
  },
  {
    id: 'chelidonura-amoena',
    name: 'Chelidonura amoena',
    type: 'slug',
    region: 'Eastern Indian Ocean, South China Sea to Hawaii',
    habitat: 'Coral areas',
    size: '5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Often seen crawling on coral during daylight.',
    summary: 'Day-active species with two tail lobes.'
  },
  {
    id: 'chelidonura-castanea',
    name: 'Chelidonura castanea',
    type: 'slug',
    region: 'Maldives to Thailand',
    habitat: 'Reef and sand edges',
    size: '2.5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Named for its chestnut brown coloration.',
    summary: 'Recently described Maldivian species.'
  },
  {
    id: 'chelidonura-electra',
    name: 'Chelidonura electra',
    type: 'slug',
    region: 'Solomon Islands to East Australia and Indonesia',
    habitat: 'Reef slopes',
    size: '7 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Name means the bright or brilliant one.',
    summary: 'Large Chelidonura with a luminous look.'
  },
  {
    id: 'chelidonura-flavolabata',
    name: 'Chelidonura flavolabata',
    type: 'slug',
    region: 'Red Sea endemic',
    habitat: 'Rocky reefs',
    size: '5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Waves its head lobes when disturbed.',
    summary: 'Midnight blue species with yellow lateral head lobes.'
  },
  {
    id: 'chelidonura-fulvipunctata',
    name: 'Chelidonura fulvipunctata',
    type: 'slug',
    region: 'South Africa to Australia, Guam and Hawaii',
    habitat: 'Reefs and sandy patches',
    size: '2.5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Has a W-shaped mark just behind the head.',
    summary: 'Small Chelidonura with a distinct W mark.'
  },
  {
    id: 'chelidonura-inornata',
    name: 'Chelidonura inornata',
    type: 'slug',
    region: 'Indonesia to tropical Australia',
    habitat: 'Sandy substrates near reefs',
    size: '4 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Tracks prey by following mucous trails.',
    summary: 'Trail-following predator found on sandy bottoms.'
  },
  {
    id: 'chelidonura-pallida',
    name: 'Chelidonura pallida',
    type: 'slug',
    region: 'Indonesia to Australia',
    habitat: 'Sandy substrates',
    size: '3 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'May show a broken black parapodial band.',
    summary: 'Pale species with a distinctive parapodial band.'
  },
  {
    id: 'chelidonura-livida',
    name: 'Chelidonura livida',
    type: 'slug',
    region: 'Red Sea endemic',
    habitat: 'Reefs and sand flats',
    size: '5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Egg mass looks like a cocoon around the slug.',
    summary: 'Red Sea species with cocoon-like egg masses.'
  },
  {
    id: 'chelidonura-hirundinina',
    name: 'Chelidonura hirundinina',
    type: 'slug',
    region: 'Circumtropical',
    habitat: 'Rocky substrates',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'T-shaped marking on the head is a key identifier.',
    summary: 'Variable color species that prefers rocky substrates.'
  },
  {
    id: 'chelidonura-punctata',
    name: 'Chelidonura punctata',
    type: 'slug',
    region: 'Tanzania, Madagascar, Mauritius and Thailand',
    habitat: 'Sandy substrates',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Two tails, one always shorter than the other.',
    summary: 'Small twin-tailed species found across the western Indian Ocean.'
  },
  {
    id: 'chelidonura-sandrana',
    name: 'Chelidonura sandrana',
    type: 'slug',
    region: 'Red Sea, Maldives and Western Australia',
    habitat: 'Sandy substrates',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'One tail is well developed; the other is a small knob.',
    summary: 'Short-tailed Chelidonura with asymmetrical tail lobes.'
  },
  {
    id: 'chelidonura-tsurugensis',
    name: 'Chelidonura tsurugensis',
    type: 'slug',
    region: 'Indo-West Pacific',
    habitat: 'Reefs and sand edges',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Originally described from Japan.',
    summary: 'Small Indo-West Pacific species.'
  },
  {
    id: 'chelidonura-varians',
    name: 'Chelidonura varians',
    type: 'slug',
    region: 'Indonesia, Australia to Fiji',
    habitat: 'Reef and sand patches',
    size: '3 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Has blue lines, including a central head line.',
    summary: 'Blue-lined species often confused with C. livida.'
  },
  {
    id: 'philinopsis-cynanea',
    name: 'Philinopsis cynanea',
    type: 'slug',
    region: 'South Africa, Tanzania, Red Sea, Australia, Indonesia, Philippines',
    habitat: 'Reefs and sandy bottoms',
    size: '4.5 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Color ranges widely, but blue parapodial edges stay consistent.',
    summary: 'Highly variable coloration with consistent blue edging.'
  },
  {
    id: 'philinopsis-gardineri',
    name: 'Philinopsis gardineri',
    type: 'slug',
    region: 'Philippines, Indonesia to Australia',
    habitat: 'Reefs and sandy patches',
    size: '4 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Does not have a blue line in the center of the head.',
    summary: 'Similar to C. varians but lacks the central blue head line.'
  },
  {
    id: 'philinopsis-pilsbry',
    name: 'Philinopsis pilsbry',
    type: 'slug',
    region: 'Thailand, Indonesia and Australia',
    habitat: 'Reefs and sandy bottoms',
    size: '4 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Rare species often encountered as individuals.',
    summary: 'Rare Philinopsis with distinctive patterning.'
  },
  {
    id: 'philinopsis-lineolata',
    name: 'Philinopsis lineolata',
    type: 'slug',
    region: 'Both sides of Australia',
    habitat: 'Reefs and sand flats',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Dense transverse bars run along the entire body.',
    summary: 'Striped Philinopsis with full-length transverse bars.'
  },
  {
    id: 'philinopsis-troubridgensis',
    name: 'Philinopsis troubridgensis',
    type: 'slug',
    region: 'Temperate Australia',
    habitat: 'Reef and soft substrates',
    size: '6 cm',
    diet: 'Other opisthobranch gastropods',
    conservation: 'Not evaluated',
    fact: 'Tracks prey by following their mucous trails.',
    summary: 'Voracious carnivore that preys on other sea slugs.'
  },
  {
    id: 'philinopsis-taronga',
    name: 'Philinopsis taronga',
    type: 'slug',
    region: 'Temperate Australia',
    habitat: 'Tropical and temperate waters of western Australia',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Limited to the west coast of the Australian continent.',
    summary: 'Small Philinopsis with a localized distribution in western Australia.'
  },
  {
    id: 'odontoglaja-guamensis',
    name: 'Odontoglaja guamensis',
    type: 'slug',
    region: 'Eastern Indian Ocean to Micronesia',
    habitat: 'Reef habitats',
    size: '1 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Rarely found example of this little-known genus.',
    summary: 'Tiny and seldom observed member of Odontoglaja.'
  },
  {
    id: 'philinopsis-orientalis',
    name: 'Philinopsis orientalis',
    type: 'slug',
    region: 'Indo-West Pacific, West Australia, Japan to Hawaii',
    habitat: 'Shallow waters shoreward of fringing reefs',
    size: '2 cm',
    diet: 'Bubble shells',
    conservation: 'Not evaluated',
    fact: 'Envelops prey with an expandable mouth and swallows it whole.',
    summary: 'Uncommon species with a brown underside dotted with white spots.'
  },
  {
    id: 'sagaminopteron-psychedelic',
    name: 'Sagaminopteron psychedelic',
    type: 'slug',
    region: 'Mascarenes, Tanzania to Seychelles, Philippines and Fiji',
    habitat: 'On Dysidea sponges, 1-25 m',
    size: '2 cm',
    diet: 'Dysidea sponges',
    conservation: 'Not evaluated',
    fact: 'Flamboyant colors and tight association with Dysidea sponges.',
    summary: 'Brightly colored sea slug found on its sponge prey.'
  },
  {
    id: 'sagaminopteron-ornatum',
    name: 'Sagaminopteron ornatum',
    type: 'slug',
    region: 'Japan to Australia',
    habitat: 'Cup sponges',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Often associated with cup sponges and is a good swimmer.',
    summary: 'Small swimming species that favors cup sponges.'
  },
  {
    id: 'siphopteron-brunneomarginatum',
    name: 'Siphopteron brunneomarginatum',
    type: 'slug',
    region: 'Australia to Hawaii',
    habitat: 'Reefs and sandy patches',
    size: '2 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Family differs from Aglajidae by having a radula.',
    summary: 'Rare small species with a radula.'
  },
  {
    id: 'dolabella-auricularia',
    name: 'Dolabella auricularia',
    type: 'slug',
    region: 'South Africa to Fiji',
    habitat: 'Reef flats and seagrass beds',
    size: '30 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Hides under rocks by day and grazes at night.',
    summary: 'Large sea hare active on reef flats and seagrass beds.'
  },
  {
    id: 'aplysia-juliana',
    name: 'Aplysia juliana',
    type: 'slug',
    region: 'Red Sea to the Americas',
    habitat: 'Shallow reefs and rocky substrates',
    size: '6 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Aplysiidae have an internal shell between the parapodia.',
    summary: 'Variable sea hare with a wide distribution.'
  },
  {
    id: 'aplysia-oculifera',
    name: 'Aplysia oculifera',
    type: 'slug',
    region: 'Western Australia, Japan to Hawaii',
    habitat: 'Intertidal and subtidal rocky reefs',
    size: '15 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Identified by small rings on the parapodia.',
    summary: 'Large sea hare marked with ring-like spots.'
  },
  {
    id: 'aplysia-reticula',
    name: 'Aplysia reticula',
    type: 'slug',
    region: 'Australia',
    habitat: 'Rocky reefs',
    size: '11 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Common but difficult to identify to species.',
    summary: 'Common Australian sea hare with subtle identification features.'
  },
  {
    id: 'aplysia-californica',
    name: 'Aplysia californica',
    type: 'slug',
    region: 'California to the Sea of Cortez',
    habitat: 'Rocky reefs and kelp beds',
    size: '38 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Exudes a purple toxin for defense.',
    summary: 'One of the largest sea hares, surpassed only by A. gigantea.'
  },
  {
    id: 'aplysia-dactylomela',
    name: 'Aplysia dactylomela',
    type: 'slug',
    region: 'Circumtropical',
    habitat: 'Reefs and seagrass beds',
    size: '40 cm',
    diet: 'Green algae',
    conservation: 'Not evaluated',
    fact: 'Discharges a purple fluid when disturbed.',
    summary: 'Common sea hare that grazes on green algae.'
  },
  {
    id: 'aplysia-parvula',
    name: 'Aplysia parvula',
    type: 'slug',
    region: 'Circumtropical',
    habitat: 'Reefs and rocky substrates',
    size: '6 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Color varies widely; emits acidic purple dye when disturbed.',
    summary: 'Highly variable sea hare with extensive synonymy due to color shifts.'
  },
  {
    id: 'stylocheilus-citrina',
    name: 'Stylocheilus citrina',
    type: 'slug',
    region: 'Andaman Sea to the Maldives',
    habitat: 'Shallow reef zones',
    size: '4 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Striking coloration popular with underwater photographers.',
    summary: 'Brightly colored sea hare known from the eastern Indian Ocean.'
  },
  {
    id: 'notarchus-indicus',
    name: 'Notarchus indicus',
    type: 'slug',
    region: 'Red Sea, Arabian Sea to Australia, Indonesia and Micronesia',
    habitat: 'Shallow waters, often seen at night',
    size: '5 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Feels like a balloon of water; may migrate into the Mediterranean.',
    summary: 'Delicate sea hare with sparse papillae and nocturnal habits.'
  },
  {
    id: 'bursatella-leachii',
    name: 'Bursatella leachii',
    type: 'slug',
    region: 'South Africa to Australia, China to Japan, Philippines to the Americas',
    habitat: 'Shallow lagoons and bays',
    size: '13 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Forms long mating chains during breeding season.',
    summary: 'Variable sea hare with a wide and confusing range of forms.'
  },
  {
    id: 'dolabrifera-dolabrifera',
    name: 'Dolabrifera dolabrifera',
    type: 'slug',
    region: 'Circumtropical',
    habitat: 'Intertidal rocky substrates',
    size: '4 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Flattened body and drab coloration help it blend in.',
    summary: 'Unusual, flattened sea hare that is hard to spot.'
  },
  {
    id: 'stylocheilus-longicauda',
    name: 'Stylocheilus longicauda',
    type: 'slug',
    region: 'South Africa, Mascarenes to Japan and the Sea of Cortez, Mexico',
    habitat: 'Reef flats and seagrass beds',
    size: '4 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Longitudinal body lines and small blue spots are distinctive.',
    summary: 'Distinctive lined sea hare with scattered blue spots.'
  },
  {
    id: 'petalifera-ramosa',
    name: 'Petalifera ramosa',
    type: 'slug',
    region: 'Japan and Indonesia',
    habitat: 'Among Caulerpa and other green algae',
    size: '2 cm',
    diet: 'Algae',
    conservation: 'Not evaluated',
    fact: 'Often hidden among leaves and rhizomes of green algae.',
    summary: 'Small species that requires searching among algae to find.'
  },
  {
    id: 'pleurobranchus-grandis',
    name: 'Pleurobranchus grandis',
    type: 'slug',
    region: 'Red Sea to the Philippines and Australia',
    habitat: 'Reefs and sandy substrates',
    size: '21 cm',
    diet: 'Unknown',
    conservation: 'Not evaluated',
    fact: 'Usually pale with three red bands along the body.',
    summary: 'Large pleurobranch with a generally pale, banded pattern.'
  },
  {
    id: 'great-white-shark',
    name: 'Great white shark',
    type: 'shark',
    region: 'Tropical to temperate waters worldwide',
    habitat: 'Coastal and offshore waters',
    size: 'Unknown',
    diet: 'Seals, sea lions, fish',
    conservation: 'Vulnerable',
    fact: 'They range widely and can migrate long distances.',
    summary: 'Iconic apex predator found in many temperate seas.'
  },
  {
    id: 'tiger-shark',
    name: 'Tiger shark',
    type: 'shark',
    region: 'Tropical and subtropical waters worldwide',
    habitat: 'Coastal waters and reef edges',
    size: '3-4.5 m',
    diet: 'Carnivore',
    conservation: 'Near threatened',
    fact: 'Named for the dark vertical stripes on juveniles.',
    summary: 'Large, wide-ranging shark common in warm seas.'
  },
  {
    id: 'whale-shark',
    name: 'Whale shark',
    type: 'shark',
    region: 'All tropical and warm-temperate seas',
    habitat: 'Pelagic; coastal and oceanic waters',
    size: 'Up to 20 m',
    diet: 'Plankton and small fish',
    conservation: 'Endangered',
    fact: 'The largest fish in the ocean and a gentle filter-feeder.',
    summary: 'Massive spotted shark that cruises warm oceans.'
  },
  {
    id: 'blacktip-reef-shark',
    name: 'Blacktip reef shark',
    type: 'shark',
    region: 'Tropical Indo-Pacific',
    habitat: 'Nearshore reefs, sandy flats, and lagoons',
    size: 'About 1.6 m',
    diet: 'Reef fish, cephalopods, crustaceans',
    conservation: 'Vulnerable',
    fact: 'Often seen with its first dorsal fin above the waterline.',
    summary: 'Small reef shark with distinct black fin tips.'
  },
  {
    id: 'blue-shark',
    name: 'Blue shark',
    type: 'shark',
    region: 'Deep temperate and tropical waters worldwide',
    habitat: 'Oceanic and epipelagic waters',
    size: 'Unknown',
    diet: 'Fish and squid',
    conservation: 'Near threatened',
    fact: 'One of the most widely distributed sharks.',
    summary: 'Slender, deep-blue shark of the open ocean.'
  },
  {
    id: 'great-hammerhead',
    name: 'Great hammerhead',
    type: 'shark',
    region: 'Tropical and warm-temperate waters worldwide',
    habitat: 'Coastal areas and continental shelf',
    size: '4.6-6.2 m',
    diet: 'Fish, rays, and smaller sharks',
    conservation: 'Critically endangered',
    fact: 'Largest hammerhead species with a nearly straight head margin.',
    summary: 'Powerful hammerhead with a tall dorsal fin.'
  }
];

const imageMap = {
  'bullina-lineata': 'https://commons.wikimedia.org/wiki/Special:FilePath/Bullina_Lineata.jpg',
  'navanax-inermis': 'https://commons.wikimedia.org/wiki/Special:FilePath/Navanax_inermis.JPG',
  'aplysia-californica': 'https://commons.wikimedia.org/wiki/Special:FilePath/Aplysia_californica.jpg',
  'aplysia-dactylomela': 'https://commons.wikimedia.org/wiki/Special:FilePath/Aplysia_dactylomela.jpg',
  'aplysia-oculifera': 'https://commons.wikimedia.org/wiki/Special:FilePath/Aplysia_oculifera.jpg',
  'aplysia-parvula': 'https://commons.wikimedia.org/wiki/Special:FilePath/Aplysia_parvula_004.jpg',
  'chelidonura-varians': 'https://commons.wikimedia.org/wiki/Special:FilePath/Chelidonura_varians.jpg',
  'chelidonura-fulvipunctata':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Chelidonura_fulvipunctata_4.jpg',
  'chelidonura-hirundinina':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Chelidonura_hirundinina.jpg',
  'philinopsis-gardineri': 'https://commons.wikimedia.org/wiki/Special:FilePath/Philinopsis_gardineri.jpg',
  'philinopsis-cynanea':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Philinopsis_speciosa_%28P._cyanea%29.jpg',
  'notarchus-indicus':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Indian%20seahare%20%28Notarchus%20indicus%29%20%2832684893901%29.jpg',
  'dolabella-auricularia': 'https://commons.wikimedia.org/wiki/Special:FilePath/Dolabella_auricularia.jpg',
  'bursatella-leachii': 'https://commons.wikimedia.org/wiki/Special:FilePath/Bursatella_leachii_189555058.jpg',
  'great-white-shark':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Great_White_Shark_%2814917027662%29.jpg',
  'tiger-shark':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Tiger_Shark_Galeocerdo_Cuvier_%28223179837%29.jpeg',
  'whale-shark':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Whale_Shark_%28Rhincodon_typus_A._Smith%2C_1828%29.jpg',
  'blacktip-reef-shark':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Blacktip_reef_shark_%28Carcharhinus_melanopterus%29_Moorea.jpg',
  'blue-shark':
    'https://commons.wikimedia.org/wiki/Special:FilePath/Blue_shark_%28Prionace_glauca%29%2C_Celtic_Sea.jpg',
  'great-hammerhead': 'https://commons.wikimedia.org/wiki/Special:FilePath/Sphyrna_mokarran_head.jpg'
};

creatures.forEach((creature) => {
  if (imageMap[creature.id]) creature.image = imageMap[creature.id];
});

const searchInput = document.getElementById('searchInput');
const shuffleBtn = document.getElementById('shuffleBtn');
const focusBtn = document.getElementById('focusBtn');
const featuredName = document.getElementById('featuredName');
const featuredBlurb = document.getElementById('featuredBlurb');
const featuredTags = document.getElementById('featuredTags');
const featuredImage = document.getElementById('featuredImage');
const featuredMedia = featuredImage?.parentElement;
const creatureGrid = document.getElementById('creatureGrid');
const statTotal = document.getElementById('statTotal');
const statSlug = document.getElementById('statSlug');
const statShark = document.getElementById('statShark');
const onlyFavorites = document.getElementById('onlyFavorites');
const compactMode = document.getElementById('compactMode');
const filterChips = Array.from(document.querySelectorAll('.chip'));

let activeFilter = 'all';
let expanded = new Set();
let favorites = new Set(JSON.parse(localStorage.getItem('favorites') || '[]'));
let featuredId = creatures[0]?.id || null;

function setStats() {
  statTotal.textContent = creatures.length;
  statSlug.textContent = creatures.filter((item) => item.type === 'slug').length;
  statShark.textContent = creatures.filter((item) => item.type === 'shark').length;
}

function setFeatured(creature) {
  if (!creature) return;
  featuredId = creature.id;
  featuredName.textContent = creature.name;
  featuredBlurb.textContent = creature.summary;
  featuredTags.innerHTML = '';
  [creature.type === 'slug' ? 'Sea Slug' : 'Shark', creature.region, creature.habitat].forEach((tag) => {
    const span = document.createElement('span');
    span.className = 'tag';
    span.textContent = tag;
    featuredTags.appendChild(span);
  });

  if (featuredImage && featuredMedia) {
    if (creature.image) {
      featuredImage.src = creature.image;
      featuredImage.alt = creature.name;
      featuredImage.style.display = 'block';
      featuredMedia.textContent = '';
    } else {
      featuredImage.removeAttribute('src');
      featuredImage.style.display = 'none';
      featuredMedia.textContent = 'No Wikipedia image yet';
    }
  }
}

function matchesSearch(creature, term) {
  if (!term) return true;
  const haystack = `${creature.name} ${creature.habitat} ${creature.region} ${creature.fact} ${creature.summary}`.toLowerCase();
  return haystack.includes(term);
}

function getFilteredCreatures() {
  const term = searchInput.value.trim().toLowerCase();
  return creatures.filter((creature) => {
    const filterPass = activeFilter === 'all' || creature.type === activeFilter;
    const favoritePass = !onlyFavorites.checked || favorites.has(creature.id);
    return filterPass && favoritePass && matchesSearch(creature, term);
  });
}

function renderCreatures() {
  creatureGrid.innerHTML = '';
  const filtered = getFilteredCreatures();

  if (!filtered.length) {
    creatureGrid.innerHTML = '<div class="muted">No creatures match your filters yet.</div>';
    return;
  }

  filtered.forEach((creature, index) => {
    const card = document.createElement('article');
    card.className = `card fade-in${expanded.has(creature.id) ? ' expanded' : ''}`;
    card.dataset.id = creature.id;
    if (compactMode.checked) card.classList.add('compact');

    const favoriteBtn = document.createElement('button');
    favoriteBtn.className = `favorite${favorites.has(creature.id) ? ' active' : ''}`;
    favoriteBtn.textContent = favorites.has(creature.id) ? '★' : '☆';
    favoriteBtn.addEventListener('click', (event) => {
      event.stopPropagation();
      toggleFavorite(creature.id);
    });

    const details = document.createElement('div');
    details.className = 'card-details';
    details.innerHTML = `
      <div class="detail-row"><span>Habitat</span><span>${creature.habitat}</span></div>
      <div class="detail-row"><span>Size</span><span>${creature.size}</span></div>
      <div class="detail-row"><span>Diet</span><span>${creature.diet}</span></div>
      <div class="detail-row"><span>Status</span><span>${creature.conservation}</span></div>
    `;

    const fact = document.createElement('div');
    fact.className = 'card-fact';
    fact.innerHTML = `<strong>Fun fact:</strong> ${creature.fact}`;

    const media = document.createElement('div');
    media.className = 'card-media';
    if (creature.image) {
      const img = document.createElement('img');
      img.src = creature.image;
      img.alt = creature.name;
      media.appendChild(img);
    } else {
      media.textContent = 'No Wikipedia image yet';
    }

    card.innerHTML = `
      <div class="card-top">
        <span class="badge">${creature.type === 'slug' ? 'Sea Slug' : 'Shark'}</span>
        <span class="muted">${creature.region}</span>
      </div>
      <h4>${creature.name}</h4>
      <p class="muted">${creature.summary}</p>
    `;

    card.prepend(media);
    card.appendChild(favoriteBtn);
    card.appendChild(details);
    card.appendChild(fact);

    card.addEventListener('click', () => {
      if (expanded.has(creature.id)) {
        expanded.delete(creature.id);
      } else {
        expanded.add(creature.id);
      }
      renderCreatures();
    });

    card.style.animationDelay = `${index * 0.04}s`;
    creatureGrid.appendChild(card);
  });
}

function toggleFavorite(id) {
  if (favorites.has(id)) {
    favorites.delete(id);
  } else {
    favorites.add(id);
  }
  localStorage.setItem('favorites', JSON.stringify(Array.from(favorites)));
  renderCreatures();
}

function setActiveFilter(filter) {
  activeFilter = filter;
  filterChips.forEach((chip) => {
    chip.classList.toggle('active', chip.dataset.filter === filter);
  });
  renderCreatures();
}

function surpriseMe() {
  const list = getFilteredCreatures();
  if (!list.length) return;
  const pick = list[Math.floor(Math.random() * list.length)];
  setFeatured(pick);
  scrollToCreature(pick.id);
}

function scrollToCreature(id) {
  expanded.add(id);
  renderCreatures();
  const card = document.querySelector(`[data-id="${id}"]`);
  if (card) {
    card.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
}

filterChips.forEach((chip) => {
  chip.addEventListener('click', () => setActiveFilter(chip.dataset.filter));
});

searchInput.addEventListener('input', renderCreatures);
onlyFavorites.addEventListener('change', renderCreatures);
compactMode.addEventListener('change', renderCreatures);
shuffleBtn.addEventListener('click', surpriseMe);
focusBtn.addEventListener('click', () => scrollToCreature(featuredId));

setStats();
setFeatured(creatures[0]);
setActiveFilter('all');
renderCreatures();
