import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { getRestaurantById } from "../services/api";

function Detail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    getRestaurantById(id).then(setRestaurant);
  }, [id]);

  if (!restaurant) return <p className="loading">Loading...</p>;

  return (
    <div className="container detail-wrapper">
      <Link to="/" className="back-btn">← </Link>

      {/* image */}
      <div className="detail-hero">
        <img
          src={`https://restaurant-api.dicoding.dev/images/large/${restaurant.pictureId}`}
          alt={restaurant.name}
        />
      </div>

      {/* info */}
      <div className="detail-info">
        <h1>{restaurant.name}</h1>
        <p className="rating">Rating ⭐ {restaurant.rating}</p>
        <p className="address">
          📍 {restaurant.address}, {restaurant.city}
        </p>
      </div>

      {/* description */}
      <section className="detail-section">
        <h2>Description</h2>
        <p className="description">{restaurant.description}</p>
      </section>

      {/* menu */}
      <section className="detail-section">
        <h2>Menu</h2>

        <div className="menu-grid">
          {/* foods */}
          <div className="menu-card">
            <h3>🍽 Foods</h3>
            <ul>
              {restaurant.menus.foods.map((food) => (
                <li key={food.name}>{food.name}</li>
              ))}
            </ul>
          </div>

          {/* drinks */}
          <div className="menu-card">
            <h3>🥤 Drinks</h3>
            <ul>
              {restaurant.menus.drinks.map((drink) => (
                <li key={drink.name}>{drink.name}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* reviews */}
      <section className="detail-section">
        <h2>Customer Reviews</h2>

        {restaurant.customerReviews.map((review, index) => (
          <div key={index} className="review-card">
            <div className="review-header">
              <strong>{review.name}</strong>
              <span>{review.date}</span>
            </div>
            <p>{review.review}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Detail;
