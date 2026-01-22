import { useEffect, useState } from "react";
import { getRestaurants } from "../services/api";
import RestaurantCard from "../components/RestaurantCard";

function Home() {
  const [restaurants, setRestaurants] = useState([]);

  useEffect(() => {
    getRestaurants().then(setRestaurants);
  }, []);

  return (
    <div className="container">
      <h1>Restaurants</h1>
      <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>

      {/* FILTER BAR (sementara UI dulu) */}
      <div className="filter-bar">
        <label>
          <input type="checkbox" /> Open Now
        </label>

        <select>
          <option>Price</option>
          <option>$</option>
          <option>$$</option>
          <option>$$$</option>
        </select>

        <select>
          <option>Categories</option>
        </select>
      </div>

      {/* GRID */}
      <div className="grid">
        {restaurants.map((item) => (
          <RestaurantCard key={item.id} restaurant={item} />
        ))}
      </div>
    </div>
  );
}

export default Home;
