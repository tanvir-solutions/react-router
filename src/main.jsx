import { StrictMode, Suspense } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";

import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from "./componants/Root/Root";
import Home from "./componants/Home/Home";
import Mobile from "./componants/MObisels/Mobile";
import Laptop from "./componants/Laptop/Laptop";
import Users from "./componants/usser/Users";
import Users22 from "./Users2/Users22";
import Userdetiles from "./componants/Userdtels/Userdetiles";
import Posts from "./Posts/Posts";
import Postdetiles from "./componants/PostDeatles/Postdetiles";

const userPromise = fetch("https://jsonplaceholder.typicode.com/users").then(
  (res) => res.json(),
);

const router = createBrowserRouter(
  [
    {
      path: "/",
      Component: Root,
      children: [
        { index: true, Component: Home },

        {
          path: "users22",
          element: (
            <Suspense fallback={<span>Loading... </span>}>
              {" "}
              <Users22 userPromise={userPromise}></Users22>
            </Suspense>
          ),
        },

        { path: "mobiles", Component: Mobile },
        { path: "laptop", Component: Laptop },

        {
          path: "users",
          loader: () => fetch("https://jsonplaceholder.typicode.com/users"),
          Component: Users,
        },
        {
          path: "users/:userId",
          loader: ({ params }) => {
          
            return fetch(
              `https://jsonplaceholder.typicode.com/users/${params.userId}`,
            );
          },
          Component: Userdetiles,
        },
        {
          path:"posts",
          loader:()=>fetch('https://jsonplaceholder.typicode.com/posts'),
          Component: Posts
        },{
          path: 'posts/:postId',
          loader:({params})=> fetch(`https://jsonplaceholder.typicode.com/posts/${params.postId}`),
          Component:Postdetiles
        },

      ],
    },
    {
      path: "*",
      element: <h3>Not found : 404 Status </h3>,
    } 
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
