import { useState } from "react";

// const products = [
//   {
//     id: 1,
//     name: "Choco Lava",
//     description: "Cookie fondant au chocolat noir intense.",
//     price: "35 MAD",
//     ingredients: "Chocolat noir, beurre, farine, œufs",
//   },
//   {
//     id: 2,
//     name: "Kinder Crunch",
//     description: "Fourré au Kinder avec cœur coulant.",
//     price: "40 MAD",
//     ingredients: "Kinder, chocolat au lait, vanille",
//   },
//   {
//     id: 3,
//     name: "Lotus Dream",
//     description: "Saveur Lotus ultra gourmande.",
//     price: "38 MAD",
//     ingredients: "Lotus, caramel, beurre salé",
//   },
//   {
//     id: 4,
//     name: "Nutella Melt",
//     description: "Cookie moelleux rempli de Nutella.",
//     price: "42 MAD",
//     ingredients: "Nutella, cacao, noisettes",
//   },
// ];

const products = [
  {
    name: "Kinder Crunch",
    price: "40 ",
    image: "/Kinder Cookies.png",
    description:
      "Cookie ultra moelleux fourré au Kinder, avec un cœur coulant et une touche chocolatée irrésistible.",
    color: "bg-[#F5D7A1]",
  },
  {
    name: "Cookies Oreo",
    price: "30",
    image: "/oreo.png",
    description:
      "Cookies moelleux aux éclats d’Oreo, alliant croquant et saveur chocolatée pour un plaisir gourmand à chaque bouchée. ",
    color: "bg-[#D9D6D0]",
  },
  {
    name: "Lemon Cookies ",
    price: "19.99",
    image: "/LemonCookies.png",
    description:
      "Un délicieux cookie moelleux aux saveurs fraîches et acidulées du citron, parfait pour une pause gourmande et rafraîchissante.",
    color: "bg-[#F7E98E]",
  },
  {
    name: "Red Velvet ",
    price: "25",
    image: "/VelvetCookies.png",
    description:
      "Un délicieux cookie au chocolat moelleux, surmonté d’une crème onctueuse au fromage frais et à la vanille pour une expérience gourmande unique.",
    color: "bg-[#E8B4B8]",
  },
];

export default function Bestsellers() {
  const [hovered, setHovered] = useState(null);

  return (
    <section className="py-28 px-6 bg-[#fffaf5]">
      <div className="max-w-7xl mx-auto">
        {/* TITLE */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-[4px] text-[#a2673f] mb-3">
            Nos bestsellers
          </p>

          <h2 className="text-5xl font-bold text-[#4b3024]">
            Les cookies préférés de nos clients 🍪
          </h2>
        </div>

         <section className="py-16 px-6">

      


      <div className="grid md:grid-cols-4 gap-10 max-w-8xl mx-auto">


        {products.map((item, index) => (

          <div
            key={index}
            className={`
              relative 
              rounded-[35px]
              pt-28
              pb-8
              px-6
              ${item.color}
              shadow-sm
              overflow-visible
            `}
          >


            {/* Image */}
            <img
              src={item.image}
              alt={item.name}
              className="
                absolute
                -top-19
                left-1/2
                -translate-x-1/2
                w-44
                h-44
                object-cover
                rounded-3xl
                rotate-[-8deg]
                shadow-xl
              
              "
            />


            {/* Price */}
            <div
              className="
              absolute
              top-5
              right-5
              bg-white
              w-16
              h-16
              rounded-full
              flex
              items-center
              justify-center
              text-sm
              font-bold
              shadow-md
              "
            >
              {item.price}MAD
            </div>



            {/* Content */}

            <h3 className="text-2xl font-bold mb-3">
              {item.name}
            </h3>


            <p className="text-sm text-gray-700 leading-relaxed mb-6">
              {item.description}
            </p>


            {/* <button
              className="
              bg-black
              text-white
              px-5
              py-2
              rounded-full
              text-sm
              hover:scale-105
              transition
              "
            >
              ORDER NOW
            </button> */}


          </div>

        ))}


      </div>

    </section>
          
      </div>
    </section>
  );
}



