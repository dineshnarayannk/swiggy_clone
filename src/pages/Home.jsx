import React from 'react'
import Navbar from '../components/Navbar'
import appLogo from '../assests/title_logo.png';
import scan from '../assests/swiggy-qr.png'
import ClickSpark from '../components/ClickSpark';


function Home() {
  const Menu = [
    { name: "Briyani" ,
      image: "https://png.pngtree.com/png-vector/20240731/ourmid/pngtree-traditional-indian-mutton-biryani-png-image_13300367.png",
      link: "https://www.swiggy.com/collections/83639?collection_id=83639&search_context=biryani&tags=layout_CCS_Biryani&type=rcv2",
    },
    { name: "Idli",
      image: "https://png.pngtree.com/png-vector/20240809/ourmid/pngtree-breakfast-idli-png-image_13420814.png",
      link: "https://www.swiggy.com/collections/80440?collection_id=80440&search_context=idli&tags=layout_CCS_Idli&type=rcv2",
    },
    { name: "Parotta",
      image: "https://png.pngtree.com/png-vector/20250301/ourmid/pngtree-a-plate-of-stuffed-parathas-with-yogurt-and-pickles-on-transparent-png-image_15682989.png",
      link: "https://www.swiggy.com/collections/80477?collection_id=80477&type=rcv2",
    },
    { name: "Dosa",
      image: "https://static.vecteezy.com/system/resources/previews/047/406/256/non_2x/dosa-isolated-on-a-translucent-background-png.png",
      link: "https://www.swiggy.com/collections/80424?collection_id=80424&tags=layout_CCS_Dosa&type=rcv2",
    },
    {
      name: "Pizza",
      image: "https://png.pngtree.com/png-vector/20241211/ourmid/pngtree-authentic-italian-pizza-with-cheese-and-fresh-vegetable-toppings-png-image_14714611.png",
      link: "https://www.swiggy.com/collections/83631?collection_id=83631&search_context=pizza&tags=layout_CCS_Pizza&type=rcv2",
    },
    { name: "Burger",
      image: "https://png.pngtree.com/png-clipart/20240830/original/pngtree-burger-with-floating-ingredient-png-image_15881303.png",
      link: "https://www.swiggy.com/collections/83637?collection_id=83637&search_context=burger&tags=layout_CCS_Burger&type=rcv2",
    },
    { name: "Cake",
      image: "https://static.vecteezy.com/system/resources/thumbnails/047/842/674/small/black-forest-cake-with-chocolate-sponge-cake-cherries-and-whipped-cream-png.png",
      link: "https://www.swiggy.com/collections/83655?collection_id=83655&tags=layout_CCS_Cake&type=rcv2",
    },
    { name: "Shawarma",
      image: "https://png.pngtree.com/png-clipart/20241021/original/pngtree-crispy-shawarma-wrap-png-image_16442725.png",
      link: "https://www.swiggy.com/collections/80402?collection_id=80402&tags=layout_Shawarma_Contextual&type=rcv2",
    },
    { name: "Ice Cream",
      image: "https://png.pngtree.com/png-vector/20240611/ourmid/pngtree-a-bowl-of-ice-cream-with-chocolate-chips-on-white-background-png-image_12692354.png",
      link: "https://www.swiggy.com/collections/83640?collection_id=83640&tags=layout_CCS_IceCreams&type=rcv2",
    },
    { name: "Noodles",
      image: "https://png.pngtree.com/png-vector/20250217/ourmid/pngtree-bowl-of-noodles-with-chopsticks-png-image_15490597.png",
      link: "https://www.swiggy.com/collections/80463?collection_id=80463&type=rcv2",
    }
  ]
  const Menu1 = [
    { name: "Pancake",
      image: "https://i.pinimg.com/474x/0f/7c/b5/0f7cb596e53a51781e97ec3ce5801688.jpg",
      link: "https://www.swiggy.com/collections/80471?collection_id=80471&type=rcv2",
    },
    { name: "Vada",
      image: "https://t3.ftcdn.net/jpg/15/45/41/16/360_F_1545411613_hmdZ9D1HJSd1stF4LIIIEYunhnOlNGfl.jpg",
      link: "https://www.swiggy.com/collections/80425?collection_id=80425&type=rcv2",
    },
    { name: "Poori",
      image: "https://png.pngtree.com/png-vector/20240328/ourmid/pngtree-masala-puri-on-plate-with-transparent-background-indian-bread-macro-the-png-image_12239123.png",
      link: "https://www.swiggy.com/collections/80377?collection_id=80377&type=rcv2",
    },
    { name: "Salad",
      image: "https://png.pngtree.com/png-vector/20240712/ourmid/pngtree-food-bowl-vegetable-salad-png-image_13052209.png",
      link: "https://www.swiggy.com/collections/80394?collection_id=80394&tags=layout_CCS_Salad&type=rcv2",
    },
    { name: "Samosa",
      image: "https://png.pngtree.com/png-vector/20240820/ourmid/pngtree-delicious-samosa-on-transparent-background-png-image_13554870.png",
      link: "https://www.swiggy.com/collections/80396?collection_id=80396&type=rcv2",
    },
    { name: "Pasta",
      image: "https://png.pngtree.com/png-clipart/20250516/original/pngtree-bowl-of-tricolor-pasta-with-vegetables-and-basil-for-italian-food-png-image_21001498.png",
      link: "https://www.swiggy.com/collections/80479?collection_id=80479&type=rcv2",
    },
    { name: "Tea",
      image: "https://png.pngtree.com/png-vector/20231015/ourmid/pngtree-brown-tea-cup-png-image_10163180.png",
      link: "https://www.swiggy.com/collections/80406?collection_id=80406&tags=layout_CCS_Tea&type=rcv2",
    },
    { name: "Omelette",
      image: "https://static.vecteezy.com/system/resources/thumbnails/042/167/811/small/ai-generated-3d-rendering-of-a-omelet-egg-in-a-plate-on-transparent-background-ai-generated-free-png.png",
      link: "https://www.swiggy.com/collections/80467?collection_id=80467&type=rcv2",
    },
    { name: "Shake",
      image: "https://png.pngtree.com/png-vector/20240705/ourmid/pngtree-delicious-creamy-chocolate-shake-with-vanilla-ice-cream-png-image_12960609.png",
      link: "https://www.swiggy.com/collections/83673?collection_id=83673&tags=layout_CCS_Shakes&type=rcv2",
    },
    { name: "Juice",
      image: "https://static.vecteezy.com/system/resources/previews/046/613/425/non_2x/fresh-orange-juice-in-a-glass-on-transparent-background-free-png.png",
      link: "https://www.swiggy.com/collections/80445?collection_id=80445&tags=layout_Juices_Contextual&type=rcv2",
    }
  ]
  const Instamart = [
    { name: "Fresh Vegetables",
      image: "https://png.pngtree.com/png-clipart/20241016/original/pngtree-fruit-and-vegetable-png-image_16343587.png",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Fresh%20Vegetables",
    },
    { name: "Fresh Fruits",
      image: "https://png.pngtree.com/png-clipart/20240804/original/pngtree-big-group-of-different-fruit-png-image_15699815.png",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Fresh%20Fruits",
    },
    { name: "Dairy, Bread and Eggs",
      image: "https://cdn.grofers.com/da/cms-assets/cms/product/43be0ca2-ed5a-458d-a098-8cb42f32f5f2.jpg",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Dairy,%20Bread%20and%20Eggs",
    },
    { name: "Rice, Atta and Dals",
      image: "https://img.thecdn.in/344986/cat/1705405028411_350633_cat.png?format=webp",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Rice,%20Atta%20and%20Dals",
    },
    { name: "Masalas and Dry Fruits",
      image: "https://www.bbassets.com/media/uploads/p/l/40235864_1-don-monte-american-mix-dry-fruits-vitamins-minerals-fibre-rich-assorted-healthy-nuts.jpg",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Masalas%20and%20Dry%20Fruits",
    },
    { name: "Oils and Ghee",
      image: "https://honeyandspice.in/cdn/shop/files/1_116_11zon.jpg?v=1729593328&width=480",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Oils%20and%20Ghee",
    },
    { name: "Munchies",
      image: "https://m.media-amazon.com/images/I/817tDCgQIrL._AC_UF894,1000_QL80_.jpg",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Munchies",
    },
    { name: "Sweet Tooth",
      image: "https://cdn.grofers.com/da/cms-assets/cms/product/dfeb7eb2-ce43-4ae2-baed-5fe7381aff31.jpg",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Sweet%20Tooth",
    },
    { name: "Cold Drinks and Juices",
      image: "https://wallpapers.com/images/hd/assorted-soft-drinks-collection-0bssdibxr7paa77c.png",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Cold%20Drinks%20and%20Juices",
    },
    { name: "Biscuits and Cakes",
      image: "https://wallpapers.com/images/hd/parle-g-biscuit-package-image-799r7hyaqisfw41i.jpg",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Biscuits%20and%20Cakes",
    },
    { name: "Meat and Seafood",
      image: "https://static.vecteezy.com/system/resources/previews/059/251/201/non_2x/a-vibrant-seafood-and-meat-platter-featuring-fresh-shrimp-fish-and-premium-cuts-on-a-backdrop-dish-containing-both-seafood-and-meat-top-view-isolated-on-transparent-background-free-png.png",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Meat%20and%20Seafood",
    },
    { name: "Cleaning Essentails",
      image: "https://www.harpic.co.in/static/874c2469d414531d49897406c8c3d85f/68d56/Harpic_-_IN_-_en-IN-7._500_orange_new_fragrance.png",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Cleaning%20Essentials",
    },
    { name: "Pharma and Hygiene",
      image: "https://5.imimg.com/data5/ECOM/Default/2023/8/338338093/AK/PG/WZ/42239568/1686645560780-blob-500x500.jpeg",
      link: "https://www.swiggy.com/instamart/category-listing?categoryName=Pharma%20and%20Hygiene",
    }
  ]
    return (
      <ClickSpark
        sparkColor='#fff'
        sparkSize={10}
        sparkRadius={15}
        sparkCount={8}
        duration={400}
      >
        
        <div>
          <Navbar />
            <h1 className=' text-2xl font-bold p-5 ml-20 pt-16'>Order our best food options</h1>
          <div className='overflow-x-scroll scrollbar-hide ml-24 mr-40 '>
            <div className='flex text-center p-4 gap-8 scroll-smooth'>
              {Menu.map((item) => (
                <div 
                  key={item.name} 
                  className='flex flex-col items-center flex-shrink-0 w-[120px] h-[180px] justify-between'
                >
                  <a href={item.link}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className='w-full h-[130px] object-contain rounded hover:scale-125 transition bg-white' 
                    />
                  </a>
                  <h1 className='text-lg font-medium mt-2'>{item.name}</h1>
                </div>
              ))}
            </div>
            <div className='flex text-center p-4 gap-8 scroll-smooth '>
              {Menu1.map((item) => (
                <div 
                  key={item.name} 
                  className='flex flex-col items-center flex-shrink-0 w-[120px] h-[180px] justify-between'
                >
                  <a href={item.link}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      className='w-full h-[130px] object-contain rounded hover:scale-125 transition bg-white' 
                    />
                  </a>
                  <h1 className='text-lg font-medium mt-2'>{item.name}</h1>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h1 className=' text-2xl font-bold p-5 ml-20 pt-16'>Shop groceries on Instamart </h1>
            <div className='overflow-x-scroll scrollbar-hide ml-24 mr-40 pt-4'>
              <div className='flex text-center p-4 gap-8 scroll-smooth'>
                {Instamart.map((item) => (
                  <div 
                    key={item.name} 
                    className='flex flex-col items-center flex-shrink-0 w-[120px] h-[180px] justify-between'
                  >
                    <a href={item.link}>
                      <img 
                        src={item.image} 
                        alt={item.name} 
                        className='w-full h-[130px] object-contain border-2  rounded hover:scale-125 transition bg-white' 
                      />
                    </a>
                    <h1 className='text-lg font-medium mt-2'>{item.name}</h1>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="bg-[#1C1C1E] text-white p-3 md:p-12 flex flex-col md:flex-row items-center justify-between">
          {/* Left Section: Text and Logo */}
            <div className="md:w-1/2 space-y-4">
              <div className='flex gap-2'>
                <img src={appLogo} alt="Swiggy Logo" className="w-8 rounded" />
                <h4 className='mt-2 text-[#FF5F15] font-extrabold'>Swiggy</h4>
              </div> 
              <h2 className="text-2xl md:text-4xl font-bold">Get the Swiggy App now!</h2>
              <p className="text-lg text-gray-300">
                For best offers and discounts curated specially for you...
              </p>
            </div>

            {/* Right Section: QR Code in Phone */}
            <div className="md:w-1/2 mt-16 md:mt-0 flex flex-col items-center">
              <div className="bg-white rounded-xl shadow-lg w-auto flex items-center justify-center">
                <img src={scan} alt="QR Code" className="w-[500px] h-auto" />
              </div>
              {/* <p className="text-red-500 mt-4 text-sm font-semibold">Scan to download</p> */}
            </div>
          </div>
        </div>
      </ClickSpark>
    )
}
 export default Home
