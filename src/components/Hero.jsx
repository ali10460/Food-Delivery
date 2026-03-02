
function Hero() {
  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="max-h-125 relative">
        {/* Overlay */}
        <div className="absolute w-full h-full text-gray-200 flex flex-col justify-center bg-black/45 px-10">
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold">
            The <span className="text-amber-500">Best</span>
          </h1>
          <h1 className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-bold">
            <span className="text-amber-500">Foods</span> Delivered
          </h1>
        </div>
        <img
          className="w-full max-h-125 object-cover"
          src="https://images.pexels.com/photos/1639562/pexels-photo-1639562.jpeg"
          alt="/"
        />
      </div>
    </div>
  );
}

export default Hero;
