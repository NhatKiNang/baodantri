import React from "react";
import news from "../data/news";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <h3>Tin nóng</h3>

      {news.map((item) => (
        <div key={item.id} className="side-item">
          {item.title}
        </div>
      ))}
    </aside>
  );
};

export default Sidebar;
