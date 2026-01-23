import { useEffect, useState } from "react";
import { getRestaurants } from "../services/api";
import RestaurantCard from "../components/RestaurantCard";

function Home() {
  const [restaurants, setRestaurants] = useState([]);
  const [showAll, setShowAll] = useState(false);

  useEffect(() => {
    getRestaurants().then(setRestaurants);
  }, []);

  const displayedRestaurants = showAll
    ? restaurants
    : restaurants.slice(0, 8); 

  return (
    <div className="container">
      <h1>Restaurants</h1>
      <p>All restaurants from Dicoding Restaurant API</p>

      {/* Filter bar */}
      <div className="filter-bar">
        <span className="filter-label">Filter By:</span>

        <label className="filter-item checkbox">
          <input type="checkbox" />
          <span>Open Now</span>
        </label>

        <select className="filter-item">
          <option>Price</option>
          <option>$</option>
          <option>$$</option>
          <option>$$$</option>
        </select>

        <select className="filter-item">
          <option>Categories</option>
        </select>
      </div>

      {/* Grid */}
      <div className="grid">
        {displayedRestaurants.map((item) => (
          <RestaurantCard key={item.id} restaurant={item} />
        ))}
      </div>

      {/* LOAD MORE */}
      {!showAll && restaurants.length > 8 && (
        <div className="load-more-wrapper">
          <button
            className="load-more-btn"
            onClick={() => setShowAll(true)}
          >
            LOAD MORE
          </button>
        </div>
      )}
    </div>
  );
}

export default Home;
