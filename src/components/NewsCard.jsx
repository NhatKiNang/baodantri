import React from "react";

const NewsCard = ({ item }) => {
  return (
    <div className="news-card">
      <img src={item.image} />

      <div className="news-content">
        <h3>{item.title}</h3>
        <p>{item.desc}</p>
      </div>
    </div>
  );
};

export default NewsCard;
