import { useEffect, useState } from "react";
import ChallengeCard from "../components/ChallengeCard";

function Favorites() {
  const [favorites, setFavorites] =
    useState([]);

  // LOAD FAVORITES
  const loadFavorites = () => {
    const data =
      JSON.parse(
        localStorage.getItem(
          "favorites"
        )
      ) || [];

    setFavorites(data);
  };

  useEffect(() => {
    loadFavorites();

    // AUTO UPDATE
    window.addEventListener(
      "storage",
      loadFavorites
    );

    return () => {
      window.removeEventListener(
        "storage",
        loadFavorites
      );
    };
  }, []);

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">
        Favorites ❤️
      </h1>

      {favorites.length === 0 ? (
        <div className="text-center mt-20">
          <h2 className="text-2xl font-semibold text-gray-600">
            No Favorites Yet 💔
          </h2>

          <p className="text-gray-400 mt-2">
            Add workouts using the
            heart icon
          </p>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-6">
          {favorites.map(
            (challenge) => (
              <ChallengeCard
                key={
                  challenge.id
                }
                challenge={
                  challenge
                }
              />
            )
          )}
        </div>
      )}
    </div>
  );
}

export default Favorites;