
const CardItem = ({id, text, text1,image}) => {
  return (
    <div className='relative rounded-xl' >
        {/* Overlay */}
        <div className='absolute w-full h-full bg-black/45 text-white rounded-xl' >
            <p className='font-bold text-2xl px-2 pt-4'>{text}</p>
            <p className='px-3'>{text1}</p>
            <button className='border bg-white text-black mx-2 absolute bottom-3'>Order Now</button>
        </div>
        <img className='max-h-40 md:max-h-50 w-full object-cover rounded-xl' src={image} alt="/" />
    </div>
  )
}

export default CardItem