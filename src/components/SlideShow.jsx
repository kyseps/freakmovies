

import { Swiper, SwiperSlide } from "swiper/react";

import { Navigation} from "swiper/modules";
import "swiper/css/navigation";
import "swiper/css";
import "../styleswiper.css";
import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";
import { NavLink } from "react-router-dom";
import SlideshowCard from "./slideshowCard/SlideshowCard";

export default function SlideShow() {
  const [trendingMovies, setTrendingMovies] = useState([]);
  useEffect(() => {
    getTrendingMovies();
  }, []);

  async function getTrendingMovies() {
    const { data } = await axios.get(
      "https://api.themoviedb.org/3/trending/movie/week?api_key=e53bab22614cda1579762df1ee0a0c4b"
    );
    setTrendingMovies(data.results);
  }

  return (
    <div>
      <Swiper
        navigation={true}
        modules={[Navigation]}
        className="mySwiper"
        autoplay
      >
        {trendingMovies.map((item) => {
          return (
            <SwiperSlide key={item.id}>
              <NavLink to={`/movie/${item.id}`}>
                <SlideshowCard item={item} />
              </NavLink>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
}
