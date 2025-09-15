import background from "./component/Background/background";
import { useState } from "react";
const app = () => {
  let HeroData = [
    { text1: "Dive into what ", text2: "you love doing" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give in to ", text2: "your passion" },
  ];

  const [HeroCount, setHeroCouunt] = useState(2);
  const [playStatus, setPlay] = useState(false);
  return (
    <>
      <div>
        <background playStaus={playStatus} HeroCount={HeroCount} />
      </div>
    </>
  );
};
