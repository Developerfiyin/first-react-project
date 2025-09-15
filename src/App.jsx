import { useState } from "react";
import background from "./component/Background/background";
import navbar from "./component/navbar/navbar";

const App = () => {
  let HeroData = [
    { text1: "Dive into what ", text2: "you love doing" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to ", text2: "your passion" },
  ];

  const [heroCount, setHeroCount] = useState(2);
  const [playStatus, setPlay] = useState(false);
  return (
    <>
      <div>
        <background playStatus={playStatus} heroCount={heroCount} />
        <navbar />
      </div>
    </>
  );
};
