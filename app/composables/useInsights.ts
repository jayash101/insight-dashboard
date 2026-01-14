import type { Insight } from "~/types/insights.type";

export const useInsights = () => {
  const insights = ref<Insight[]>([
    {
      id: 1,
      title: "Monogatari Watch Order",
      description:
        "Reminder: Watch Kizumonogatari movies after Bakemonogatari but before Nisemonogatari for the best chronological flow.",
      type: "note",
      createdAt: Date.now().toString(),
    },

    {
      id: 2,
      title: "Ghibli Background Art Study",
      description:
        "https://www.ghibli.jp/works/chihiro/#gbp - Reference for watercolor textures and environmental storytelling.",
      type: "link",
      createdAt: (Date.now() + 86400000).toString(),
    },

    {
      id: 3,
      title: "Cyberpunk Ronin Concept",
      description:
        "An idea for a short story: A disgraced samurai in a Neo-Tokyo setting who uses a digital blade to 'delete' rogue AI programs.",
      type: "idea",
      createdAt: Date.now().toString(),
    },

    {
      id: 4,
      title: "Tanjiro Cosplay Supplies",
      description:
        "Need to buy: Green/black checkered fabric, EVA foam for the Nichirin sword, and burgundy hair dye.",
      type: "note",
      createdAt: (Date.now() + 44312000).toString(),
    },

    {
      id: 5,
      title: "Magic System Overhaul",
      description:
        "What if the power system was based on 'Nen' but fueled by the user's memories instead of life energy? (High stakes/emotional weight).",
      type: "idea",
      createdAt: (Date.now() + 300000).toString(),
    },
  ]);

  return { insights };
};
