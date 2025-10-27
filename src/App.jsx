import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import CountryDetails from "./pages/CountryDetails";
import Favorites from "./pages/Favorites";

export default function App() {
  return (
    <BrowserRouter>
      <div className="p-6 max-w-6xl mx-auto space-y-6">
        {/* Navigation */}
        <nav className="flex gap-6 text-lg font-medium mb-6">
          <Link to="/" className="hover:underline">Home</Link>
          <Link to="/favorites" className="hover:underline">Favorites ❤️</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country/:name" element={<CountryDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
