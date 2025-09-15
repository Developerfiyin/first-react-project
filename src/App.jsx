import { useState } from "react";
import Background from "./component/Background/Background";
import Navbar from "./component/Navbar/Navbar";
import Hero from "./component/Hero/hero";
function App() {
  let heroData = [
    { text1: "Dive into what ", text2: "you love doing" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to ", text2: "your passion" },
  ];

  const [heroCount, setHeroCount] = useState(0);
  const [playStatus, setPlayStatus] = useState(false);
  useEffect(() => {
    setInterval(() => {
      setHeroCount((count) => {
        return count === 2 ? 0 : count + 1;
      });
    }, 3000);
  }, []);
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
