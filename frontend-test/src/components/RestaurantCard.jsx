import { Link } from "react-router-dom";

function RestaurantCard({ restaurant }) {

  // open close (asumsi)
  const isOpenNow = () => {
    const hour = new Date().getHours();
    return hour >= 8 && hour <= 21; 
  };

  // star rating
  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const totalStars = 5;

    return (
      <>
        {[...Array(totalStars)].map((_, index) => (
          <span key={index}>
            {index < fullStars ? "★" : "☆"}
          </span>
        ))}
      </>
    );
  };

  return (
    <div className="card">
      {/* image */}
      <img
        src={`https://restaurant-api.dicoding.dev/images/medium/${restaurant.pictureId}`}
        alt={restaurant.name}
        className="card-img"
      />

      <div className="card-body">
        {/* Restoname */}
        <h3 className="card-title">{restaurant.name}</h3>

        {/* rating + status */}
        <div className="rating-row">
          <div className="stars">
            {renderStars(restaurant.rating)}
          </div>

          <span className={`status ${isOpenNow() ? "open" : "closed"}`}>
            ● {isOpenNow() ? "OPEN NOW" : "CLOSED"}
          </span>
        </div>

        {/* button */}
        <Link to={`/detail/${restaurant.id}`} className="btn">
          LEARN MORE
        </Link>
      </div>
    </div>
  );
}

export default RestaurantCard;
