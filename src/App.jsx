import Header from "./components/Header";
import HeroNews from "./components/HeroNews";
import NewsCard from "./components/NewsCard";
import Sidebar from "./components/Sidebar";
import ChatBox from "./components/ChatBox";
import Footer from "./components/Footer";
import news from "./data/news";

import "./App.css";

function App() {
  return (
    <div>
      <Header />

      <HeroNews />

      <div className="container">
        <div className="news-list">
          {news.map((item) => (
            <NewsCard key={item.id} item={item} />
          ))}
        </div>

        <Sidebar />
      </div>

      <ChatBox />

      <Footer />
    </div>
  );
}

export default App;
