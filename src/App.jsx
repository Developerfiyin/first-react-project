import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [herocount, setHeroCount] = useState(2);
  const [playStatus, setPlayStatus] = useState(false);

  let heroData = [
    { text1: "Dive into", text2: "what you love" },
    { text1: "Indulge", text2: "your passion" },
    { text1: "Give into", text2: "your passions" },
  ];
  return <></>;
}

export default App;
