import React from "react";
import news from "../data/news";

const HeroNews = () => {
  const hero = news[0];

  return (
    <div className="hero">
      <img src={hero.image} />

      <div className="hero-content">
        <h1>{hero.title}</h1>
        <p>{hero.desc}</p>
      </div>
    </div>
  );
};

export default HeroNews;
