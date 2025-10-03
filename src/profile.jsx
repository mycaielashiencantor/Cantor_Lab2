import { useState } from "react";
import "./Profile.css";

const scientists = [
  {
    name: "Katherine Johnson",
    src: "https://i.imgur.com/MK3eW3Am.jpg",
    desc: "Pioneering mathematician and NASA trailblazer"
  },
  {
    name: "Galileo Galilei",
    src: "/images/galileo.jpg",
    desc: "Father of modern science and astronomy"
  },
  {
    name: "Ada Lovelace",
    src: "/images/ada.jpg",
    desc: "First computer programmer and visionary mathematician"
  }
];

export default function Profile() {
  const [index, setIndex] = useState(0);

  function next() {
    setIndex((index + 1) % scientists.length);
  }

  function prev() {
    setIndex((index - 1 + scientists.length) % scientists.length);
  }

  return (
    <div className="profile">
      <img src={scientists[index].src} alt={scientists[index].name} />
      <h2>{scientists[index].name}</h2>
      <p>{scientists[index].desc}</p>
      <div className="buttons">
        <button onClick={prev}>⟨ Prev</button>
        <button onClick={next}>Next ⟩</button>
      </div>
    </div>
  );
}
