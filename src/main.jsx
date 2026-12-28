import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./componants/Root/Root";
import Home from "./componants/Home/Home";
import Mobile from "./componants/MObisels/Mobile";
import Laptop from "./componants/Laptop/Laptop";

const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Root,
      children: [
        { index: true, Component: Home },
        { path: "mobiles", Component: Mobile },
        { path: "laptop", Component: Laptop },
      ],
    },
  ],
  {
    basename: import.meta.env.BASE_URL,
  },
);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);