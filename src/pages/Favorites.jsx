import { Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">❤️ Favorite Countries</h1>

      {favorites.length === 0 && (
        <p className="text-gray-500">No favorites saved yet.</p>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {favorites.map((country) => (
          <Link
            to={`/country/${country.name.common}`}
            key={country.cca3}
            className="border rounded-lg p-3 shadow-sm hover:shadow-md transition block"
          >
            <img
              src={country.flags.png}
              alt={country.name.common}
              className="h-20 w-full object-cover rounded"
            />
            <h2 className="font-bold mt-2">{country.name.common}</h2>
            <p className="text-sm text-gray-600">{country.region}</p>
          </Link>
        ))}
      </div>

      <Link to="/" className="text-blue-600 underline">← Back to Home</Link>
    </div>
  );
}
