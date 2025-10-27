import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch all countries
  useEffect(() => {
    fetch("https://restcountries.com/v3.1/all")
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setFiltered(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // Search
  function handleSearch(value) {
    setSearch(value);

    let result = countries.filter((country) =>
      country.name.common.toLowerCase().includes(value.toLowerCase())
    );

    if (region !== "") {
      result = result.filter((country) => country.region === region);
    }

    setFiltered(result);
  }

  // Region Filter
  function handleRegion(value) {
    setRegion(value);

    let result = value
      ? countries.filter((country) => country.region === value)
      : countries;

    if (search !== "") {
      result = result.filter((country) =>
        country.name.common.toLowerCase().includes(search.toLowerCase())
      );
    }

    setFiltered(result);
  }

  // Loading State
  if (loading) {
    return <h1 className="text-center text-xl mt-10">Loading...</h1>;
  }

  return (
    <div className="space-y-6">

      <h1 className="text-3xl font-bold">🌍 Country Explorer</h1>

      {/* Search + Region Filter */}
      <div className="flex gap-4">
        <input
          type="text"
          placeholder="Search country..."
          value={search}
          onChange={(e) => handleSearch(e.target.value)}
          className="border px-3 py-2 rounded w-1/2"
        />

        <select
          value={region}
          onChange={(e) => handleRegion(e.target.value)}
          className="border px-3 py-2 rounded"
        >
          <option value="">All Regions</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      {/* Countries List */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {filtered.map((country) => (
          <Link
            to={`/country/${country.name.common}`}
            key={country.cca3}
            className="border rounded-lg p-3 shadow-sm hover:shadow-md transition block"
          >
            <img
              src={country.flags.png}
              alt={country.flags.alt || country.name.common}
              className="h-20 w-full object-cover rounded"
            />

            {/* Name + Favorite Button */}
            <div className="flex justify-between items-center mt-2">
              <h2 className="font-bold">{country.name.common}</h2>

              {/* ❤️ Add to Favorites */}
              <button
                onClick={(e) => {
                  e.preventDefault();
                  let saved = JSON.parse(localStorage.getItem("favorites")) || [];
                  if (!saved.find((c) => c.cca3 === country.cca3)) {
                    saved.push(country);
                    localStorage.setItem("favorites", JSON.stringify(saved));
                  }
                }}
                className="text-red-500 text-xl hover:scale-110 transition"
              >
                ❤
              </button>
            </div>

            <p className="text-sm text-gray-600">
              Capital: {country.capital?.[0] || "N/A"}
            </p>
            <p className="text-sm text-gray-600">Region: {country.region}</p>
            <p className="text-sm text-gray-600">
              Population: {country.population.toLocaleString()}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
