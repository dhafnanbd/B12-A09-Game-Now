import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/scrollbar";

import { Autoplay, Navigation, Scrollbar } from "swiper/modules";
import Slide from "./Slide";
import axios from "axios";

const Slider = () => {
  const [games, setGames] = useState([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("/data.json");
        setGames(res.data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, []);

  const sliderGames = games.slice(0, 5);

  return (
    <>
      <Swiper
        className="h-full bg-amber-900/10 mySwiper"
        spaceBetween={0}
        slidesPerView={1}
        // onSlideChange={() => console.log("slide change")}
        // onSwiper={(swiper) => console.log(swiper)}
        navigation={true}
        // scrollbar={{}}
        autoplay={{ delay: 3000, pauseOnMouseEnter: true }}
        modules={[Navigation, Scrollbar, Autoplay]}
      >
        {sliderGames.map((game) => (
          <SwiperSlide>
            <Slide key={game.id} game={game}></Slide>
          </SwiperSlide>
        ))}
      </Swiper>
    </>
  );
};

export default Slider;
