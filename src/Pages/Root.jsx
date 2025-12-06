import React from "react";
import Home from "./Home/Home";
import Header from "../Components/Layout Basics/Header";
import { Outlet } from "react-router";

const Root = () => {
  return (
    <div className="bg-[url(/assets/meshbg2.jpg)] bg-cover bg-top-center py-8 flex flex-col gap-5 min-h-screen">
      <Header></Header>
      <Outlet></Outlet>
    </div>
  );
};

export default Root;
