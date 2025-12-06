import React from "react";
import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import Root from "../Pages/Root";
import Store from "../Pages/Store/Store";
import Login from "../Components/Auth/Login";
import LoginSignup from "../Components/Auth/LoginSignup";
import Signup from "../Components/Auth/Signup";
import GameDetails from "../Components/GameDetails/GameDetails";

const Routes = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "store",
        Component: Store,
      },
      {
        path: "game/:id",
        Component: GameDetails,
      },
      {
        path: "auth",
        Component: LoginSignup,
        children: [
          {
            indix: true,
            path: "login",
            Component: Login,
          },
          {
            path: "signup",
            Component: Signup,
          },
        ],
      },
    ],
  },
]);

export default Routes;
