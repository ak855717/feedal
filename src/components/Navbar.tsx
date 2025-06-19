// import { Link } from "react-router-dom";
import { Button } from "./ui/button.tsx";
import { useState } from "react";
import EmailSubmit from "./EmailSubmit";


export const Navbar = () => {
  const navItems = ["Features", "Blog", "Pricing", "Connect"];
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);

  return (
    <>
      <header className="w-full h-20 bg-white border-b border-[#f9f9f9] sticky top-0 z-50 flex items-center justify-between px-6 md:px-24">
        {/* Logo */}
        <div className="relative w-[141px] h-[33px] z-[200]">
          <div className="relative">
            <a href="/" onClick={() => setIsMobileMenuOpen(false)}>
              {/* <img className="absolute" alt="Group" src="/full-logo.png" /> */}

              <svg
                width="150"

                viewBox="0 0 974.14172 251.672"
                fill="none"
                version="1.1"
                id="svg7"
              >
                <defs
                  id="defs7" />
                <path
                  d="m 59.9547,78.349 c -3.286,0 -5.476,0.638 -6.571,1.916 -0.912,1.095 -1.369,3.194 -1.369,6.297 v 29.292 h 77.75 v 43.529 h -77.75 v 67.072 H 2.8686524e-7 V 68.493 C 2.8686524e-7,57.178 2.2814003,48.782 6.8441003,43.307 11.4069,37.649 19.6198,34.82 31.4829,34.82 h 110.0528 v 43.529 z"
                  fill="#5046e3"
                  id="path1" />
                <path
                  d="m 217.5277,78.349 c -3.285,0 -5.475,0.638 -6.57,1.916 -0.913,1.095 -1.369,3.194 -1.369,6.297 v 22.175 h 79.118 v 43.802 h -79.118 v 22.175 c 0,3.102 0.456,5.292 1.369,6.57 1.095,1.095 3.285,1.643 6.57,1.643 h 84.867 v 43.528 h -113.338 c -11.863,0 -20.076,-2.738 -24.639,-8.213 -4.563,-5.658 -6.844,-14.053 -6.844,-25.186 V 68.493 c 0,-11.315 2.281,-19.711 6.844,-25.186 4.563,-5.658 12.776,-8.487 24.639,-8.487 h 113.338 v 43.529 z"
                  fill="#5046e3"
                  id="path2" />
                <path
                  d="m 379.8987,78.349 c -3.285,0 -5.475,0.638 -6.57,1.916 -0.913,1.095 -1.369,3.194 -1.369,6.297 v 22.175 h 79.118 v 43.802 h -79.118 v 22.175 c 0,3.102 0.456,5.292 1.369,6.57 1.095,1.095 3.285,1.643 6.57,1.643 h 84.867 v 43.528 h -113.338 c -11.863,0 -20.076,-2.738 -24.639,-8.213 -4.563,-5.658 -6.844,-14.053 -6.844,-25.186 V 68.493 c 0,-11.315 2.281,-19.711 6.844,-25.186 4.563,-5.658 12.776,-8.487 24.639,-8.487 h 113.338 v 43.529 z"
                  fill="#5046e3"
                  id="path3" />
                <path
                  d="m 826.7397,25.851 v 191.635 h -51.468 V 185.73 h -63.24 l -12.866,31.756 h -55.301 l 57.764,-139.619 c 4.381,-10.586 8.578,-19.255 12.594,-26.008 4.197,-6.753 8.943,-12.046 14.235,-15.878 5.293,-3.833 11.59,-6.479 18.89,-7.939 7.483,-1.461 16.791,-2.191 27.924,-2.191 z m -51.468,43.803 c -6.023,0.912 -11.498,4.289 -16.426,10.129 -4.745,5.84 -9.582,14.783 -14.509,26.829 l -14.51,35.589 h 45.445 z"
                  fill="#5046e3"
                  id="path4" />
                <path
                  d="m 974.1417,173.958 v 43.528 h -99.655 c -11.863,0 -20.076,-2.737 -24.639,-8.213 -4.562,-5.657 -6.844,-14.053 -6.844,-25.186 V 25.851 h 52.015 v 139.894 c 0,3.103 0.457,5.293 1.369,6.57 1.095,1.095 3.285,1.643 6.571,1.643 z"
                  fill="#5046e3"
                  id="path5" />
                <path
                  d="m 621.7487,181.091 -45.601,50.607 c -11.457,12.714 -27.772,19.974 -44.886,19.974 h -44.731 c -10.774,0 -16.456,-12.765 -9.242,-20.77 l 94.673,-105.064 35.799,19.628 z"
                  fill="#4339d4"
                  id="path6" />
                <path
                  d="M 655.4287,143.712 621.7477,181.09 571.9607,125.837 477.2857,20.77 C 470.0737,12.765 475.7557,0 486.5297,0 h 44.727 c 17.115,0 33.43,7.259 44.886,19.973 l 79.286,87.989 c 9.155,10.157 9.155,25.592 0,35.75 z"
                  fill="#5046e3"
                  id="path7" />
              </svg>

            </a>
          </div>
        </div>

        {/* Hamburger Icon (Mobile) */}
        <button
          className="md:hidden flex items-center justify-center w-10 h-10 focus:outline-none"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? (
            // Close (X) icon
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger icon
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5m-16.5 5.25h16.5m-16.5 5.25h16.5" />
            </svg>
          )}
        </button>

        {/* Navigation Items (Desktop) */}
        <nav className="hidden md:flex items-center gap-[52px]">
          {navItems.map((item, index) => (
            <a
              key={index}
              href={`/${item.toLowerCase()}`}
              className="[font-family:'DM_Sans',Helvetica] font-normal text-[#282828] text-base text-center tracking-[0] leading-[normal] whitespace-nowrap"
            >
              {item}
            </a>
          ))}
        </nav>

        {/* CTA Button (Desktop) */}
        <div className="hidden md:flex items-center gap-4">
            <Button
              variant="outline"
              className="h-12 border-[#282828] hover:bg-gray-200 text-[#282828] font-medium w-full sm:w-auto"
            asChild={true}>
              <a href="/connect">
              Book a Demo
              </a>
            </Button>
          <Button className="bg-[#5046e3] hover:bg-blue-900 text-white font-medium rounded-lg w-[120px] h-12"
          onClick={() => setIsEmailModalOpen(true)}>
            Start for Free
          </Button>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm md:hidden" onClick={() => setIsMobileMenuOpen(false)}></div>
      )}
      <div
        className={`fixed top-0 right-0 z-40 w-64 bg-white shadow-lg transform transition-transform duration-300 md:hidden ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col h-full p-6 gap-12 z-10">
          <div className="flex justify-end">
            <button onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-7 h-7">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          <nav className="flex flex-col gap-6">
            {navItems.map((item, index) => (
              <a
                key={index}
                href={`/${item.toLowerCase()}`}
                className="[font-family:'DM_Sans',Helvetica] font-normal text-[#282828] text-lg text-left tracking-[0] leading-[normal] whitespace-nowrap"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </nav>
          <div className="flex flex-col gap-4">

              <Button
                  type="button"
                variant="outline"
                className="h-12 border-[#282828] text-[#282828] font-medium w-full sm:w-auto"
              asChild>
                <a href="/connect">
                Book a Demo
                </a>
              </Button>
            <Button type="button" className="bg-[#5046e3] text-white font-medium rounded-lg w-full h-12"
            onClick={() => setIsEmailModalOpen(true)}>
              Start for Free
            </Button>
          </div>
        </div>
      </div>
      <EmailSubmit isOpen={isEmailModalOpen} onClose={() => setIsEmailModalOpen(false)} />
      {/* End Mobile Menu */}
    </>
  )
}
