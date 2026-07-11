import "./App.css";

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";
import PhotoTour from "./components/PhotoTour";
import Photos from "./pages/Photos";
import Amenities from "./pages/Amenities";
import Reviews from "./pages/Reviews";
import Location from "./pages/Location";
import InnerHeader from "./components/InnerHeader";

function Home() {
  return (
    <>
      <Header />
      <InnerHeader />
      <Photos />
      <Amenities />
      <Reviews />
      <Location />
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/photo-tour" element={<PhotoTour />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
