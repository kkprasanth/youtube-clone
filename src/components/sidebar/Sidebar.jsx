import home from "../../assets/home.png";
import game_icon from "../../assets/game_icon.png";
import automobiles from "../../assets/automobiles.png";
import sports from "../../assets/sports.png";
import entertainment from "../../assets/entertainment.png";
import tech from "../../assets/tech.png";
import music from "../../assets/music.png";
import blogs from "../../assets/blogs.png";
import news from "../../assets/news.png";
import jack from "../../assets/jack.png";
import simon from "../../assets/simon.png";
import tom from "../../assets/tom.png";
import megan from "../../assets/megan.png";
import cameron from "../../assets/cameron.png";

export default function Sidebar({ sidebar }) {
  const sideBarList = [
    { id: 1, imageVal: home, content: "Home" },
    { id: 2, imageVal: game_icon, content: "Gaming" },
    { id: 3, imageVal: automobiles, content: "Automobiles" },
    { id: 4, imageVal: sports, content: "Sports" },
    { id: 5, imageVal: entertainment, content: "Entertainment" },
    { id: 6, imageVal: tech, content: "Technology" },
    { id: 7, imageVal: music, content: "Music" },
    { id: 8, imageVal: blogs, content: "Blogs" },
    { id: 9, imageVal: news, content: "News" },
  ];

  const subscribedList = [
    { id: 1, imageVal: jack, content: "PewDiePie" },
    { id: 2, imageVal: simon, content: "MrBeast" },
    { id: 3, imageVal: tom, content: "Justin Bieber" },
    { id: 4, imageVal: megan, content: "5-Minutes Craft" },
    { id: 5, imageVal: cameron, content: "Nas Daily" },
  ];
  return (
    <div className={`sidebar ${sidebar ? "" : "small-sidebar"}`}>
      <div className="shortcut-links">
        {sideBarList.map((item) => {
          return (
            <div className="side-link" key={item.id}>
              <img src={item.imageVal} alt={item.content} />
              <p>{item.content}</p>
            </div>
          );
        })}
        <hr />
      </div>
      <div className="subscribed-list">
        <h3>Subscribed</h3>
        {subscribedList.map((item) => {
          return (
            <div className="side-link" key={item.id}>
              <img src={item.imageVal} alt={item.content} />
              <p>{item.content}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
