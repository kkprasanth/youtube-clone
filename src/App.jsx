import Navbar from "./components/navbar/Navbar";
import { Routes, Route } from "react-router-dom";
import VideoContent from "./components/video-content-page/VideoContent";
import Home from "./components/Home-page/Home";
import { useState } from "react";



export default function App() {
  const [sidebar, setSidebar] = useState(true)
  return (
    <>
      <Navbar setSidebar={setSidebar} />
      <Routes>
        <Route path="/" element={<Home sidebar={sidebar} />}></Route>
        <Route path="/video/:categoryId/:videoId" element={<VideoContent />}></Route>
      </Routes>
    </>
  );
}
