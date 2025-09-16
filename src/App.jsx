import { useEffect, useState } from "react";
import "./App.css";

import Hero from "./Component/Hero/Hero";
import Navbar from "./Component/Navbar/Navbar";
import Background from "./Component/Background/background";

const App = () => {
  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);
  useEffect(() => {
    setInterval(() => {
      setHeroCount((count) => {
        return count === 2 ? 0 : count + 1;
      });
    }, 3000);
  }, []);
  let heroData = [
    { text1: "Dive into", text2: "what you love" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to", text2: "your passions" },
  ];
  return (
    <div>
      <Background playStatus={playStatus} heroCount={heroCount} />
      {/* <Background playStatus={playStatus} heroCount={heroCount} /> */}
      {/* <Navbar /> */}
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

export default App;
