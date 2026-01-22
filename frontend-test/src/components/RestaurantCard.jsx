import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {
  return (
    <div className="card">
      <img
        src={`https://restaurant-api.dicoding.dev/images/medium/${restaurant.pictureId}`}
        alt={restaurant.name}
      />

      <div className="card-body">
        <span className="category">Restaurant</span>
        <h3>{restaurant.name}</h3>
        <p>⭐ {restaurant.rating}</p>

        <Link to={`/detail/${restaurant.id}`} className="btn">
          Learn More
        </Link>
      </div>
    </div>
  );
}

export default RestaurantCard;
