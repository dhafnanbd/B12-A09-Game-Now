import React, { useEffect, useState } from "react";
import Footer from "../Footer";
import {
  FaHeart,
  FaPlaystation,
  FaRegHeart,
  FaWindows,
  FaXbox,
} from "react-icons/fa";
import { Link, useParams } from "react-router";
import axios from "axios";
import { BsNintendoSwitch } from "react-icons/bs";

const GameDetails = () => {
  const currentId = useParams().id;
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await axios.get("/data.json");
        setGames(res.data);
        setLoading(false);
      } catch (err) {
        console.error(err);
      }
    };

    fetchData();
  }, [currentId]);

  if (loading) return "Loading";

  const currentGame = games.find((game) => game.id == currentId);

  const {
    title,
    icon_square_url,
    cover_url,
    gallery,
    description,
    regular_price,
    discount_price,
    rating,
    release_date,
    manufacturer,
    developer,
    genre,
    available_platform,
  } = currentGame;

  document.title = `${title} - Game Now`;
  return (
    <>
      <div
        className="min-h-screen -mt-[110px] bg-cover bg-top pt-[27px] pb-10 flex items-end"
        style={{
          backgroundImage: `
      linear-gradient(to bottom, rgba(17,17,17,0.2) 0%, rgba(17,17,17,0.1) 100%),
      linear-gradient(to top, rgba(50,50,50,1) 2%, rgba(0,0,0,0) 100%),
      url(${cover_url})
    `,
        }}
      >
        <div className="container mx-auto flex justify-between gap-20">
          <div className="min-h-20 flex gap-5">
            <div
              className="min-h-80 min-w-60 bg-cover bg-center rounded-md flex items-end"
              style={{ backgroundImage: `url(${icon_square_url})` }}
            ></div>
            <div className="flex flex-col justify-end gap-5">
              <div>
                <h2 className="text-3xl font-bold">{title}</h2>
                <p className="text-lg/6 text-white/60">{description}</p>
              </div>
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
          <div className="min-h-20 w-full flex flex-col justify-end gap-5">
            <div className="text-3xl font-bold flex items-center gap-1.5">
              <img
                className="h-6"
                src="https://www.freeiconspng.com/uploads/yellow-christmas-star-png-18.png"
                alt=""
              />
              <p>
                {rating}
                <span className="text-2xl text-gray-400">/10</span>
              </p>
            </div>
            <div>
              <table className="w-full">
                <tbody>
                  <tr>
                    <td>Releas Date</td>
                    <td>{release_date}</td>
                  </tr>
                  <tr>
                    <td>Manufacturer</td>
                    <td>{manufacturer}</td>
                  </tr>
                  <tr>
                    <td>Developer</td>
                    <td>{developer}</td>
                  </tr>
                  <tr>
                    <td>Genre</td>
                    <td>{genre}</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="flex items-center gap-2.5">
              <Link
                to="/game/id"
                className="bg-linear-to-br from-orange-500 to-orange-700/50 hover:to-orange-700 text-[18px]/5.5 px-4 py-5 rounded-xl cursor-pointer flex justify-between w-70"
              >
                Buy Now
                <p className="font-semibold">
                  ${discount_price}{" "}
                  <span className="ml-3 font-normal text-white/50 line-through">
                    ${regular_price}
                  </span>
                </p>
              </Link>
              <Link
                to="/game/id"
                className=" bg-white text-[18px]/5.5 px-5 py-5 rounded-xl cursor-pointer flex justify-between"
              >
                <FaRegHeart size="22" color="black"></FaRegHeart>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-[linear-gradient(to_bottom,rgba(50,50,50,1)_5%,rgba(0,0,0,0)_100%)] -mt-5">
        <div className="flex gap-5 container mx-auto py-10">
          <div
            className="w-1/4 min-h-40 bg-amber-200 rounded-xl bg-cover bg-center"
            style={{ backgroundImage: `url(${gallery[0]})` }}
          ></div>
          <div
            className="w-1/4 min-h-40 bg-amber-200 rounded-xl bg-cover bg-center"
            style={{ backgroundImage: `url(${gallery[1]})` }}
          ></div>
          <div
            className="w-1/4 min-h-40 bg-amber-200 rounded-xl bg-cover bg-center"
            style={{ backgroundImage: `url(${gallery[2]})` }}
          ></div>
          <div
            className="w-1/4 min-h-40 bg-amber-200 rounded-xl bg-cover bg-center"
            style={{ backgroundImage: `url(${gallery[3]})` }}
          ></div>
        </div>
      </div>
      <div className="container mx-auto flex flex-col gap-5">
        <Footer></Footer>
      </div>
    </>
  );
};

export default GameDetails;
