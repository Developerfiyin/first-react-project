import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { useState } from "react";

// import Background from "./Component/Background/background.jsx";
import Background from "./component/Background/background";
//import Navbar from "./Component/Navbar";
//import Hero from "./Component/Hero";

const App = () => {
  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);

  let heroData = [
    { text1: "Dive into", text2: "what you love" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to", text2: "your passions" },
  ];
  return (
    <div>
      {/* <Background playStatus={playStatus} heroCount={heroCount} /> */}
      <Navbar />
      <Hero
        setPlayStatus={setPlayStatus}
        heroData={heroData}
        heroCount={heroCount}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
      />
    </div>
  );
};
createRoot(document.getElementById("root")).render(
  <>
    <div />
  </>
);
