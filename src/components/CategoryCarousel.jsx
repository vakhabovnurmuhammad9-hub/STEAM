import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { games, allGenres } from "../data/games.js";
import { gradientStyle, capsuleImg } from "../utils.js";

export default function CategoryCarousel() {
  const { t } = useTranslation();
  const trackRef = useRef(null);

  const tiles = allGenres.map((genre) => {
    const rep = games.find((g) => g.genre === genre);
    return { genre, rep };
  });

  const scroll = (dir) => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: dir * 320, behavior: "smooth" });
    }
  };

  return (
    <div className="category-carousel">
      <button className="cat-arrow left" onClick={() => scroll(-1)} aria-label="Prev">
        ‹
      </button>
      <div className="cat-track" ref={trackRef}>
        {tiles.map(({ genre, rep }) => (
          <div className="cat-tile" key={genre} style={gradientStyle(rep.gradient)}>
            <img
              src={capsuleImg(rep.appid)}
              alt=""
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
            <div className="cat-tile-scrim" />
            <span className="cat-tile-label">{t(`genres.${genre}`)}</span>
          </div>
        ))}
      </div>
      <button className="cat-arrow right" onClick={() => scroll(1)} aria-label="Next">
        ›
      </button>
    </div>
  );
}
