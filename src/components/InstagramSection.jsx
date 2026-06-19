import React from "react";

function InstagramSection() {
  return (
    <section className="bg-[#f0e1c9] py-24 overflow-hidden relative">

      <div className="
      max-w-7xl mx-auto px-6
      relative min-h-[650px]
      flex items-center justify-center
      ">


        {/* BOX LEFT TOP */}
        <img
          src="/logo cookie.png"
          alt="box cookies"
          className="
          absolute
          right-30
          top-[420px]
          w-75
          object-contain
          "
        />



        {/* BOX LEFT BOTTOM */}
        <img
          src="/boxcookie.png"
          alt="box cookies"
          className="
          absolute
          left-[-100px]
          bottom-[-60px]
          w-125
          object-contain
          rotate-20
          "
        />



        {/* CENTER INSTAGRAM */}
        <div className="
        flex flex-col items-center justify-center text-center
        bg-white/40 
        backdrop-blur-md 
        rounded-3xl 
        px-19 
        py-12 
        shadow-lg
        z-10
        max-w-lg        ">


          <p className="
          uppercase 
          tracking-[4px] 
          text-sm 
          text-[#8b5e3c]
          ">
            Follow us
          </p>


          <h2 className="
          text-4xl 
          font-bold 
          text-[#4b2e20] 
          mt-3
          ">
            @SweetBites.cookies
          </h2>


          <p className="
          mt-4 
          text-[#6b4a35] 
          max-w-xs
          ">
            Découvrez nos cookies faits avec amour 
            et nos nouveautés gourmandes.
          </p>


          <a
           href="https://www.instagram.com/"
  target="_blank"
  rel="noopener noreferrer"
          className="
          mt-6 
          px-8 
          py-3 
          rounded-full
          bg-[#8b5e3c] 
          text-white
          hover:scale-105
          transition
          
          "
          
          >
            Voir Instagram →
          </a>


        </div>




        {/* BOX RIGHT TOP */}
        <img
          src="/Premium .png"
          alt="box cookies"
          className="
          absolute
          right-[-130px]
          top-[-90px]
          w-130
          object-contain
          "
        />



        {/* PAPER TORN RIGHT BOTTOM */}
        <img
          src="/paper1.png"
          alt="paper decoration"
          className="
          absolute
          right-[-130px]
          top-[350px] 
          w-72
          object-contain
          "
        />



      </div>

    </section>
  );
}

export default InstagramSection;