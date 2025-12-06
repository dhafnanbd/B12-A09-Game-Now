import React, { useEffect, useState } from "react";
import Footer from "../../Components/Footer";
import { Link } from "react-router";
import GameCard from "../../Components/GameCard";
import axios from "axios";

const categories = [
  "All Games",
  "RPG",
  "Adventure",
  "Open World",
  "Superhero",
  "Sci-Fi",
  "Horror",
  "Stealth",
  "Fantasy",
  "Survival",
  "Thriller",
  "Samurai",
  "Soulslike",
  "Dark Fantasy",
];

const Store = () => {
  document.title = "Store - Game Now";
  const [loading, setLoading] = useState(true);
  const [games, setGames] = useState([]);
  const [catGames, setCatGames] = useState([...games]);
  const [currentCat, setCurrentCat] = useState(null);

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

  if (loading) return <p>Loading...</p>;

  const handleCatClick = (cat) => {
    if (cat === "All Games") {
      setCatGames([...games]);
    } else {
      setCatGames(games.filter((game) => game.category === cat));
    }
    setCurrentCat(cat);
  };

  catGames.length == 0 && handleCatClick("All Games");

  return (
    <div className="container mx-auto flex flex-col gap-10">
      <div className="flex gap-2.5 min-h-screen">
        <div className="flex flex-col gap-2 w-2/11 text-left">
          {categories.map((cat) => (
            <Link
              className={`category-btn ${cat === currentCat && "active"}`}
              onClick={() => handleCatClick(cat)}
            >
              {cat}
            </Link>
          ))}
        </div>
        <div className="w-10/11 grid grid-cols-4 gap-2">
          {catGames.map((game) => (
            <GameCard key={game.id} game={game}></GameCard>
          ))}
        </div>
      </div>
      <div>
        <Footer></Footer>
      </div>
    </div>
  );
};

export default Store;
