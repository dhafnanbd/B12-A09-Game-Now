import React from "react";
import { FaPlaystation, FaWindows, FaXbox } from "react-icons/fa";
import { Link } from "react-router";

const GameCard = ({ game }) => {
  const { id, icon_square_url, discount_price, rating, is_new } = game;
  return (
    <Link to={`../game/${id}`}>
      <div className="card bg-white/10 hover:bg-white/30 shadow-sm p-1">
        <div
          className="min-h-80 bg-blend-overlay bg-cover bg-center rounded-md p-4 flex flex-col justify-between items-end"
          style={{ backgroundImage: `url(${icon_square_url})` }}
        >
          {is_new ? (
            <p className="px-4  py-1 bg-yellow-600/80 text-gray-1000 text-sm rounded-sm backdrop-blur-xs">
              New
            </p>
          ) : (
            <p></p>
          )}
          <div className="w-full flex flex-col gap-3">
            <h3 className="text-xl/6 text-white font-medium drop-shadow-black/80 drop-shadow-lg">
              {game.title}
            </h3>
            <div className="w-full flex justify-between">
              <div className="px-3 py-2 rounded-lg border border-white/10 backdrop-blur-[2px] bg-black/30">
                <h4>$ {discount_price}</h4>
              </div>
              <div className="gap-2 text-white flex justify-between items-center">
                <img
                  className="h-6"
                  src="https://www.freeiconspng.com/uploads/yellow-christmas-star-png-18.png"
                  alt=""
                />
                <h4>{rating}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GameCard;
