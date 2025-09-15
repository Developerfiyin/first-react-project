import { useState } from "react";

export default function App() {
  const app = () => {
    let HeroData = [
      { text1: "Dive into what ", text2: "you love doing" },
      { text1: "Indulge", text2: "your passion" },
      { text1: "Give in to ", text2: "your passion" },
    ];

    const [HeroCount, setHeroCount] = useState(2);
    const [playStatus, setPlay] = useState(false);
    return (
      <>
        <div>
          <background playStatus={playStatus} HeroCount={HeroCount} />
        </div>
      </>
    );
  };
}
