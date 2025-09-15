import { useState } from "react";
import Background from "./src/component/Background";
import Navbar from "./src/component/Navbar";
function App() {
  let heroData = [
    { text1: "Dive into what ", text2: "you love doing" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to ", text2: "your passion" },
  ];

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);
  return (
    <>
      <Background playStatus={playStatus} heroCount={heroCount} />
      <Navbar />
      <hero
        setPlayStatus={setPlayStatus}
        heroCount={heroCount}
        heroData={heroData[heroCount]}
        setHeroCount={setHeroCount}
        playStatus={playStatus}
      />
    </>
  );
}

export default App;
