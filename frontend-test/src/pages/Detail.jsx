import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { getRestaurantById } from "../services/api";

function Detail() {
  const { id } = useParams();
  const [restaurant, setRestaurant] = useState(null);

  useEffect(() => {
    getRestaurantById(id).then(setRestaurant);
  }, [id]);

  if (!restaurant) return <p>Loading...</p>;

  return (
    <div className="container">
      <h1>{restaurant.name}</h1>
      <p>⭐ {restaurant.rating}</p>

      <img
        src={`https://restaurant-api.dicoding.dev/images/medium/${restaurant.pictureId}`}
        alt={restaurant.name}
        style={{ width: "300px", marginBottom: "20px" }}
      />

      <h2>Reviews</h2>
      {restaurant.customerReviews.map((review, index) => (
        <div key={index} style={{ marginBottom: "16px" }}>
          <strong>{review.name}</strong>
          <p>{review.review}</p>
          <small>{review.date}</small>
        </div>
      ))}
    </div>
  );
}

export default Detail;
