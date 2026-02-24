import React from 'react'
import logo from '../assests/logo.png'
import { ArrowRight } from 'lucide-react';

function Navbar() {
  const handleclick = () => {
    window.open("https://www.swiggy.com/search","_self");
  };
  const cards = [
    {
      title: "FOOD DELIVERY",
      subtitle: "FROM RESTAURANTS",
      offer: "UPTO 60% OFF",
      image: "https://thumbs.dreamstime.com/b/traditional-italian-breakfast-muesli-yogurt-isolated-white-transparent-background-plate-close-up-side-view-high-quality-335621215.jpg", // replace with your image path
      link: "https://www.swiggy.com/restaurants"
    },
    {
      title: "INSTAMART",
      subtitle: "INSTANT GROCERY",
      offer: "UPTO 60% OFF",
      image: "https://static.vecteezy.com/system/resources/previews/050/595/535/non_2x/shopping-basket-with-variety-of-grocery-products-isolate-on-transparency-background-png.png  ",
      link: "https://www.swiggy.com/instamart?entryId=1234&entryName=mainTileEntry4&v=1"
    },
    {
      title: "DINEOUT",
      subtitle: "EAT OUT & SAVE MORE",
      offer: "UPTO 50% OFF",
      image: "https://png.pngtree.com/png-clipart/20240308/original/pngtree-tableware-white-plates-with-spoons-and-forks-nicely-prepared-at-hotel-png-image_14543253.png",
      link: "https://www.swiggy.com/dineout"
    },
  ];

  return (
    <>
      <div className='bg-[#FF5F15] text-white'>
        <div className='flex font-bold'>
          <img src={logo} className='w-auto h-14 ml-3 mt-6 rounded-xl p-2' />
          <div className='p-6 flex gap-16'>
            <h2 className='ml-[-30px] p-3 text-2xl'>Swiggy</h2>
            <ul className='flex gap-10 ml-80 pt-5'>
              <li><a href="https://www.swiggy.com/corporate/" target='_blank'>Swiggy Corporate</a></li>
              <li><a href="https://partner.swiggy.com/login#/swiggy" target='_blank'>Partner with us</a></li>
            </ul>
            <button className='gap-10 border-2 rounded-2xl border-white px-4 py-2'>Get the App ↗</button>
            <button className='border-2 rounded-xl border-white px-6 py-2 bg-black text-white'>Sign in</button>
          </div>
        </div>
        <h1 className='text-center font-bold text-5xl mt-20'>Order food & groceries. Discover </h1>
        <h1 className='text-center font-bold text-5xl '>best restaurants. Swiggy it!</h1>
        <div className="flex gap-6 mt-10">
          <input
            placeholder=" Enter your delivery location"
            className="border-2 border-black p-4 rounded-xl w-60 ml-80"
          />
          <input
            type="text"
            placeholder=" Search for restaurant, item or more "
            className="border-2 border-black p-4 rounded-xl w-96"
            onClick={handleclick}
            readOnly
          />
        </div>
        <div className="flex justify-center gap-6 mt-10 py-10">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-3xl border-2 p-6 w-64 shadow-md hover:scale-105 transition-transform duration-300 relative"
          ><a href={card.link}>
            {/* Text */}
            <h2 className="text-lg font-bold text-gray-800">{card.title}</h2>
            <p className="text-sm text-gray-500">{card.subtitle}</p>

            {/* Offer badge */}
            <div className="bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-md inline-block mt-3">
              {card.offer}
            </div>

            {/* Image */}
            <img
              src={card.image}
              alt={card.title}
              className="w-32 mx-auto mt-4"
            />
            {/* Arrow icon */}
            <div className="absolute bottom-4 right-4 bg-orange-500 rounded-full p-2 cursor-pointer">
              <ArrowRight className="text-white w-4 h-4" />
            </div></a>
          </div>
        ))}
        </div>
      </div>
    </>
  )
}

export default Navbar

