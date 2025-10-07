import { createBrowserRouter } from "react-router";
import RootLayout from "../Layouts/RootLayout";
import Home from "../pages/Home";
import Products from "../pages/Products";
import ErrorPage from "../pages/ErrorPage";
import WishList from "../pages/WishList";
import ProductsDetail from "../pages/ProductsDetail";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <ErrorPage />,
    hydrateFallbackElement: <p>Loading</p>,
    children: [
      {
        index: true,
        loader: () => fetch("./furnitureData.json"),
        Component: Home,
      },
      { path: "/products", Component: Products },
      { path: "/wishlist", Component: WishList },
      { path: "/products/:id", Component: ProductsDetail },
    ],
  },
  //   eta ar errorElement pray sem but errorElement etar theke best se eksate error handle kore + bhul navigate er jonno 404 error page o dekhay
  //   {
  //     path: "*",
  //     element: <ErrorPage />,
  //   },
]);
