import CardItem from "./CardItem";

function Cards() {
  const cards = [
    {
      id: 1,
      text: "Sun's Out, BOGO's Out",
      text1: "Through 28/6",
      image:
        "https://images.pexels.com/photos/2673353/pexels-photo-2673353.jpeg",
    },
    {
      id: 2,
      text: "New Resturant",
      text1: "Added Daily",
      image:
        "https://images.pexels.com/photos/1352270/pexels-photo-1352270.jpeg",
    },
    {
      id: 3,
      text: "We Deliver Dessert Too",
      text1: "Testy Treats",
      image:
        "https://images.pexels.com/photos/12916879/pexels-photo-12916879.jpeg",
    },
      {
        id: 4,
        text: "Sun's Out, BOGO's Out",
        text1: "Through 28/6",
        image: "https://images.pexels.com/photos/60616/fried-chicken-chicken-fried-crunchy-60616.jpeg"
      },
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
