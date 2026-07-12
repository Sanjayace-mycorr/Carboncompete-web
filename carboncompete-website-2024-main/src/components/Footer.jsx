// import WhatsAppIcon from '@mui/icons-material/WhatsApp';
// import FacebookIcon from '@mui/icons-material/Facebook';
// import InstagramIcon from '@mui/icons-material/Instagram';
// import YouTubeIcon from '@mui/icons-material/YouTube';
// import { scrollToTop } from 'react-scroll/modules/mixins/animate-scroll';
import { animateScroll as scroll, Link } from "react-scroll";
import { useNavigate } from "react-router-dom";

const Footer = () => {
  const navigate = useNavigate();
  const navItems = [
    {
      id: 1,
      link: "/",
      name: "Home",
    },
    {
      id: 2,
      link: "/lca",
      name: "Product",
    },
    {
      id: 3,
      link: "/whitepaper",
      name: "White paper",
    },
    {
      id: 4,
      link: "/about",
      name: "About Us",
    },
    {
      id: 5,
      link: "/contact",
      name: "Contact",
    },
  ];

  const gradientStyle = {
    background: 'linear-gradient(to right, #F2FEFA, #FFF0E9)',
   
  };

  return (
    <footer className="border-y-2  border-slate-300" style={gradientStyle}>
      <div className="mx-auto px-4 py-2 flex flex-col gap-10 sm:px-6 lg:px-8 mt-6">
        {/* <div className='flex justify-end'>
                    <button
                        className="rounded-full bg-primary p-2 text-white shadow transition hover:bg-primary"
                        onClick={() => scroll.scrollToTop()}
                    >
                        <span className="sr-only">Back to top</span>

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </div> */}

        <div className=" grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className=" flex flex-col gap-5">
            <div className="flex justify-center md:justify-start text-teal-600">
              <div className="flex justify-center text-teal-600 lg:justify-start">
                <img src="/images/logo.png" className="object-fit h-14" />
              </div>
            </div>
            <p className="mx-auto text-center md:text-start leading-relaxed text-gray-500">
              CarbonCompete brings innovative and critical changes in the
              product supply chain to support sustainability, enabling
              industries to drive competition and return on investment while
              reducing carbon emissions.
            </p>
            <div className=" hidden md:block">
              <ul className=" flex justify-start gap-5 md:gap-8 mb-3 ">
                <li>
                  <a
                    href="https://www.facebook.com/profile.php?id=100086638082638&mibextid=ZbWKwL"
                    rel="noreferrer"
                    target="_blank"
                    className="text-gray-700 transition hover:text-gray-700/75"
                  >
                    <span className="sr-only">Facebook</span>
                    <svg
                      className="h-6 w-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </a>
                </li>

                <li>
                  <a
                    href="https://x.com/carboncompete?t=QE8iMpEZ2HIviH4Sxo34tw&s=09"
                    rel="noreferrer"
                    target="_blank"
                    className="text-gray-700 transition hover:text-gray-700/75"
                  >
                    <span className="sr-only">Twitter</span>
                    <svg
                      className="h-6 w-6"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                    </svg>
                  </a>
                </li>

                <li>
                  <a
                    href="https://www.linkedin.com/company/carboncompete/"
                    rel="noreferrer"
                    target="_blank"
                    className="text-gray-700 transition hover:text-gray-700/75"
                  >
                    <span className="sr-only">LinkedIn</span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="currentColor"
                      className="h-6 w-6"
                      viewBox="0 0 28 28"
                    >
                      <path d="M24,4H6C4.895,4,4,4.895,4,6v18c0,1.105,0.895,2,2,2h18c1.105,0,2-0.895,2-2V6C26,4.895,25.105,4,24,4z M10.954,22h-2.95 v-9.492h2.95V22z M9.449,11.151c-0.951,0-1.72-0.771-1.72-1.72c0-0.949,0.77-1.719,1.72-1.719c0.948,0,1.719,0.771,1.719,1.719 C11.168,10.38,10.397,11.151,9.449,11.151z M22.004,22h-2.948v-4.616c0-1.101-0.02-2.517-1.533-2.517 c-1.535,0-1.771,1.199-1.771,2.437V22h-2.948v-9.492h2.83v1.297h0.04c0.394-0.746,1.356-1.533,2.791-1.533 c2.987,0,3.539,1.966,3.539,4.522V22z"></path>
                    </svg>
                  </a>
                </li>
              </ul>
              <p className="text-xs text-start text-gray-400">
                Copyright 2024 CarbonCompete. All right reserved.
              </p>
            </div>
          </div>

          <div className=" mx-auto">
            <ul className=" flex flex-wrap justify-center gap-2 md:flex-col md:gap-4 lg:gap-6">
              {navItems.map((item, i) => (
                <Link
                  key={i}
                  to="targetElementBodyTop"
                  spy={true}
                  smooth={true}
                  offset={-70}
                  duration={500}
                  className=" cursor-pointer"
                >
                  <a
                    className="font-medium  text-gray-700  duration-200 hover:text-primary underline-primary "
                    onClick={() => navigate(item.link)}
                  >
                    {item.name}
                  </a>
                </Link>
              ))}
            </ul>
          </div>

          <div className=" flex flex-col items-start justify-start gap-7">
            <div className="flex flex-col justify-start gap-2 leading-relaxed text-gray-500">
              <div className=" flex items-start gap-2">
                <img src="/icons/location.svg" className="object-fit h-6 " />
                <p>
                  CarbonCompete SAS, <br />
                  43 rue Monge 75005 - Paris
                </p>
              </div>

              
              <div className=" flex items-start gap-2 mt-2">
                <img src="/icons/location.svg" className="object-fit h-6 " />
                <p>
                  Climatequant Tech Private Limited <br /> NO.1, Velleeswaran
                  Nagar, Mangadu,
                  <br /> Chennai - 600122, Tamil Nadu, India.
                </p>
              </div>
              <div className=" flex items-center gap-3">
                <img src="/icons/mail.svg" className="object-fit h-5 " />
                <p>info@carboncompete.com</p>
              </div>
            </div>
            {/* <div className=' h-0.5 w-7/12 bg-gray-400 mx-auto'></div>
                        <div className='flex flex-col justify-start gap-2 leading-relaxed text-gray-500'>
                            <div className=' flex items-start gap-2'>
                                <img src="/icons/location.svg" className='object-fit h-6' />
                                <p>CarbonCompete SAS, 43 rue Monge 75005 Paris, Europe.</p>
                            </div>
                            <div className=' flex items-center gap-3'>
                                <img src="/icons/mail.svg" className='object-fit h-5' />
                                <p>info@carboncompete.com</p>
                            </div>
                        </div> */}
          </div>

          <div className=" block md:hidden">
            <ul className=" flex justify-center gap-5 md:gap-8 mb-3 ">
              <li>
                <a
                  href="https://www.facebook.com/profile.php?id=100086638082638&mibextid=ZbWKwL"
                  rel="noreferrer"
                  target="_blank"
                  className="text-gray-700 transition hover:text-gray-700/75"
                >
                  <span className="sr-only">Facebook</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                      clipRule="evenodd"
                    />
                  </svg>
                </a>
              </li>

              <li>
                <a
                  href="https://x.com/carboncompete?t=QE8iMpEZ2HIviH4Sxo34tw&s=09"
                  rel="noreferrer"
                  target="_blank"
                  className="text-gray-700 transition hover:text-gray-700/75"
                >
                  <span className="sr-only">Twitter</span>
                  <svg
                    className="h-6 w-6"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                  </svg>
                </a>
              </li>

              <li>
                <a
                  href="https://www.linkedin.com/company/carboncompete/"
                  rel="noreferrer"
                  target="_blank"
                  className="text-gray-700 transition hover:text-gray-700/75"
                >
                  <span className="sr-only">LinkedIn</span>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="currentColor"
                    className="h-6 w-6"
                    viewBox="0 0 28 28"
                  >
                    <path d="M24,4H6C4.895,4,4,4.895,4,6v18c0,1.105,0.895,2,2,2h18c1.105,0,2-0.895,2-2V6C26,4.895,25.105,4,24,4z M10.954,22h-2.95 v-9.492h2.95V22z M9.449,11.151c-0.951,0-1.72-0.771-1.72-1.72c0-0.949,0.77-1.719,1.72-1.719c0.948,0,1.719,0.771,1.719,1.719 C11.168,10.38,10.397,11.151,9.449,11.151z M22.004,22h-2.948v-4.616c0-1.101-0.02-2.517-1.533-2.517 c-1.535,0-1.771,1.199-1.771,2.437V22h-2.948v-9.492h2.83v1.297h0.04c0.394-0.746,1.356-1.533,2.791-1.533 c2.987,0,3.539,1.966,3.539,4.522V22z"></path>
                  </svg>
                </a>
              </li>
            </ul>
            <p className="text-xs text-center text-gray-400">
              Copyright 2024 CarbonCompete. All right reserved.
            </p>
          </div>
        </div>
      </div>
      {/* <div className="mx-auto px-4 py-2 flex flex-col gap-10 sm:px-6 lg:px-8 ">
                <div className='flex justify-end'>
                    <button
                        className="rounded-full bg-primary p-2 text-white shadow transition hover:bg-primary"
                        onClick={() => scroll.scrollToTop()}
                    >
                        <span className="sr-only">Back to top</span>

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            viewBox="0 0 20 20"
                            fill="currentColor"
                        >
                            <path
                                fillRule="evenodd"
                                d="M14.707 12.707a1 1 0 01-1.414 0L10 9.414l-3.293 3.293a1 1 0 01-1.414-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 010 1.414z"
                                clipRule="evenodd"
                            />
                        </svg>
                    </button>
                </div>
                <div className="flex justify-center text-teal-600">
                    <div className="flex justify-center text-teal-600 lg:justify-start">
                        <img src="/images/logo.png" className='object-fit h-14' />
                    </div>
                </div>
                <p className="mx-auto lg:w-10/12 text-center leading-relaxed text-gray-500">
                    CarbonCompete brings innovative and critical
                    changes in the product supply chain to support sustainability,
                    enabling industries to drive competition and
                    return on investment
                    while reducing carbon emissions.
                </p>

                <ul className=" flex flex-wrap justify-center gap-4 md:gap-8 lg:gap-12">
                    {navItems.map((item, i) => (
                        <Link
                            key={i}
                            to="targetElementBodyTop"
                            spy={true} smooth={true} offset={-70} duration={500}
                            className=" cursor-pointer"
                        >
                            <a className="font-medium  text-gray-700  duration-200 hover:text-primary underline-primary " onClick={() => navigate(item.link)}>{item.name}</a>
                        </Link>
                    ))}

                </ul>

                <ul className=" flex justify-center gap-5 md:gap-8">
                    <li>
                        <a
                            href="https://www.facebook.com/profile.php?id=100086638082638&mibextid=ZbWKwL"
                            rel="noreferrer"
                            target="_blank"
                            className="text-gray-700 transition hover:text-gray-700/75"
                        >
                            <span className="sr-only">Facebook</span>
                            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    fillRule="evenodd"
                                    d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z"
                                    clipRule="evenodd"
                                />
                            </svg>
                        </a>
                    </li>

                    <li>
                        <a
                            href="https://x.com/carboncompete?t=QE8iMpEZ2HIviH4Sxo34tw&s=09"
                            rel="noreferrer"
                            target="_blank"
                            className="text-gray-700 transition hover:text-gray-700/75"
                        >
                            <span className="sr-only">Twitter</span>
                            <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                                <path
                                    d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"
                                />
                            </svg>
                        </a>
                    </li>

                    <li>
                        <a
                            href="https://www.linkedin.com/company/carboncompete/"
                            rel="noreferrer"
                            target="_blank"
                            className="text-gray-700 transition hover:text-gray-700/75"
                        >
                            <span className="sr-only">LinkedIn</span>
                            <svg xmlns="http://www.w3.org/2000/svg" fill='currentColor' className="h-6 w-6" viewBox="0 0 28 28">
                                <path d="M24,4H6C4.895,4,4,4.895,4,6v18c0,1.105,0.895,2,2,2h18c1.105,0,2-0.895,2-2V6C26,4.895,25.105,4,24,4z M10.954,22h-2.95 v-9.492h2.95V22z M9.449,11.151c-0.951,0-1.72-0.771-1.72-1.72c0-0.949,0.77-1.719,1.72-1.719c0.948,0,1.719,0.771,1.719,1.719 C11.168,10.38,10.397,11.151,9.449,11.151z M22.004,22h-2.948v-4.616c0-1.101-0.02-2.517-1.533-2.517 c-1.535,0-1.771,1.199-1.771,2.437V22h-2.948v-9.492h2.83v1.297h0.04c0.394-0.746,1.356-1.533,2.791-1.533 c2.987,0,3.539,1.966,3.539,4.522V22z"></path>
                            </svg>
                        </a>
                    </li>
                </ul>
                <p className='mx-auto text-xs text-center text-gray-400'>Copyright 2024 CarbonCompete. All right reserved.</p>
            </div> */}
    </footer>
  );
};

export default Footer;
