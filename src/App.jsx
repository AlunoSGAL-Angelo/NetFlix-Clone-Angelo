import "./App.css";
import React from "react";
import MovieRow from "./components/MovieRow";
import { useEffect, useState } from "react";
import Tmdb from "./Tmdb";
import FeaturedMovie from "./components/FeaturedMovie";
import NavBar from "./components/Header";
import Footer from "./components/Footer";

function App() {
  const [movieList, setMovieList] = useState([]);

  useEffect(() => {
    const loadAll = async () => {
      let list = await Tmdb.getHomeList();
      setMovieList(list);
      console.log(list);
    };
    loadAll();
  }, []);

  return (
    <div className="page">
      <NavBar />
      <FeaturedMovie movieId={950387} />
      <section className="lists">
        {movieList.map((item, key) => {
          return (
            <div key={key}>
              <MovieRow title={item.title} items={item.items} />
            </div>
          );
        })}
      </section>
      <Footer />
    </div>
  );
}

export default App;
