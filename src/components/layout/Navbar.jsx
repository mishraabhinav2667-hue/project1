import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { Menu, X, ArrowRight, Moon, Sun } from "lucide-react";
import logo from "../../assets/logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Contact", path: "/contact" },
];

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          dark
            ? scrolled
              ? "bg-black/80 backdrop-blur-xl shadow-2xl"
              : "bg-black/50 backdrop-blur-md"
            : scrolled
            ? "bg-white/90 backdrop-blur-xl shadow-xl"
            : "bg-white/70 backdrop-blur-md"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6">
          <nav className="flex items-center justify-between h-24">

            {/* Logo */}
            <NavLink to="/" className="flex items-center gap-4">

              <img
                src={logo}
                alt="Lychee Media"
                className="h-24 lg:h-28 w-auto object-contain"
              />

              <div className="hidden md:block">
                <h2
                  className={`text-3xl font-extrabold tracking-[6px] ${
                    dark ? "text-white" : "text-[#710822]"
                  }`}
                >
                  LYCHEE
                </h2>

                <p
                  className={`text-sm tracking-[10px] ${
                    dark ? "text-gray-300" : "text-gray-700"
                  }`}
                >
                  MEDIA
                </p>
              </div>
            </NavLink>

            {/* Desktop */}
            <div className="hidden lg:flex items-center gap-12">
              {navLinks.map((item) => (
                <NavLink
                  key={item.name}
                  to={item.path}
                  className={({ isActive }) =>
                    `relative text-lg font-semibold transition-all duration-300 ${
                      dark
                        ? isActive
                          ? "text-pink-400"
                          : "text-white hover:text-pink-300"
                        : isActive
                        ? "text-[#710822]"
                        : "text-gray-700 hover:text-[#710822]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      {item.name}
                      <span
                        className={`absolute left-0 -bottom-2 h-[2px] bg-pink-500 rounded-full transition-all duration-300 ${
                          isActive ? "w-full" : "w-0"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right */}
            <div className="hidden lg:flex items-center gap-5">

              <button
                onClick={() => setDark(!dark)}
                className="p-2 rounded-full hover:bg-white/10 transition"
              >
                {dark ? (
                  <Sun className="text-yellow-400" />
                ) : (
                  <Moon className="text-[#710822]" />
                )}
              </button>

              <NavLink
                to="/login"
                className={`${
                  dark ? "text-white" : "text-[#710822]"
                } hover:text-pink-500 transition`}
              >
                Login
              </NavLink>

              <NavLink
                to="/get-quote"
                className="group flex items-center gap-2 rounded-full bg-gradient-to-r from-pink-600 to-red-500 px-7 py-3 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:shadow-pink-500/40"
              >
                Get Quote
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </NavLink>

            </div>

            {/* Mobile */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className={dark ? "text-white lg:hidden" : "text-black lg:hidden"}
            >
              {menuOpen ? <X size={30} /> : <Menu size={30} />}
            </button>

          </nav>
        </div>
      </header>

      {menuOpen && (
        <div
          className={`fixed top-24 left-0 w-full lg:hidden ${
            dark ? "bg-black/95" : "bg-white"
          } backdrop-blur-xl`}
        >
          <div className="flex flex-col gap-6 p-6">

            {navLinks.map((item) => (
              <NavLink
                key={item.name}
                to={item.path}
                onClick={() => setMenuOpen(false)}
                className={`text-lg ${
                  dark ? "text-white" : "text-black"
                }`}
              >
                {item.name}
              </NavLink>
            ))}

            <NavLink
              to="/login"
              className={dark ? "text-white" : "text-black"}
            >
              Login
            </NavLink>

            <NavLink
              to="/get-quote"
              className="rounded-full bg-gradient-to-r from-pink-600 to-red-500 py-3 text-center text-white"
            >
              Get Quote
            </NavLink>

          </div>
        </div>
      )}

      <div className="h-24"></div>
    </>
  );
};

export default Navbar;