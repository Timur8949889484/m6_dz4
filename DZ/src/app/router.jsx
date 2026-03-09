import { createBrowserRouter } from "react-router-dom";
import { Home } from "../pages/home.jsx";
import { Products } from "../pages/products.jsx";
import { Profile } from "../pages/profile.jsx";
import { Layout } from "./layout.jsx";

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: "/",
        element: <Home />,
      },
      {
        path: "/products",
        element: <Products />,
      },
      {
        path: "/profile",
        element: <Profile />,
      },
    ],
  },
]);
