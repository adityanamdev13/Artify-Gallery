import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./Layout/MainLayout";
import Home from "./pages/Home";
import AboutUs from "./pages/AboutUs";
import OpenPhoto from "./pages/OpenPhoto";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import Favourites from "./pages/Favourites";


function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="/about-us" element={<AboutUs />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/fav" element={<Favourites />} />
            <Route path="/photo/:id" element={<OpenPhoto/>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
