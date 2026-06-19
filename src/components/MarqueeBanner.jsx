import { FaCookieBite, FaTruck, FaLeaf, FaStar } from "react-icons/fa";

export default function MarqueeBanner() {

  const items = [
    {
      text: "Fait maison",
      icon: <FaCookieBite />
    },
    {
      text: "Sans conservateurs",
      icon: <FaLeaf />
    },
    {
      text: "Livraison J+1",
      icon: <FaTruck />
    },
    {
      text: "Cookies artisanaux",
      icon: <FaCookieBite />
    },
    {
      text: "Premium chocolate",
      icon: <FaStar />
    },
    {
      text: "Fresh baked daily",
      icon: <FaCookieBite />
    },
  ];


  return (

    <section className="
    relative 
    overflow-hidden
    bg-gradient-to-r 
    from-[#3f261b]
    via-[#8b5e3c]
    to-[#3f261b]
    py-5
    border-y
    border-white/20
    ">


      {/* glow */}
      <div className="
      absolute 
      inset-0
      bg-gradient-to-r
      from-transparent
      via-white/10
      to-transparent
      blur-3xl
      ">
      </div>



      <div className="
      relative
      flex
      w-max
      animate-marquee
      ">


        {[...Array(2)].map((_, i)=>(

          <div
          key={i}
          className="
          flex
          items-center
          gap-5
          px-5
          "
          >


            {items.map((item,index)=>(


              <div
              key={index}
              className="
              group
              flex
              items-center
              gap-3
              px-6
              py-3
              rounded-full

              bg-white/10
              backdrop-blur-lg

              border
              border-white/20

              text-white

              shadow-lg

              hover:bg-white/20

              hover:-translate-y-1

              transition-all
              duration-300
              "
              >


                <span className="
                text-[#ffd58a]
                text-lg
                group-hover:rotate-12
                transition
                ">
                  {item.icon}
                </span>


                <span className="
                text-sm
                md:text-base
                font-medium
                tracking-wide
                ">
                  {item.text}
                </span>


              </div>


            ))}


          </div>


        ))}


      </div>


    </section>

  );
}