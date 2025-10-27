import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";

export default function CountryDetails() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [weather, setWeather] = useState(null);
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);

  const WEATHER_KEY = import.meta.env.VITE_WEATHER_KEY;
  const NEWS_KEY = import.meta.env.VITE_NEWS_KEY;

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then((res) => res.json())
      .then((data) => {
        const countryData = data[0];
        setCountry(countryData);

        // ✅ Fetch Weather
        if (countryData?.capital && WEATHER_KEY) {
          fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${countryData.capital[0]}&appid=${WEATHER_KEY}&units=metric`
          )
            .then((res) => res.json())
            .then((weatherData) => setWeather(weatherData));
        }

        // ✅ Fetch News using country’s ISO code (cca2)
        if (countryData?.cca2 && NEWS_KEY) {
          fetch(
            `https://newsapi.org/v2/top-headlines?country=${countryData.cca2}&pageSize=3&apiKey=${NEWS_KEY}`
          )
            .then((res) => res.json())
            .then((newsData) => setNews(newsData.articles || []));
        }

        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [name]);

  if (loading) return <h1 className="text-center text-xl mt-10">Loading...</h1>;
  if (!country) return <h1 className="text-center text-xl mt-10">Country not found</h1>;

  return (
    <div className="space-y-6">
      <Link to="/" className="text-blue-600 underline">← Back</Link>

      <h1 className="text-3xl font-bold">{country.name.common}</h1>

      <img
        src={country.flags.svg}
        alt={country.name.common}
        className="w-64 border rounded shadow"
      />

      <p><strong>Official Name:</strong> {country.name.official}</p>
      <p><strong>Capital:</strong> {country.capital?.[0] || "N/A"}</p>
      <p><strong>Region:</strong> {country.region}</p>
      <p><strong>Subregion:</strong> {country.subregion}</p>
      <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
      <p><strong>Languages:</strong> {country.languages ? Object.values(country.languages).join(", ") : "N/A"}</p>

      {/* 🌤 Weather Card */}
      {weather && (
        <div className="mt-6 p-4 border rounded shadow bg-blue-50 w-fit">
          <h2 className="text-xl font-bold">🌤 Weather in {country.capital?.[0]}</h2>
          <p><strong>Temperature:</strong> {weather.main.temp}°C</p>
          <p><strong>Condition:</strong> {weather.weather[0].description}</p>
          <img
            src={`http://openweathermap.org/img/w/${weather.weather[0].icon}.png`}
            alt="weather icon"
          />
        </div>
      )}

      {/* 📰 News Section */}
      {news.length > 0 && (
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-3">📰 Latest News</h2>
          <div className="space-y-4">
            {news.map((article, index) => (
              <a
                key={index}
                href={article.url}
                target="_blank"
                className="block border p-3 rounded shadow hover:bg-gray-50"
              >
                <h3 className="font-semibold">{article.title}</h3>
                <p className="text-sm text-gray-600">{article.source.name}</p>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
