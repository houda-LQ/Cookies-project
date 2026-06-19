import React from "react";
import { 
  FaInstagram, 
  FaMapMarkerAlt, 
  FaPhoneAlt
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-[#4b2e20] text-[#f0e1c9] py-12">

      <div className="
      max-w-7xl mx-auto px-6
      grid grid-cols-1 md:grid-cols-3
      gap-10
      ">


        {/* BRAND */}
        <div>

          <h2 className="
          text-3xl 
          font-bold
          ">
            SweetBites
          </h2>

          <p className="
          mt-4 
          text-sm 
          text-[#e8d4b8]
          max-w-xs
          ">
            Des cookies faits avec amour,
            des saveurs uniques pour chaque moment gourmand.
          </p>

        </div>




        {/* LINKS */}
        <div>

          <h3 className="
          font-semibold 
          text-xl
          mb-4
          ">
            Navigation
          </h3>

          <ul className="space-y-3">

            <li>
              <a href="#">
                Accueil
              </a>
            </li>

            <li>
              <a href="#">
                Nos cookies
              </a>
            </li>

            <li>
              <a href="#">
                Instagram
              </a>
            </li>

          </ul>

        </div>




        {/* CONTACT */}
        <div>

          <h3 className="
          font-semibold
          text-xl
          mb-4
          ">
            Contact
          </h3>


           <p className="flex items-center gap-3">
              <FaMapMarkerAlt />
              Casablanca, Maroc
            </p>


            <p className="flex items-center gap-3">
              <FaPhoneAlt />
              +212 6 XX XX XX XX
            </p>

          


        </div>


      </div>




      <div className="
      border-t
      border-[#80604a]
      mt-10
      pt-6
      text-center
      text-sm
      ">

        © 2026 SweetBites. Tous droits réservés.

      </div>


    </footer>
  );
}

export default Footer;