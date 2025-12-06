import React from "react";
import { BsNintendoSwitch } from "react-icons/bs";
import { FaPlaystation, FaWindows, FaXbox } from "react-icons/fa";
import { Link } from "react-router";

const Slide = ({ game }) => {
  const {
    id,
    title,
    banner_url,
    description,
    regular_price,
    discount_price,
    gallery,
    available_platform,
  } = game;

  return (
    <div>
      <div className="rounded-lg flex justify-center items-center gap-2.5 overflow-clip">
        <div
          className="flex justify-center items-center bg-cover w-2/3 min-h-[410px] rounded-lg"
          style={{ backgroundImage: `url(${banner_url})` }}
        ></div>
        <div className="flex flex-col justify-between items-center gap-2.5 w-1/3">
          <div className="min-h-[200px] bg-linear-to-br from-orange-400/20 to-orange-600/10 w-full flex flex-col justify-between rounded-lg p-4 gap-2">
            <div className="flex flex-col">
              <h3 className="text-lg font-semibold">{title}</h3>
              <p className="text-[16px]/4.5 font-normal text-white/60">
                {description.slice(0, 150) + "..."}
              </p>
            </div>
            <div className="flex justify-between items-center">
              <Link
                to={`game/${id}`}
                className="bg-linear-to-br from-orange-500 to-orange-700/50 text-[18px]/5.5 px-6 py-2 rounded-xl cursor-pointer flex flex-col"
              >
                Buy Now
                <p className="font-semibold">
                  ${regular_price}
                  <span className="ml-3 font-normal text-white/50 line-through">
                    ${discount_price}
                  </span>
                </p>
              </Link>
              <div className="flex gap-1">
                {available_platform.playstation && (
                  <FaPlaystation
                    size="42"
                    className="p-2 rounded-lg bg-white/10 border border-amber-50"
                  />
                )}

                {available_platform.xbox && (
                  <FaXbox
                    size="42"
                    className="p-2 rounded-lg bg-white/10 border border-amber-50"
                  />
                )}

                {available_platform.pc && (
                  <FaWindows
                    size="42"
                    className="p-2 rounded-lg bg-white/10 border border-amber-50"
                  />
                )}

                {available_platform.nintendo && (
                  <BsNintendoSwitch
                    size="42"
                    className="p-2 rounded-lg bg-white/10 border border-amber-50"
                  />
                )}
              </div>
            </div>
          </div>
          <div className="min-h-[200px] w-full grid grid-cols-2 justify-between items-center gap-2.5 rounded-lg ">
            <div
              className="bg-amber-200/20 bg-cover bg-center w-full h-full rounded-lg"
              style={{ backgroundImage: `url(${gallery[0]})` }}
            ></div>
            <div
              className="bg-amber-200/20 bg-cover bg-center w-full h-full rounded-lg"
              style={{ backgroundImage: `url(${gallery[1]})` }}
            ></div>
            <div
              className="bg-amber-200/20 bg-cover bg-center w-full h-full rounded-lg"
              style={{ backgroundImage: `url(${gallery[2]})` }}
            ></div>
            <div
              className="bg-amber-200/20 bg-cover bg-center w-full h-full rounded-lg"
              style={{ backgroundImage: `url(${gallery[3]})` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Slide;
