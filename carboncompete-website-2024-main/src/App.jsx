import Layout from "./Layout";
import Home from "./pages/Home";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Lca from "./pages/Lca";

import WhitePaper from "./pages/WhitePaper";
import Contact from "./pages/Contact";
import ErrorPage from "./pages/ErrorPage";
import About from "./pages/About";
import Pricing from "./pages/Pricing";
import { Signup } from "./pages/Signup";
import { useEffect, useState } from 'react';
import axios from 'axios';
import Corporate from "./pages/Corporate";
import Finance from "./pages/Finance";
import { CarbonGpt } from "./pages/CarbonGpt";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Layout/>,
//     errorElement:<ErrorPage/>,
//     children:[
//       {
//         path: "",
//         element: <Home/>,
//         index: true,
//       },
//       {
//         path: "product",
//         element: <Product/>,
//       },

//       {
//         path: "carbonAI",
//         element: <WhitePaper/>,
//       },
//       {
//         path:"resources",
//         element: <About/>,
//       },
//       {
//         path: "pricing",
//         element: <Pricing/>,
//       },
//     ]
//   },
//   {
//     element:<Signup />,
//     path:"/signup"
//   }

// ]);
const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "",
        element: <Home />,
        index: true,
      },
      {
        path: "lca",
        element: <Lca />,
      },
      {
        path: "corporate",
        element: <Corporate />,
      },
      {
        path: "finance",
        element: <Finance />,
      },
      {
        path: "whitepaper",
        element: <WhitePaper />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "pricing",
        element: <Pricing />,
      },
      {
        path: "carbongpt",
        element: <CarbonGpt />,
      },
    ],
  },
  {
    element: <Signup />,
    path: "/signup",
  },
]);

function App() {
  const [userCountryData, setUserCountryData] = useState({
    countryName: "",
    country: "",
    currency:""
  });
  useEffect(()=>{
  const fetchUserCountry = async () => {
    try {
      const { data } = await axios.get("https://ipapi.co/json/");
      setUserCountryData({
        ...userCountryData,
        countryName: data?.country_name,
        country: data?.country,
        currency:data?.currency
      });
    } catch (error) {
      console.log(error);
    }
  };
  fetchUserCountry();
}, []);

  return(
    <RouterProvider router={router}>
    </RouterProvider>
  )
}

export default App;
