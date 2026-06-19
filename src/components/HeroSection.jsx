// src/components/HeroSection.jsx

import cookies from "../data/cookies";
import CookieSlide from "./CookieSlide";

export default function HeroSection() {
  return (
    <section className="h-screen overflow-x-auto overflow-y-hidden snap-x snap-mandatory flex scroll-smooth">

      {cookies.map((cookie) => (
        <div
          key={cookie.id}
          className="min-w-full h-screen snap-start flex-shrink-0"
        >
          <CookieSlide cookie={cookie} />
        </div>
      ))}

    </section>
  );
}