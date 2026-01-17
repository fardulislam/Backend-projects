import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import Rootlayout from "./Layout/Rootlayout.jsx";
import Home from "./Component/Home/Home.jsx";
import Allproducts from "./Component/Allpruducts/Allproducts.jsx";
import Authprovaider from "./Context/Authprovaider.jsx";
import Register from "./Component/Register/Register.jsx";
import Myproducts from "./Component/Myproducts/Myproducts.jsx";
import Mybids from "./Component/Mybids/Mybids.jsx";
import Priviteroute from "./Component/Priviteroute/Priviteroute.jsx";
import Login from "./Component/Login/Login.jsx";
import Viewdetails from "./Component/viewdetails/Viewdetails.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Rootlayout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path:'allproducts',
        Component:Allproducts,
      },
      {
        path:'register',
        Component:Register,
      },
      {
        path:'signin',
        Component:Login,
      },
      {
        path:'/viewdetails/:id',
        loader:({params})=> fetch(`http://localhost:3000/products/${params.id}`),
        Component:Viewdetails,
      },
      {
        element:<Priviteroute>
        </Priviteroute>,
        children:[
          {
        path:'/myproducts',
        element:<Myproducts></Myproducts>
      },
      {
        path:'/mybids',
        element:<Mybids></Mybids>
      }
        ]
      }
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Authprovaider>
      <RouterProvider router={router}></RouterProvider>
    </Authprovaider>
  </StrictMode>
);
