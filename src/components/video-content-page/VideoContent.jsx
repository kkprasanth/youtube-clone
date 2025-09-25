import PlayVideo from "./PlayVideo";
import Recommended from "./Recommended";


export default function VideoContent() {
  return (
    <div className="play-container">
      <PlayVideo />
      <Recommended />
    </div>
  );
}
