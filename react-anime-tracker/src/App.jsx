import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import Watchlist from "./pages/Watchlist";
import WatchlistProvider from "./context/WatchlistContext";
import Navbar from "./components/Navbar";
import Searchpage from "./pages/Searchpage";
import { useNavigate } from "react-router-dom";

function App() {
  return (
    <div className="text-gray-400">
      <WatchlistProvider>
        <BrowserRouter>
          
          <Navbar /> 
          <Routes>

            <Route path="/search" element={<Searchpage />} />
            <Route path="/" element={<Home />} />
            <Route path="/anime/:id" element={<Detail />} />
            <Route path="/watchlist" element={<Watchlist />} />

          </Routes>
        </BrowserRouter>
      </WatchlistProvider>
    </div>
  );
}

export default App;
