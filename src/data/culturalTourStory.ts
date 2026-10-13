import { media } from "@/data/media";

export type StoryBlock = {
  title: string;
  paragraphs: string[];
  note?: string;
  imgSrc?: string;
};

export type BlogStory = {
  intro: string[];
  quote?: { text: string; author: string };
  blocks: StoryBlock[];
  closing: string[];
  closingTitle: string;
  /** Use `{author}` as a placeholder for the post author name. */
  authorBio: string;
  heroImg: string;
  midImg: string;
};

/** Full Cultural & Heritage package story for blog id 11. */
export const culturalTourStory: BlogStory = {
  heroImg: media.sigiriya,
  midImg: media.polonnaruwa.buddha,
  intro: [
    "Sri Lanka's Cultural Triangle holds some of the oldest and best-preserved ancient cities in South Asia. Journey through royal fortresses, sacred stupas, cave temples and medieval kingdoms, and combine them with village life, wildlife and wellness experiences along the way.",
    "This TRIPL cultural tour moves through four main destinations: Sigiriya, Anuradhapura, Polonnaruwa and Kandy — each with its own pace, stories and ways to explore.",
  ],
  quote: {
    text: "Climb a fortress at dawn, cycle a medieval capital by noon, and light oil lamps beside a thousand-year-old stupa by dusk.",
    author: "TRIPL Voyage",
  },
  blocks: [
    {
      title: "Sigiriya — The Ancient Lion Rock",
      paragraphs: [
        "Rising almost 200 metres out of the flat central jungle, Sigiriya is one of Sri Lanka's most iconic landmarks and a UNESCO World Heritage Site. In the 5th century, King Kashyapa built a fortress-palace on top of this giant rock, surrounded by symmetrical water gardens, moats and boulder gardens that are still admired for their design today.",
        "Sigiriya is also the perfect base for a full cultural-adventure stay. Within a short distance you can climb a fortress, watch a sunrise, track wild elephants, ride a bullock cart through a village, cycle between paddy fields and visit a cave temple — all in the same region.",
      ],
      imgSrc: media.sigiriya,
    },
    {
      title: "Lion Rock Climbing",
      paragraphs: [
        "Begin in the ancient royal gardens, then climb the staircases to the Lion's Paw platform, where giant stone paws mark the entrance that once led through the open mouth of a huge lion. Continue past the Mirror Wall — once polished so smoothly that the king could see himself in it, and still covered in centuries-old visitor poetry — and the famous Sigiriya Frescoes of celestial maidens. The summit reveals the foundations of the royal palace, ancient pools and sweeping 360-degree views over the forest.",
      ],
      note: "Allow 2.5 to 3 hours. Start at opening time or late afternoon to avoid the heat and crowds. Wear comfortable shoes and carry water.",
    },
    {
      title: "Sunrise From Pidurangala",
      paragraphs: [
        "Pidurangala is a rocky hill opposite Sigiriya, with a quiet temple at its base. A guided pre-dawn climb takes you to a large flat rock at the top, where the sky turns gold and Sigiriya rises out of the morning mist. It is one of the best views in Sri Lanka, and the only place from which you can see Sigiriya Rock itself.",
      ],
      note: "Departure is usually before dawn. Bring a torch or headlamp and a light jacket. The last section is a rock scramble, so good grip shoes help. Dress modestly at the temple.",
      imgSrc: media.ella.swing,
    },
    {
      title: "Wildlife Safari Near Sigiriya",
      paragraphs: [
        "Travel by open jeep into nearby national parks and eco-parks such as Minneriya, Kaudulla and Hurulu Eco Park, where tanks and grasslands attract wildlife. Look for wild elephants, peacocks and many other birds, crocodiles, spotted deer, monkeys and buffalo. In the dry season, large herds gather at the Minneriya reservoir in what is often called The Gathering — one of the biggest elephant gatherings in Asia.",
      ],
      note: "Afternoon safaris of around 3 hours are the most popular. The best park depends on the season, and TRIPL can advise when you book.",
      imgSrc: media.landscape.tripadvisor,
    },
    {
      title: "Village Safari & Ayurveda",
      paragraphs: [
        "Leave the tourist trail for a slow rural experience: ride a traditional bullock cart along village lanes, pass paddy fields and home gardens, and meet local families. Many village experiences also include a boat trip across a village tank and a home-cooked Sri Lankan meal of rice and curry.",
        "After a day of climbing and exploring, unwind with an Ayurvedic spa experience — warm herbal oils, herbal steam and relaxing rituals in a calm garden-style setting.",
      ],
      note: "Village rides are ideal for families in late afternoon light. Spa treatments typically last 60 to 90 minutes.",
    },
    {
      title: "Dambulla Cave Temple & Cycling",
      paragraphs: [
        "This UNESCO-listed Buddhist temple complex lies inside a vast rock overlooking the countryside, with a history of worship going back more than two thousand years. Five main caves contain over a hundred and fifty Buddha statues, with ceilings and walls painted in detailed murals.",
        "Between monuments, explore the countryside by bicycle on quiet village roads past paddy fields, lotus ponds and small temples — with Sigiriya Rock appearing on the horizon between the trees.",
      ],
      note: "Allow 1.5 to 2 hours at Dambulla. Cover shoulders and knees, and remove shoes and hats before entering the shrines.",
      imgSrc: media.mihinthale,
    },
    {
      title: "Anuradhapura — Journey Through An Ancient Kingdom",
      paragraphs: [
        "Anuradhapura was the capital of Sri Lanka for well over a thousand years and is one of the oldest continuously inhabited cities in the world. A UNESCO World Heritage Site, it remains the spiritual heart of Sri Lankan Buddhism, with enormous stupas, sacred trees, monasteries, ponds and reservoirs.",
        "The city is still a living place of pilgrimage. You will often see devotees dressed in white offering flowers and lighting oil lamps, so a visit combines history with a real sense of living faith.",
      ],
      imgSrc: media.anuradhapura,
    },
    {
      title: "Sacred Sites Of Anuradhapura",
      paragraphs: [
        "Ruwanwelisaya, built by King Dutugemunu in the 2nd century BC, is among the most revered monuments in the country — visit at dusk when oil lamps and chanting create a peaceful scene.",
        "Sri Maha Bodhi is said to have grown from a cutting of the tree under which the Buddha attained enlightenment. It is considered the oldest historically documented tree planted by humans.",
        "Beyond the main shrines, explore Abhayagiri Dagoba, Isurumuniya Temple beside its lotus pond, Jetavanaramaya — once among the tallest ancient monuments in the world — and the Twin Ponds and Samadhi Buddha with a local guide.",
      ],
      note: "Allow a half day to a full day. White or light clothing is recommended at sacred sites. Remove shoes and hats, and cover shoulders and knees.",
    },
    {
      title: "Polonnaruwa — Explore The Medieval Kingdom",
      paragraphs: [
        "Polonnaruwa became the capital after Anuradhapura and reached its golden age in the 12th century under King Parakramabahu I. This UNESCO World Heritage Site is wonderfully well preserved and compact, with palaces, temples, statues and a vast reservoir system set among shady trees and open grassy areas.",
        "Because the ruins are close together and the roads are quiet, Polonnaruwa is one of the best ancient cities in Asia to explore by bicycle.",
      ],
      imgSrc: media.polonnaruwa.vatadage,
    },
    {
      title: "Highlights Of Polonnaruwa",
      paragraphs: [
        "Cycle between the main monuments on flat, shaded paths. Start at the Quadrangle — home to the Vatadage, Hatadage, Atadage and Thuparama — then pause at the circular Vatadage, one of the finest pieces of ancient architecture in Sri Lanka.",
        "At Gal Vihara, four huge Buddha images are carved into a granite rock face: seated, standing and reclining. The reclining Buddha is about 14 metres long and widely considered among the finest rock sculptures in the country.",
        "Round out the day at Parakrama Samudra — the Sea of Parakrama — a vast man-made reservoir still irrigating farmland today, plus the Royal Palace Group, Rankoth Vehera and quieter stops such as Pabalu Vehera.",
      ],
      note: "Allow 3 to 4 hours for cycling. Start early; it gets hot by midday. Remove shoes at sacred areas.",
      imgSrc: media.polonnaruwa.buddha,
    },
    {
      title: "Kandy — The Cultural Heart Of Sri Lanka",
      paragraphs: [
        "Kandy sits among green hills around a central lake and was the last royal capital of Sri Lanka's ancient kingdoms. Its sacred city is a UNESCO World Heritage Site, and the city remains the centre of Sri Lankan Buddhism, traditional dance, music and crafts.",
        "With cool mountain air, colonial-era streets and a lively cultural scene, Kandy is the natural gateway to the hill country and an ideal base for exploring the region.",
      ],
      imgSrc: media.kandy.city,
    },
    {
      title: "What To Do In Kandy",
      paragraphs: [
        "Visit the Temple of the Sacred Tooth Relic beside Kandy Lake for daily puja ceremonies with drumming and flower offerings. End the day with a Kandyan cultural dance show — energetic drumming, colourful costumes and a fire-dancing finale.",
        "Take a slow morning at the Royal Botanical Garden in Peradeniya, climb to Bahirawakanda for panoramic views, walk Kandy Lake at golden hour, or visit a gem museum and traditional wood-carving workshop for handmade souvenirs.",
        "For a bigger outing, Ambuluwawa near Gampola offers a spiral tower climb and wide views over mountains, tea country and valleys.",
      ],
      note: "Dress modestly at temples. Check puja times and expect security checks at the Temple of the Tooth.",
      imgSrc: media.kandy.lake,
    },
  ],
  closingTitle: "Plan Your Cultural Journey",
  authorBio:
    "{author} designs Cultural Triangle journeys for TRIPL — pacing Sigiriya climbs, Anuradhapura pilgrimages, Polonnaruwa cycling and Kandy temple days so the history feels lived-in, not rushed.",
  closing: [
    "This is how TRIPL shapes a Cultural & Heritage journey: not a checklist of ruins, but a paced route through living faith, wild landscapes and the everyday life that surrounds Sri Lanka's ancient capitals.",
    "Tell us your dates and pace — a trip designer in Colombo will build your Cultural Triangle itinerary around Sigiriya, Anuradhapura, Polonnaruwa and Kandy.",
  ],
};
