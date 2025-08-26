import React from "react";

// 1. Import local images
import card1 from "../assets/spiderman.jpg";
import card2 from "../assets/spiderman.jpg";
import card3 from "../assets/spiderman.jpg";
import card4 from "../assets/spiderman.jpg";
import card5 from "../assets/spiderman.jpg";
import card6 from "../assets/spiderman.jpg";

// 2. Define card type
interface Card {
  id: number;
  title: string;
  description: string;
  image: string;
}

// 3. The component
const ReplicaCards: React.FC = () => {
  // 4. Card data (using local images)
  const cards: Card[] = [
    {
      id: 1,
      title: "First Card",
      description: "This is the first replica card.",
      image: card1,
    },
    {
      id: 2,
      title: "Second Card",
      description: "Another replica card example.",
      image: card2,
    },
    {
      id: 4,
      title: "Third Card",
      description: "Yet another replica card.",
      image: card3,
    },
        {
      id: 5,
      title: "Third Card",
      description: "Yet another replica card.",
      image: card3,
    },
        {
      id: 6,
      title: "Third Card",
      description: "Yet another replica card.",
      image: card3,
    },
  ];

  return (
    <div className="h-80 bg-gray-100 flex flex-wrap gap-6   p-10">
      {cards.map((card) => (
        <div
          key={card.id}
          className="bg-white shadow-lg rounded-xl p-4 w-64 hover:scale-105 transition-transform"
        >
          <img
            src={card.image}
            alt={card.title}
            className="w-full h-40 object-cover rounded-lg"
          />
          <h2 className="text-lg font-bold mt-2">{card.title}</h2>
          <p className="text-gray-600 text-sm">{card.description}</p>
        </div>
      ))}
    </div>
  );
};

export default ReplicaCards;
