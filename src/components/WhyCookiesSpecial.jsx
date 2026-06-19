import { useEffect, useRef, useState } from "react";
import { 
  FaSeedling,
  FaHome,
  FaBan,
  FaBolt,
  FaHeart
} from "react-icons/fa";

import tornPaper from "/paper.png";
const features = [
  {
    icon: <FaSeedling />,
    title: "Ingrédients premium",
    desc: "Beurre fermier, farine sélectionnée, chocolat grand cru — rien que le meilleur.",
  },
  {
    icon: <FaHome />,
    title: "Faits maison",
    desc: "Chaque fournée est préparée avec amour dans notre cuisine artisanale.",
  },
  {
    icon: <FaBan />,
    title: "Sans conservateurs",
    desc: "100% naturel, sans additifs ni conservateurs. Pur, simple, délicieux.",
  },
  {
    icon: <FaBolt />,
    title: "Livraison rapide",
    desc: "De notre four à votre porte en moins de 24h, encore tièdes si possible.",
  },
  {
    icon: <FaHeart />,
    title: "Fait avec amour",
    desc: "Chaque cookie porte l'empreinte d'une recette transmise de génération en génération.",
  },
];

// Cookie images from Unsplash (free to use)
const cookiePhotos = [
  {
    src: "./LemonCookies.png",
    alt: "Cookies chocolat",
    rotate: "-rotate-3",
  },
  {
    src: "/VelvetCookies.png",
    alt: "Cookies colorés",
    rotate: "rotate-2",
  },
  {
    src: "/lotu.png",
    alt: "Cookie croustillant",
    rotate: "-rotate-1",
  },
  {
    src: "/chocoCookie.png",
    alt: "Cookies maison",
    rotate: "rotate-3",
  },
  {
    src: "/blueberrycookie.jpg",
    alt: "Cookie vanille",
    rotate: "-rotate-2",
  },
  {
    src: "/matcha cookie.jpg",
    alt: "Cookies dorés",
    rotate: "rotate-1",
  },
];

