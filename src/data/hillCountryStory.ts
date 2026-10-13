import type { BlogStory } from "@/data/culturalTourStory";
import { media } from "@/data/media";

/** Full Hill Country package story. */
export const hillCountryStory: BlogStory = {
  heroImg: media.landscape.guardian,
  midImg: media.kandy.city,
  intro: [
    "Sri Lanka's hill country is a world of mist-covered mountains, emerald tea estates, waterfalls, colonial towns and sacred temples.",
    "This TRIPL hill country journey takes you from the cultural heart of Kandy through the spice gardens of Matale to the cool highlands of Nuwara Eliya, then on to the trails, viewpoints and famous railway of Ella.",
  ],
  quote: {
    text: "Tea-covered slopes, temple drums by the lake, and a train window full of cloud — the highlands are Sri Lanka at its coolest and greenest.",
    author: "TRIPL Voyage",
  },
  blocks: [
    {
      title: "Kandy — The Cultural Heart Of Sri Lanka",
      paragraphs: [
        "Kandy sits among green hills around a central lake and was the last royal capital of Sri Lanka's ancient kingdoms. Its sacred city is a UNESCO World Heritage Site, and the city remains the centre of Sri Lankan Buddhism, traditional dance, music and crafts.",
        "With cool mountain air, colonial-era streets and a lively cultural scene, Kandy is the natural gateway to the hill country and an ideal base for exploring the region.",
      ],
      imgSrc: media.kandy.city,
    },
    {
      title: "Temple Of The Sacred Tooth Relic",
      paragraphs: [
        "Sri Dalada Maligawa houses the tooth relic of the Buddha, one of the most revered objects in Sri Lankan Buddhism, and the temple sits beside Kandy Lake in a beautiful royal palace complex. Daily puja ceremonies, with drumming, flower offerings and devotees in white, create a moving atmosphere.",
        "During the Esala Perahera festival, usually in July or August, the city hosts spectacular processions with dancers, drummers and decorated elephants.",
      ],
      note: "Dress modestly with shoulders and knees covered, and remove shoes and hats. Check puja times (usually early morning, mid-morning and early evening) and expect security checks at the entrance.",
      imgSrc: media.kandy.lake,
    },
    {
      title: "Kandy Cultural Dance, Gardens & Lake",
      paragraphs: [
        "An hour-long Kandyan cultural dance show brings the traditions of the court to life — energetic drumming, acrobatic dances in colourful costumes and masks, and a finale of fire-dancing and fire-walking.",
        "The Royal Botanic Gardens at Peradeniya cover around 147 acres along a bend of the Mahaweli River. Highlights include the orchid house, the avenue of royal palms, a giant Javan fig tree, spice and medicinal gardens and wide lawns for a picnic.",
        "Kandy Lake was built by the last Kandyan king in the early 19th century. A walk of around 3 to 4 kilometres passes the old royal walls, small islands, flocks of egrets and cormorants and views of the surrounding hills — late afternoon is ideal.",
      ],
      note: "Dance shows usually run in the early evening. Allow 2 to 3 hours at Peradeniya and go in the morning for cooler weather.",
    },
    {
      title: "Bahirawakanda, Ambuluwawa & Crafts",
      paragraphs: [
        "Bahirawakanda Vihara is a hilltop temple overlooking Kandy, topped by a huge white seated Buddha statue. Climb to the statue for panoramic views over the lake, rooftops and surrounding hills, especially beautiful at sunset.",
        "Ambuluwawa, near Gampola, is a biodiversity complex topped by a spiral tower. The summit gives wide views over mountains, tea country and valleys, with multi-faith shrines and gardens nearby.",
        "Visit a gem museum to see how sapphires and other stones are cut, or a traditional wood-carving workshop where artisans carve figures, masks and panels — a small handmade piece makes an easy-to-pack souvenir.",
      ],
      note: "Visit Ambuluwawa early when mist clears. The tower climb can be tiring — wear sturdy shoes. Buy gems only from reputable, certified sellers.",
    },
    {
      title: "Matale — Spice, Culture & Mountains",
      paragraphs: [
        "Just north of Kandy, Matale is a district of spice gardens, temples and green mountains that leads to the Knuckles Range. It is an easy, rewarding day trip, or a stop on the way to Dambulla and Sigiriya.",
        "A guided spice-garden walk lets you see, smell and taste cinnamon, cardamom, pepper, cloves, nutmeg, vanilla and turmeric, and learn about their culinary and Ayurvedic uses. Many gardens also offer herbal products and a traditional herbal massage.",
        "Sri Muthumariamman Kovil is famous for its tall, richly decorated gopuram. Nearby, Riverston offers misty highland viewpoints on the edge of the Knuckles Range, and Sembuwatta Lake is a peaceful mountain retreat surrounded by forest and tea country.",
      ],
      note: "A spice tour takes around an hour. Dress modestly at the temple. Go early to Riverston for clear views, and wear good walking shoes.",
      imgSrc: media.landscape.didi,
    },
    {
      title: "Nuwara Eliya — Little England Of Sri Lanka",
      paragraphs: [
        "At almost 1,900 metres above sea level, Nuwara Eliya is the highest and coolest town in Sri Lanka. It was a favourite British hill retreat, and still has Tudor-style houses, a golf course, racecourse, flower gardens and a red-brick post office.",
        "Around the town are tea plantations, waterfalls, misty mountains and strawberry farms. Mornings and nights can be cold, so bring a warm layer even in the dry season.",
      ],
      imgSrc: media.landscape.guardian,
    },
    {
      title: "Falls, Plains & Viewpoints",
      paragraphs: [
        "Ramboda Falls drops over 100 metres beside the Kandy to Nuwara Eliya road — a beautiful first stop into the highlands. St. Clair's Falls, often called the Little Niagara of Sri Lanka, plunges around 80 metres in two wide cascades among tea plantations.",
        "Horton Plains is a high plateau of grassland and cloud forest, known for the walk to World's End and Baker's Falls. The circular trail takes around 3 to 4 hours; early starts are essential for clear views.",
        "Moon Plains offers wide views over the mountains and tea country, and on a clear day the peak of Pidurutalagala, Sri Lanka's highest mountain.",
      ],
      note: "Falls are best after rain. Start Horton Plains at opening time, dress warmly and follow the marked trail. Go early for viewpoints before clouds roll in.",
    },
    {
      title: "Tea Estates, Town & Lake",
      paragraphs: [
        "Labookellie Tea Estate offers a factory tour that follows tea from fresh leaf to finished product, and a tasting of Ceylon tea with a view over the plantation. Walk through a working estate to see pluckers gathering leaves by hand on steep green slopes.",
        "In town, stroll Victoria Park's flowerbeds and paths, visit Gregory Lake for a pedal-boat ride or lakeside walk, and browse the colonial-style cottages, red-brick post office and market.",
        "A strawberry farm visit is a short, fun stop for families — pick or buy fresh fruit and try juice, ice cream or strawberries with cream. Nearby Seetha Amman Temple adds a quiet cultural stop linked with the Ramayana legend.",
      ],
      note: "Factories are busiest on weekdays when you can see the machinery working. Wear comfortable shoes on plantation walks, and ask before photographing workers. Flowers in Victoria Park are at their best around March to May.",
      imgSrc: media.ella.town,
    },
  ],
  closingTitle: "Plan Your Hill Country Journey",
  authorBio:
    "{author} designs hill country journeys for TRIPL — weaving Kandy temple days, Matale spice stops and Nuwara Eliya tea trails so the highlands feel cool, green and unhurried.",
  closing: [
    "This is how TRIPL shapes a hill country journey: temple mornings in Kandy, spice and mountain air in Matale, and tea-estate days that leave room for mist, trains and slow walks.",
    "Tell us your dates and pace — a trip designer in Colombo will build your highland itinerary around Kandy, Matale, Nuwara Eliya and the trails beyond.",
  ],
};
