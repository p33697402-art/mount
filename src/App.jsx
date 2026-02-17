import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/section1/Navbar";
import Logo from "./components/section1/LoGo";

import Bg from "./components/section1/BgTemp";
import Lefttext from "./components/section1/lefttext";
import BackgroundImage from "./components/section-2/Backgroun-image";
import LeftSideText from "./components/section-2/left-side-text";
import Background from "./components/section-3/Background";
import Toptext from "./components/section-3/TopText";
import BottomImage from "./components/section-3/Bottom-image";
import Content from "./components/section-4/Content";

 
import Services from "./Service-page/Servicess.jsx";
import Booking from "./Booking-button/Booking.jsx";
import  About  from "./About-page/About.jsx";


const Home = () => {
  return (
    <div className="relative w-full">
      <Bg />
      <Lefttext />

      <div className="relative w-full">
        <BackgroundImage />
        <div className="absolute top-10 left-20 z-30">
          <LeftSideText />
        </div>
      </div>

      <div className="w-full">
        <Background image="/img/bg.png">
          <Toptext title="Our Services" />
          <BottomImage />
        </Background>
      </div>

      <div className="w-full">
        <Content />
      </div>
    </div>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Logo />

      <div className="pt-24">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
};

export default App;
