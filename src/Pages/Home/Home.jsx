import React from "react";
import Header from "../../Components/Layout Basics/Header";
import { Outlet } from "react-router";
import Slider from "../../Components/Slider";
import FeaturedGames from "../../Components/FeaturedGames";
import NewsLetter from "../../Components/NewsLetter";
import Footer from "../../Components/Footer";
import Stats from "../../Components/Stats";

const Home = () => {
  document.title = "Home - Game Now";
  return (
    <div className="container mx-auto flex flex-col gap-10">
      <div className="flex justify-center items-center p-2.5 bg-amber-50/10 rounded-xl overflow-hidden">
        <Slider />
      </div>
      <div>
        <Stats></Stats>
      </div>
      <div>
        <FeaturedGames />
      </div>
      <div>
        <NewsLetter />
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Home;
