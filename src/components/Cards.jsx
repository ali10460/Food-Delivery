import CardItem from "./CardItem";

import pic1 from "../assets/chicken.jpg";
import pic2 from "../assets/chicken_1.jpg";
import pic3 from "../assets/chicken_2.jpg";
import pic4 from "../assets/burger.jpg";

function Cards() {
  const cards = [
    {
      id: 1,
      text: "Sun's Out, BOGO's Out",
      text1: "Through 28/6",
      image: pic1,
    },
    {
      id: 2,
      text: "New Resturant",
      text1: "Added Daily",
      image: pic2,
    },
    {
      id: 3,
      text: "We Deliver Dessert Too",
      text1: "Testy Treats",
      image: pic3,
    },
    //   {
    //     id: 4,
    //     text: "Sun's Out, BOGO's Out",
    //     text1: "Through 28/6",
    //     image: pic4
    //   },
  ];

  return (
    <div className="max-w-6xl mx-auto py-12 p-4 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
      {cards.map((card) => (
        <CardItem key={card.id} {...card} />
      ))}
    </div>
  );
}

export default Cards;
