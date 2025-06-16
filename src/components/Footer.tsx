import { Link } from "react-router-dom";
import { useState } from "react";
import EmailSubmit from "../components/EmailSubmit";


export const Footer = () => {

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
    <footer className="w-full pt-12 pb-6  border-t border-gray-200 bg-gray-900">
      <div className="container mx-auto px-6 lg:px-4" >
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-6">
          {/* Logo Section - Centered on mobile */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 mb-4 lg:mb-0 flex flex-col items-center md:items-start">
            <Link to="/" className="inline-block">
              <svg
                className="w-32 sm:w-36 lg:w-40"
                viewBox="0 0 974.14172 251.672"
                fill="none"
                version="1.1"
                id="svg7"
              >
                <defs id="defs7" />
                <path
                  d="m 59.9547,78.349 c -3.286,0 -5.476,0.638 -6.571,1.916 -0.912,1.095 -1.369,3.194 -1.369,6.297 v 29.292 h 77.75 v 43.529 h -77.75 v 67.072 H 2.8686524e-7 V 68.493 C 2.8686524e-7,57.178 2.2814003,48.782 6.8441003,43.307 11.4069,37.649 19.6198,34.82 31.4829,34.82 h 110.0528 v 43.529 z"
                  fill="#fff"
                  id="path1"
                />
                <path
                  d="m 217.5277,78.349 c -3.285,0 -5.475,0.638 -6.57,1.916 -0.913,1.095 -1.369,3.194 -1.369,6.297 v 22.175 h 79.118 v 43.802 h -79.118 v 22.175 c 0,3.102 0.456,5.292 1.369,6.57 1.095,1.095 3.285,1.643 6.57,1.643 h 84.867 v 43.528 h -113.338 c -11.863,0 -20.076,-2.738 -24.639,-8.213 -4.563,-5.658 -6.844,-14.053 -6.844,-25.186 V 68.493 c 0,-11.315 2.281,-19.711 6.844,-25.186 4.563,-5.658 12.776,-8.487 24.639,-8.487 h 113.338 v 43.529 z"
                  fill="#fff"
                  id="path2"
                />
                <path
                  d="m 379.8987,78.349 c -3.285,0 -5.475,0.638 -6.57,1.916 -0.913,1.095 -1.369,3.194 -1.369,6.297 v 22.175 h 79.118 v 43.802 h -79.118 v 22.175 c 0,3.102 0.456,5.292 1.369,6.57 1.095,1.095 3.285,1.643 6.57,1.643 h 84.867 v 43.528 h -113.338 c -11.863,0 -20.076,-2.738 -24.639,-8.213 -4.563,-5.658 -6.844,-14.053 -6.844,-25.186 V 68.493 c 0,-11.315 2.281,-19.711 6.844,-25.186 4.563,-5.658 12.776,-8.487 24.639,-8.487 h 113.338 v 43.529 z"
                  fill="#fff"
                  id="path3"
                />
                <path
                  d="m 826.7397,25.851 v 191.635 h -51.468 V 185.73 h -63.24 l -12.866,31.756 h -55.301 l 57.764,-139.619 c 4.381,-10.586 8.578,-19.255 12.594,-26.008 4.197,-6.753 8.943,-12.046 14.235,-15.878 5.293,-3.833 11.59,-6.479 18.89,-7.939 7.483,-1.461 16.791,-2.191 27.924,-2.191 z m -51.468,43.803 c -6.023,0.912 -11.498,4.289 -16.426,10.129 -4.745,5.84 -9.582,14.783 -14.509,26.829 l -14.51,35.589 h 45.445 z"
                  fill="#fff"
                  id="path4"
                />
                <path
                  d="m 974.1417,173.958 v 43.528 h -99.655 c -11.863,0 -20.076,-2.737 -24.639,-8.213 -4.562,-5.657 -6.844,-14.053 -6.844,-25.186 V 25.851 h 52.015 v 139.894 c 0,3.103 0.457,5.293 1.369,6.57 1.095,1.095 3.285,1.643 6.571,1.643 z"
                  fill="#fff"
                  id="path5"
                />
                <path
                  d="m 621.7487,181.091 -45.601,50.607 c -11.457,12.714 -27.772,19.974 -44.886,19.974 h -44.731 c -10.774,0 -16.456,-12.765 -9.242,-20.77 l 94.673,-105.064 35.799,19.628 z"
                  fill="#fff"
                  id="path6"
                />
                <path
                  d="M 655.4287,143.712 621.7477,181.09 571.9607,125.837 477.2857,20.77 C 470.0737,12.765 475.7557,0 486.5297,0 h 44.727 c 17.115,0 33.43,7.259 44.886,19.973 l 79.286,87.989 c 9.155,10.157 9.155,25.592 0,35.75 z"
                  fill="#fff"
                  id="path7"
                />
              </svg>
            </Link>
          </div>

          {/* Company Section */}
          {/* <div className="col-span-1 text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-white">Company</h3>
            <ul className="space-y-2">
              <li>
                <Link 
                  to="/about" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link 
                  to="/career" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Career
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Contact Us
                </Link>
              </li>
            </ul>
          </div> */}

          {/* Product Section */}
          <div className="col-span-1 text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-white">Product</h3>
            <ul className="space-y-2">
              <li>
                {/* <Link
                  to="/login"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                    onClick={() => setIsEmailModalOpen(true)}
                >
                  Login
                </Link> */}
                <button
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  onClick={() => setIsEmailModalOpen(true)}
                >
                  Login
                </button>
              </li>
              <li>
                {/* <Link
                  to="/register"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Register
                </Link> */}
                <button
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  onClick={() => setIsEmailModalOpen(true)}
                >
                  Register
                </button>
              </li>
              <li>
                <Link
                  to="/pricing"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Pricing
                </Link>
              </li>
              <li>
                {/* <Link
                  to="/support"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Support
                </Link> */}
                <button
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                  onClick={() => setIsEmailModalOpen(true)}
                >
                  Support
                </button>
              </li>
            </ul>
          </div>

          {/* Legal Section */}
          <div className="col-span-1 text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-white">Legal</h3>
            <ul className="space-y-2">
              <li>
                <Link
                  to="/legal/terms"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/privacy"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/legal/refund"
                  className="text-gray-300 hover:text-white transition-colors duration-200 text-sm"
                >
                  Refund Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Section */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1 text-center md:text-left">
            <h3 className="text-lg font-semibold mb-4 text-white">Connect With Us</h3>
            <div className="space-y-3">
              <div className="text-gray-300 text-sm leading-relaxed">
                681/1a street number 12b<br />
                Ashok Vihar Gurgaon, India 122001
              </div>
              <a
                href="mailto:connect@feedal.io"
                className="text-gray-300 hover:text-white transition-colors duration-200 text-sm block"
              >
                connect@feedal.io
              </a>
              <div className="flex items-center justify-center md:justify-start pt-2">
                <a
                  href="https://linkedin.com/company/feedal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity duration-200"
                >
                  <img
                    src="./linkedin.png"
                    alt="LinkedIn"
                    className="w-6 h-6"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-12 pt-6 border-t border-gray-700 text-center">
          <p className="text-sm text-gray-400">
            © 2025 GAPA SOFTWARE PRIVATE LIMITED. All Rights Reserved
          </p>
        </div>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />

    </footer>
  );
};