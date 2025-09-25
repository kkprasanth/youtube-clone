import { Link } from "react-router-dom";
import thumbnail1 from "../../assets/thumbnail1.png";
import thumbnail2 from "../../assets/thumbnail2.png";
import thumbnail3 from "../../assets/thumbnail3.png";
import thumbnail4 from "../../assets/thumbnail4.png";
import thumbnail5 from "../../assets/thumbnail5.png";
import thumbnail6 from "../../assets/thumbnail6.png";
import thumbnail7 from "../../assets/thumbnail7.png";
import thumbnail8 from "../../assets/thumbnail8.png";

export default function Feed() {
  const feedList = [
    {
      imgVal: thumbnail1,
      imgAlt: "thumbnail 1",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 1,
    },
    {
      imgVal: thumbnail2,
      imgAlt: "thumbnail 2",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 2,
    },
    {
      imgVal: thumbnail3,
      imgAlt: "thumbnail 3",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 3,
    },
    {
      imgVal: thumbnail4,
      imgAlt: "thumbnail 4",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 4,
    },
    {
      imgVal: thumbnail5,
      imgAlt: "thumbnail 5",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 5,
    },
    {
      imgVal: thumbnail6,
      imgAlt: "thumbnail 6",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 6,
    },
    {
      imgVal: thumbnail7,
      imgAlt: "thumbnail 7",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 7,
    },
    {
      imgVal: thumbnail8,
      imgAlt: "thumbnail 8",
      heading: "Best Channel To Learn Web Development",
      channel: "GreatStack",
      views: "15k views | 2 days ago",
      id: 8,
    },
  ];

  return (
    <div className="feed">
      {feedList.map((item) => {
        return (
          <Link to={`video/20/4521`} className="card" key={item.id}>
            <img src={item.imgVal} alt={item.imgAlt} />
            <h2>{item.heading}</h2>
            <h3>{item.channel}</h3>
            <p>{item.views}</p>
          </Link>
        );
      })}
    </div>
  );
}
