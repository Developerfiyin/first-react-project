import "./background.css";
import video from "./src/assets/video1.mp4";
import image1 from "./src/assets/image1.png";
import image2 from "./src/assets/.image2.png";
import image3 from "./src/assets/image3.png";

const background = ({ playStatus, heroCount }) => {
  if (playStatus) {
    return (
      <video
        className="background"
        src={video}
        autoPlay
        loop
        muted
        typeof="video1.mp4"
      ></video>
    );
  } else if (heroCount === 0) {
    return (
      <img src={image1} alt="the first car image" className="background" />
    );
  } else if (heroCount === 1) {
    return (
      <img src={image2} alt="the second car image" className="background" />
    );
  } else if (heroCount === 2) {
    return <img src={image3} alt="the third image" className="background" />;
  }
};
export default background;