export default function WhyCookiesSpecial() {
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setVisible(true);
      },
      { threshold: 0.15 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
  ref={sectionRef}
  className="relative w-full min-h-screen overflow-hidden bg-[#FFF0EA]"
>

  {/* ── diagonal background split ── */}
  <div
    className="absolute inset-0 z-0"
    style={{
      background:
        "linear-gradient(135deg, transparent 45%, #FADADD 45%)",
    }}
  />


  {/* ── torn paper separator ── */}
 <img
  src={tornPaper}
  alt="papier déchiré"
  className=" absolute z-10 w-[400px] top-[-40px] left-[-30px]"
/>


      <div className="relative z-20 flex flex-col lg:flex-row min-h-screen">

        {/* ═══════════════════════════════
            LEFT — diagonal photo grid
        ═══════════════════════════════ */}
        <div className="relative w-full lg:w-1/2 min-h-[420px] lg:min-h-screen flex items-center justify-center overflow-hidden">
          {/* Rotated grid wrapper */}
          <div
            className={`
              transition-all duration-1000
              ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}
            `}
            style={{ transform: "rotate(-12deg) scale(1.15)", transformOrigin: "center" }}
          >
            <div className="grid grid-cols-2 gap-4 p-4">
              {cookiePhotos.map((photo, i) => (
                <div
                  key={i}
                  className={`
                    ${photo.rotate}
                    rounded-2xl overflow-hidden shadow-xl
                    transition-transform duration-300 hover:scale-105 hover:shadow-2xl
                    ${visible ? "opacity-100" : "opacity-0"}
                  `}
                  style={{
                    transitionDelay: `${i * 100}ms`,
                    width: i % 3 === 0 ? "160px" : "130px",
                    height: i % 3 === 0 ? "160px" : "130px",
                  }}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ═══════════════════════════════
            RIGHT — text content
        ═══════════════════════════════ */}
        <div
          className={`
            relative w-full lg:w-1/2 flex flex-col justify-center
            px-8 md:px-14 py-16 lg:py-24
            transition-all duration-1000 delay-200
            ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"}
          `}
        >
          {/* Badge */}
          <span
            className="inline-block mb-4 text-xs font-semibold tracking-widest uppercase text-[#C0565A] bg-white/60 px-4 py-1 rounded-full self-start shadow-sm"
          >
            Notre promesse
          </span>

          {/* Main title with stylized "oo" → ∞ */}
          <h2
            className="font-extrabold leading-tight mb-2"
            style={{
              fontFamily: "'Georgia', serif",
              fontSize: "clamp(2rem, 5vw, 2.4rem)",
              color: "#2D1A0E",
            }}
          >
            Pourquoi nos c
            {/* Cookie symbol replacing "oo" */}
            <span className="inline-flex items-center gap-0.5 align-middle" style={{ lineHeight: 1 }}>
              <span
                title="oo"
                style={{
                  display: "inline-block",
                  width: "1em",
                  height: "1em",
                  fontSize: "0.82em",
                  background: "url('https://em-content.zobj.net/source/twitter/351/cookie_1f36a.png') center/contain no-repeat",
                  verticalAlign: "middle",
                }}
                aria-hidden="true"
              />
              <span
                style={{
                  display: "inline-block",
                  width: "1em",
                  height: "1em",
                  fontSize: "0.82em",
                  background: "url('https://em-content.zobj.net/source/twitter/351/cookie_1f36a.png') center/contain no-repeat",
                  verticalAlign: "middle",
                }}
                aria-hidden="true"
              />
            </span>
            kies sont
            <br />
            <span style={{ color: "#C0565A" }}>spéciaux&nbsp;?</span>
          </h2>

          {/* Handwritten note with highlighter */}
          <p
            className="mb-8 text-sm md:text-base"
            style={{
              fontFamily: "'Caveat', 'Segoe Script', cursive",
              color: "#9B2335",
              fontSize: "clamp(1rem, 2.5vw, 1.2rem)",
            }}
          >
            <span
              style={{
                background: "rgba(255, 182, 193, 0.45)",
                padding: "2px 6px",
                borderRadius: "3px",
                textDecoration: "underline",
                textDecorationColor: "#E07080",
                textDecorationThickness: "2px",
                textUnderlineOffset: "4px",
              }}
            >
              Faits avec passion,
            </span>{" "}
            <span
              style={{
                background: "rgba(255, 182, 193, 0.45)",
                padding: "2px 6px",
                borderRadius: "3px",
                textDecoration: "underline",
                textDecorationColor: "#E07080",
                textDecorationThickness: "2px",
                textUnderlineOffset: "4px",
              }}
            >
              dégustés avec bonheur 
            </span>
          </p>

          {/* Features list */}
          <ul className="space-y-5">
            {features.map((feat, i) => (
              <li
                key={i}
                className={`
                  flex items-start gap-4
                  transition-all duration-700
                  ${visible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-8"}
                `}
                style={{ transitionDelay: `${300 + i * 100}ms` }}
              >
                {/* Icon bubble */}
                <span
className="flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center text-xl shadow-mdtransition-all duration-300 hover:scale-110"
style={{background:"#FFF8F3",border:"2px solid #F7C5BF",color:"#C0565A"}}
>
{feat.icon}
</span>

                <div>
                <p
                className="text-[#2D1A0E] text-lg md:text-xl font-semibold tracking-wide leading-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
>
  {feat.title}
</p>

                  <p className="text-[#6B4132] text-sm md:text-base leading-snug mt-0.5">
                    {feat.desc}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {/* CTA */}
          <div className="mt-10">
            <button
              className="group relative inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-white text-base shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-105 active:scale-95"
              style={{
                background: "linear-gradient(135deg,#8B4513,#C0565A)",
                fontFamily:  "'Cormorant Garamond', serif",
              }}
            >
              <span>Découvrir nos saveurs</span>
              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>

          {/* Decorative dots */}
          <div className="absolute bottom-10 right-8 flex gap-2 opacity-30">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="rounded-full"
                style={{
                  width: `${6 + i * 2}px`,
                  height: `${6 + i * 2}px`,
                  background: "#C0565A",
                  opacity: 0.4 + i * 0.12,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Google Font: Caveat for handwriting */}
      {/* <link
        href="https://fonts.googleapis.com/css2?family=Caveat:wght@600&display=swap"
        rel="stylesheet"
      /> */}
    </section>
  );
}