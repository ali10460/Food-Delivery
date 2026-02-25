function FoodItem({ name, category, image, price }) {
    return ( 
        <div className="shadow-lg rounded-lg hover:scale-105 duration-300">
            <img src={image} alt={name} className="w-full h-36 object-cover rounded-t-lg"/>
            <div className="flex justify-between px-2 py-4 font-bold">
                <p>{name}</p>
                <p><span className="bg-orange-600 text-white p-1 rounded-full">{price}</span></p>
            </div>
        </div>
     );
}

export default FoodItem;