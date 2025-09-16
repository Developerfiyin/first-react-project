import "./Background.css";
import video from "../../assets/video1.mp4";
import image1 from "../../assets/image1.png";
import image2 from "../../assets/image2.png";
import image3 from "../../assets/image3.png";

function Background({ playStatus, heroCount }) {
  if (playStatus) {
    return (
      <video
        className="background"
        autoPlay
        loop
        muted
        src={video}
        typeof="video/mp.4"
      ></video>
    );
  } else if (heroCount === 0) {
    return <img src={image1} className="background" alt="the first image" />;
  }
  return;
}
export default Background;
