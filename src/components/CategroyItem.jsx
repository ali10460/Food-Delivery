function CategoryItem({ name, image }) {
  return (
    <div className="bg-gray-100 rounded-lg p-4 flex justify-between items-center ">
      <h2 className="font-bold sm:text-xl">{name}</h2>
      <img className="w-20 bg-transparent" src={image} alt={name} />
    </div>
  );
}

export default CategoryItem;
