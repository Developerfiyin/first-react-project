import "./Hero.css";
import arrow from "../../assets/arrow_btn.png";
import playicon from "../../assets/play_icon.png";
import pauseicon from "../../assets/pause_icon.png";

const Hero = ({
  heroData,
  setHeroCount,
  heroCount,
  setPlayStatus,
  playStatus,
}) => {
  return (
    <div className="hero">
      <div className="hero-text">
        <p>{heroData.text1}</p>
        <p>{heroData.text2}</p>
      </div>
      <div className="hero-explorer">
        <p>Explore the features</p>
        <img src={arrow} alt="the arrow icon" />
      </div>
    </div>
  );
};

export default Hero;
