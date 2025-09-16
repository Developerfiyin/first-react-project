import { useState } from "react";
import Background from "./component/Background/background.jsx";
import Navbar from "./component/navbar/navbar.jsx";
import Hero from "./component/Hero/hero.jsx";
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

export default App();
