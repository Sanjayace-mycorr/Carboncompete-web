import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import { useNavigate, useLocation } from "react-router-dom";
import BookADemo from "./BookADemo";
import { Link } from "react-scroll";
import arrow from "../../public/images/arrow.png";
import arrow2 from "../../public/images/arrow2.png";

export const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [scroll, setScroll] = useState(false);
  const [active, setActive] = useState("/");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openDemo, setOpenDemo] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);

  const isHomePage = location.pathname === "/";
  const isCarbonGPTPage = location.pathname === "/carbongpt";

  const textColorClass =
    isHomePage || isCarbonGPTPage ? "text-white" : "text-[#000]";

  const buttonBorder =
    isHomePage || isCarbonGPTPage ? "border-white" : "border-black";

  const logo =
    isHomePage || isCarbonGPTPage
      ? "/images/logowhite.png"
      : "/images/logo2.png";

  const donwArrow = isHomePage || isCarbonGPTPage ? arrow2 : arrow;

  const navItems = [
    { id: 0, link: "/", name: "Home" },
    // { id: 1, link: "", name: "Products" },
    { id: 1, link: "/lca", name: "Product" },
    { id: 2, link: "", name: "Resources" },
    { id: 3, link: "/about", name: "About Us" },
    // { id: 4, link: "/pricing", name: "Pricing" },
  ];

  const mobileNavItems = [
    { id: 0, link: "/", name: "Home" },
    { id: 2, link: "/whitepaper", name: "White paper" },
    { id: 3, link: "/about", name: "About Us" },
    { id: 4, link: "/contact", name: "Contact" },
    // { id: 5, link: "/pricing", name: "Pricing" },
    { id: 6, link: "/lca", name: "Product" },
    // { id: 7, link: "/corporate", name: "Corporate" },
    // { id: 8, link: "/finance", name: "Finance" },
  ];

  const resourceDropDownItems = [
    { id: 0, link: "/whitepaper", name: "Whitepaper" },
    { id: 1, link: "/contact", name: "Contact Us" },
  ];

  const productDropDownItems = [
    { id: 0, link: "/lca", name: "Lca" },
    // { id: 1, link: "/corporate", name: "Corporate" },
    // { id: 2, link: "/finance", name: "Finance" },
  ];

  const menuVariants = {
    open: { opacity: 1, x: 0 },
    closed: { opacity: 0, x: "-100%" },
  };

  const dropdownVariants = {
    open: { opacity: 1, y: 0, display: "block" },
    closed: { opacity: 0, y: -20, transitionEnd: { display: "none" } },
  };

  const dropdownRef = useRef();
  const handleClickOutside = (event) => {
    if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
      setIsDropdownOpen(false);
      setIsProductDropdownOpen(false);
    }
  };

  useEffect(() => {
    if (isDropdownOpen || isProductDropdownOpen) {
      document.addEventListener("click", handleClickOutside);
    } else {
      document.removeEventListener("click", handleClickOutside);
    }
    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [isDropdownOpen, isProductDropdownOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setScroll(window.scrollY > 1 || isMenuOpen);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isMenuOpen]);

  useEffect(() => {
    setActive(location.pathname);
  }, [location.pathname]);

  const handleNavClick = (link) => {
    navigate(link);
    setActive(link);
    setIsDropdownOpen(false);
    setIsProductDropdownOpen(false);
    setIsMenuOpen(false);
  };

  return (
    <div
      style={{ zIndex: "100" }}
      className={`fixed w-full top-0 ${
        scroll ? "bg-transparent" : "bg-transparent"
      }`}
      ref={dropdownRef}
    >
      <div className="relative flex items-center justify-between py-4 px-8">
        <a
          href="/"
          aria-label="Company"
          title="Company"
          className="inline-flex items-center"
        >
          <img
            style={{ height: "60px" }}
            src={logo}
            className="object-fit h-10"
          />
        </a>
        <ul className="flex space-x-10 items-center hidden lg:flex">
          {navItems.map((item, i) => (
            <li key={i} className="relative">
              {item.name === "Resources" ? (
                <>
                  <div
                    onClick={() => {
                      setIsDropdownOpen(!isDropdownOpen);
                      setIsProductDropdownOpen(false);
                    }}
                    className={`${textColorClass} flex flex-row gap-1 items-center text-lg font-medium cursor-pointer`}
                  >
                    <p
                      className={`cursor-pointer ${
                        active === item.link ? "text-[#FFA200] underline" : ""
                      }`}
                    >
                      {item.name}
                    </p>
                    <img src={donwArrow} />
                  </div>
                  <AnimatePresence>
                    {isDropdownOpen && (
                      <motion.ul
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={dropdownVariants}
                        className="absolute mt-2 bg-white shadow-lg rounded-md py-2 w-48"
                      >
                        {resourceDropDownItems.map((dropdownItem) => (
                          <li
                            key={dropdownItem.id}
                            className="px-4 py-2 hover:bg-gray-200"
                          >
                            <Link
                              to="targetElementBodyTop"
                              spy={true}
                              smooth={true}
                              offset={-70}
                              duration={500}
                              onClick={() => handleNavClick(dropdownItem.link)}
                              className={`block cursor-pointer hover:text-primary ${
                                active === dropdownItem.link ? " underline" : ""
                              }`}
                            >
                              {dropdownItem.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : item.name === "Products" ? (
                <>
                  <div
                    onClick={() => {
                      setIsProductDropdownOpen(!isProductDropdownOpen);
                      setIsDropdownOpen(false);
                    }}
                    className={`${textColorClass} flex flex-row gap-1 items-center text-lg font-medium cursor-pointer`}
                  >
                    <p
                      className={`cursor-pointer ${
                        active === item.link ? " underline" : ""
                      }`}
                    >
                      {item.name}
                    </p>
                    <img src={donwArrow} />
                  </div>
                  <AnimatePresence>
                    {isProductDropdownOpen && (
                      <motion.ul
                        initial="closed"
                        animate="open"
                        exit="closed"
                        variants={dropdownVariants}
                        className="absolute mt-2 bg-white shadow-lg rounded-md py-2 w-48"
                      >
                        {productDropDownItems.map((dropdownItem) => (
                          <li
                            key={dropdownItem.id}
                            className="px-4 py-2 hover:bg-gray-200"
                          >
                            <Link
                              to="targetElementBodyTop"
                              spy={true}
                              smooth={true}
                              offset={-70}
                              duration={500}
                              onClick={() => handleNavClick(dropdownItem.link)}
                              className={`block ${textColorClass} cursor-pointer hover:text-primary ${
                                active === dropdownItem.link ? " underline" : ""
                              }`}
                            >
                              {dropdownItem.name}
                            </Link>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </>
              ) : (
                <Link
                  to="targetElementBodyTop"
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={500}
                  onClick={() => handleNavClick(item.link)}
                  className={`text-lg font-medium cursor-pointer ${textColorClass}`}
                  style={{
                    textDecoration: active === item.link ? "underline" : "none",
                    textDecorationColor:
                      active === item.link ? "#FFA200" : "transparent",
                    textUnderlineOffset: "5px",
                  }}
                >
                  {item.name}
                </Link>
              )}
            </li>
          ))}
        </ul>
        <button
          onClick={() => setOpenDemo(true)}
          className={`${buttonBorder} ${textColorClass} hidden lg:block px-4 py-2 font-medium rounded-3xl shadow-lg border transition duration-300`}
        >
          Book a Demo
        </button>

        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="lg:hidden"
        >
          {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            className="fixed top-0 right-0 w-64 h-full bg-[#b1c9c9] shadow-lg z-50"
            initial="closed"
            animate="open"
            exit="closed"
            variants={menuVariants}
          >
            <div className="flex justify-between items-center p-4">
              <a
                href="/"
                aria-label="Company"
                title="Company"
                className="inline-flex items-center"
              >
                <img src="/images/logo.png" className="object-fit h-10" />
              </a>
              <CloseIcon
                onClick={() => setIsMenuOpen(false)}
                className="text-white cursor-pointer"
              />
            </div>
            <ul className="flex flex-col items-start p-4">
              {mobileNavItems.map((item, i) => (
                <li key={i} className="relative mb-2">
                  {item.name === "Products" ? (
                    <>
                      <div
                        onClick={() => {
                          setIsProductDropdownOpen(!isProductDropdownOpen);
                          setIsDropdownOpen(false);
                        }}
                        className="flex flex-row gap-1 items-center text-lg font-medium text-white cursor-pointer"
                      >
                        <p
                          className={`cursor-pointer ${
                            active === item.link ? " underline" : ""
                          }`}
                        >
                          {item.name}
                        </p>
                        <img src={donwArrow} />
                      </div>
                      <AnimatePresence>
                        {isProductDropdownOpen && (
                          <motion.ul
                            initial="closed"
                            animate="open"
                            exit="closed"
                            variants={dropdownVariants}
                            className="absolute mt-2 bg-white shadow-lg rounded-md py-2 w-full"
                          >
                            {productDropDownItems.map((dropdownItem) => (
                              <li
                                key={dropdownItem.id}
                                className="px-4 py-2 hover:bg-gray-200"
                              >
                                <Link
                                  to="targetElementBodyTop"
                                  spy={true}
                                  smooth={true}
                                  offset={-70}
                                  duration={500}
                                  onClick={() =>
                                    handleNavClick(dropdownItem.link)
                                  }
                                  className={`block text-white cursor-pointer hover:text-primary ${
                                    active === dropdownItem.link
                                      ? " underline"
                                      : ""
                                  }`}
                                >
                                  {dropdownItem.name}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : item.name === "Resources" ? (
                    <>
                      <div
                        onClick={() => {
                          setIsDropdownOpen(!isDropdownOpen);
                          setIsProductDropdownOpen(false);
                        }}
                        className="flex flex-row gap-1 items-center text-lg font-medium text-white cursor-pointer"
                      >
                        <p
                          className={`cursor-pointer ${
                            active === item.link ? " underline" : ""
                          }`}
                        >
                          {item.name}
                        </p>
                        <img src={donwArrow} />
                      </div>
                      <AnimatePresence>
                        {isDropdownOpen && (
                          <motion.ul
                            initial="closed"
                            animate="open"
                            exit="closed"
                            variants={dropdownVariants}
                            className="absolute mt-2 bg-white shadow-lg rounded-md py-2 w-full"
                          >
                            {resourceDropDownItems.map((dropdownItem) => (
                              <li
                                key={dropdownItem.id}
                                className="px-4 py-2 hover:bg-gray-200"
                              >
                                <Link
                                  to="targetElementBodyTop"
                                  spy={true}
                                  smooth={true}
                                  offset={-70}
                                  duration={500}
                                  onClick={() =>
                                    handleNavClick(dropdownItem.link)
                                  }
                                  className={`block ${textColorClass} cursor-pointer hover:text-primary ${
                                    active === dropdownItem.link
                                      ? " underline"
                                      : ""
                                  }`}
                                >
                                  {dropdownItem.name}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      to="targetElementBodyTop"
                      spy={true}
                      smooth={true}
                      offset={-70}
                      duration={500}
                      onClick={() => handleNavClick(item.link)}
                      className={`text-lg font-medium ${
                        active === item.link
                          ? " underline"
                          : `${textColorClass}`
                      } cursor-pointer hover:text-primary`}
                    >
                      {item.name}
                    </Link>
                  )}
                </li>
              ))}
              <li>
                <button
                  onClick={() => {
                    setOpenDemo(true);
                    setIsMenuOpen(false);
                  }}
                  className="bg-primary text-white px-6 py-2 rounded-md font-medium hover:bg-primary-dark"
                >
                  Book a Demo
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

      <BookADemo open={openDemo} setOpen={setOpenDemo} />
    </div>
  );
};
