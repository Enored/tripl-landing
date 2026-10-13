import type { BlogStory } from "@/data/culturalTourStory";
import { media } from "@/data/media";

/** Full Wildlife Safari package story. */
export const wildlifeSafariStory: BlogStory = {
  heroImg: media.landscape.tripadvisor,
  midImg: media.landscape.guardian,
  intro: [
    "Sri Lanka packs an extraordinary range of wildlife into a small island: wild elephants gathering in their hundreds, leopards on sunlit rocks, sloth bears in the forest, flocks of migratory birds and misty highland plains.",
    "This TRIPL wildlife journey covers eight destinations — from the dry-zone parks of the Cultural Triangle to the leopard country of the south-east and the cool highlands of Horton Plains.",
  ],
  quote: {
    text: "Jeeps at dawn, elephants at the water's edge, and mist rolling over highland plains — wildlife here rewards patience and a good local guide.",
    author: "TRIPL Voyage",
  },
  blocks: [
    {
      title: "Minneriya — The Gathering Of Giants",
      paragraphs: [
        "Minneriya National Park surrounds an ancient reservoir, one of the great irrigation tanks built by Sri Lanka's kings. In the dry season the water draws back and fresh green grass grows along the exposed shoreline, attracting wild Asian elephants from surrounding forests. Herds of dozens, and at peak times far more, come out into the open at the same time in what is known as The Gathering — regarded as one of the largest gatherings of Asian elephants in the world.",
        "An open-jeep safari takes you along dirt tracks through dry evergreen forest, scrub and open grassland, with the herds often in clear view. Calves playing in the shallows and families bathing at dusk make superb photographs.",
        "Wildlife you may see: wild Asian elephants, spotted deer, sambar, toque macaques, water buffalo, peacocks, painted storks, pelicans and many other waterbirds, and crocodiles in the tank.",
      ],
      note: "The elephant gathering is usually at its best in the drier months, roughly August to October, but timing varies with the rains. Afternoon safaris of about 3 hours are the most popular. Wear neutral colours, bring a hat and a zoom lens, and keep quiet near the elephants.",
      imgSrc: media.landscape.tripadvisor,
    },
    {
      title: "Kaudulla — Elephant Herds On The Water's Edge",
      paragraphs: [
        "Kaudulla National Park is built around another ancient tank and forms part of the elephant corridor linking Minneriya and Wasgamuwa. The mix of forest, grassland, marsh and open water creates beautiful, wide landscapes — especially good for photographers who like elephants in a big setting.",
        "As the dry season progresses and water levels change, herds often move between Kaudulla and Minneriya, so it is a strong alternative or addition when one of them is quieter. Early morning and late afternoon safaris give soft light and active wildlife.",
        "Wildlife you may see: wild elephants, spotted deer, sambar, purple-faced langurs, toque macaques, crocodiles, and wetland birds such as cormorants, egrets, herons and storks. Leopards live in the park but are rarely seen.",
      ],
      note: "Elephant sightings are often best in the later part of the dry season, around September to December, depending on water levels. Park rules and access can change with the season, so check conditions before booking.",
    },
    {
      title: "Habarana — A Relaxed Jeep Safari",
      paragraphs: [
        "Habarana is a central village and the natural base for the Cultural Triangle, and it is also the gateway to Hurulu Eco Park, a protected forest and reservoir area that is part of the Hurulu Biosphere Reserve. The safari here is calm and unhurried, with fewer vehicles than the better-known parks, and with elephants frequently seen near the tanks and forest edges.",
        "It is a good choice if you are staying near Sigiriya, Dambulla or Polonnaruwa and want a wildlife experience without long travel.",
        "Wildlife you may see: wild elephants, spotted deer, toque macaques, grey langurs, wild boar, peafowl, and many forest and wetland birds.",
      ],
      note: "Most of the year works, with the best sightings in the drier months. Combines well with a Sigiriya or Polonnaruwa day. Wear light clothing, and carry sun protection and water.",
      imgSrc: media.sigiriya,
    },
    {
      title: "Wilpattu — The Land Of Lakes",
      paragraphs: [
        "Wilpattu is Sri Lanka's largest national park, in the north-west of the island. It is famous for its villus: natural, sand-rimmed lakes and waterholes scattered through dense forest. Their glassy waters, framed by trees, create a very different landscape from the open plains of other parks.",
        "Wilpattu has a wild, remote feel, with fewer jeeps and longer tracks through forest, so sightings feel earned and exciting. It is a favourite with serious wildlife enthusiasts and photographers.",
        "Wildlife you may see: leopards, sloth bears, elephants, spotted deer, sambar, wild boar, mugger crocodiles, and many birds including waterfowl and forest species.",
      ],
      note: "The drier months, roughly February to October, give the best chances at the villus. Allow a full-day or two half-day safaris and start early. Wilpattu is a long drive from most tourist hubs, so staying nearby is recommended.",
    },
    {
      title: "Yala — Into Leopard Country",
      paragraphs: [
        "Yala (Ruhuna National Park) in the south-east is Sri Lanka's most famous wildlife destination and has one of the highest leopard densities in the world. A single day can take you through dry forest, rocky outcrops, open grassland, lagoons and a wild coastline, so each safari feels different.",
        "Besides the leopards, Yala is a good place to see elephants, sloth bears, crocodiles and a long list of birds. Sunrise safaris often give the best chance of spotting a leopard resting on a rock or in a tree.",
        "Wildlife you may see: leopards, elephants, sloth bears, mugger crocodiles, spotted deer, sambar, wild boar, jackals, mongooses, peacocks, eagles, storks and many other birds.",
      ],
      note: "The dry season, roughly February to July, is the most popular. The park usually closes for a period in the wetter months, so confirm dates before travelling. Early-morning safaris start before sunrise — book in advance in busy periods, and keep to quiet voices and neutral clothing.",
      imgSrc: media.landscape.getyourguide,
    },
    {
      title: "Kumana — A Paradise For Birdwatchers",
      paragraphs: [
        "Kumana National Park, in the south-east, is centred on lagoons, mangroves, wetlands and the Kumana Villu bird sanctuary. It is quieter than Yala and best known for its birds, with large colonies of resident and migratory species that gather to feed and nest.",
        "For birdwatching and photography it is hard to beat. The still waters, reeds and mangroves create beautiful, calm scenes, and you may also see elephants and crocodiles along the way.",
        "Wildlife you may see: spot-billed pelicans, painted storks, black-necked storks, spoonbills, herons, egrets, ibises, kingfishers, and migratory waders, as well as elephants, crocodiles and spotted deer.",
      ],
      note: "Waterbird nesting is usually seen around April to July, and migratory birds arrive in the cooler months. Bring binoculars and a long lens. The park can be affected by seasonal closures, so check ahead.",
    },
    {
      title: "Wasgamuwa — A Quiet Wilderness",
      paragraphs: [
        "Wasgamuwa National Park lies between the Mahaweli River and the Amban Ganga, with a mixture of forest, scrub, grassland and wetland. It sees far fewer visitors than the more famous parks, so the experience is peaceful and natural, with a strong chance of seeing elephants moving through the trees.",
        "The park is a key link in the elephant corridor with Kaudulla and Minneriya, and it also protects sloth bears and many bird species. It suits travellers who prefer solitude to crowds.",
        "Wildlife you may see: elephants, sloth bears, spotted deer, sambar, crocodiles, leopards (rarely seen), and many forest and wetland birds.",
      ],
      note: "The drier months give the best sightings near water sources. Facilities are simpler than at the larger parks, so plan ahead and bring water and snacks.",
    },
    {
      title: "Horton Plains — Into The Misty Highlands",
      paragraphs: [
        "Horton Plains National Park is a high-altitude plateau more than 2,000 metres above sea level, and part of the UNESCO Central Highlands of Sri Lanka. Rolling grasslands, patches of cloud forest, rhododendrons, streams and waterfalls make for a cool, misty landscape very different from the lowland parks.",
        "The classic circular trail, around 9 to 10 kilometres, takes about 3 to 4 hours on foot. It leads to the dramatic drop of World's End, a cliff of several hundred metres with views across the southern plains on clear mornings, and to the elegant Baker's Falls on the way back. There are no jeep safaris here — this is a trekking experience.",
        "Wildlife you may see: sambar deer, endemic birds, purple-faced langurs, endemic highland wildlife and unique cloud-forest plants.",
      ],
      note: "Early mornings are essential, as clouds usually cover the view by late morning. January to March is generally clearest. Start at opening time. Bring a warm layer, rain jacket and good walking shoes. Plastic is strictly controlled in the park, and you must stay on the marked trail.",
      imgSrc: media.landscape.guardian,
    },
  ],
  closingTitle: "Plan Your Wildlife Journey",
  authorBio:
    "{author} designs wildlife journeys for TRIPL — matching the right park to the season, from Minneriya's elephant gathering to Yala's leopard country and the misty trails of Horton Plains.",
  closing: [
    "This is how TRIPL shapes a wildlife journey: the right park for the season, jeep timing that fits the light, and enough quiet days so sightings feel earned rather than rushed.",
    "Tell us your dates and what you most want to see — a trip designer in Colombo will build a safari route across Minneriya, Yala, Wilpattu and beyond.",
  ],
};
