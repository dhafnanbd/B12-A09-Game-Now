import React from "react";
import { NavLink, Outlet } from "react-router";
import Footer from "../Footer";

const LoginSignup = () => {
  return (
    <div className="container mx-auto flex flex-col justify-between gap-5">
      <div className="text-center flex justify-center items-start min-h-80">
        <div className=" w-1/2 flex flex-col">
          <div className="flex items-center">
            <NavLink
              to="login"
              className="w-1/2 text-[18px] px-6 py-2.5 rounded-t-xl cursor-pointer"
            >
              <button>Login</button>
            </NavLink>
            <NavLink
              to="signup"
              className="w-1/2 text-[18px] px-6 py-2.5 rounded-t-xl cursor-pointer"
            >
              <button>Signup</button>
            </NavLink>
          </div>
          <div className="bg-white/10 p-5 rounded-b-lg">
            <Outlet></Outlet>
          </div>
        </div>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default LoginSignup;
