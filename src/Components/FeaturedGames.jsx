import axios from "axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router";

const FeaturedApps = () => {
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
  }, []);

  if (loading) return "Loading";

  const sortedPopularGames = [...games].sort((a, b) => b.rating - a.rating);
  const subFeatured = sortedPopularGames.slice(1, 4);

  return (
    <>
      <div className="flex justify-between items-center mb-2.5 text-2xl">
        <h2>Popular Games</h2>
        <a href="/store">
          <button className="bg-white/10 text-[18px] px-6 py-2.5 rounded-xl border border-white/0 hover:border-white/40 cursor-pointer">
            all games
          </button>
        </a>
      </div>
      <div className="flex gap-4">
        <a
          href={`game/${sortedPopularGames[0].id}`}
          className="w-2/5 bg-cover bg-center bg-no-repeat h-80 p-2 flex items-start justify-start rounded-xl border-3 border-white/50 shadow-amber-50/5 shadow-xl"
          style={{
            backgroundImage: `url(${sortedPopularGames[0].banner_url})`,
          }}
        >
          <div className=" bg-black/30 backdrop-blur-xs py-1 px-4 rounded-full gap-2 text-white flex justify-between items-center">
            <img
              className="h-4"
              src="https://www.freeiconspng.com/uploads/yellow-christmas-star-png-18.png"
              alt=""
            />
            <h4>{sortedPopularGames[0].rating}</h4>
          </div>
        </a>
        {subFeatured.map((game) => (
          <a
            key={game.id}
            href={`game/${game.id}`}
            className="w-1/5 bg-cover bg-center bg-no-repeat h-80 p-2 flex items-start justify-start rounded-xl border-3 border-white/50 shadow-amber-50/5 shadow-xl"
            style={{ backgroundImage: `url(${game.icon_square_url})` }}
          >
            <div className=" bg-black/30 backdrop-blur-xs py-1 px-4 rounded-full gap-2 text-white flex justify-between items-center">
              <img
                className="h-4"
                src="https://www.freeiconspng.com/uploads/yellow-christmas-star-png-18.png"
                alt=""
              />
              <h4>{game.rating}</h4>
            </div>
          </a>
        ))}
      </div>
    </>
  );
};

export default FeaturedApps;
