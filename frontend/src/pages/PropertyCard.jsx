import { Link } from "react-router-dom";
import { Heart, BedDouble, Bath, Ruler, CalendarDays, MapPin } from "lucide-react";
import "../css/PropertyCard.css";
import { isLoggedIn } from "../utils/auth";
import { useFavorites } from "../context/FavoritesContext";

function PropertyCard({ property }) {
  const loggedIn = isLoggedIn();
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const favorite = isFavorite(property._id);

  const image =
    property.images && property.images.length > 0
      ? property.images[0]
      : property.image
      ? property.image
      : "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200";

  const toggleFavorite = async (e) => {
    e.preventDefault();
    e.stopPropagation();

    if (!loggedIn) {
      alert("Please login first.");
      return;
    }

    try {
      if (favorite) {
        await removeFavorite(property._id);
      } else {
        await addFavorite(property._id);
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <Link to={`/property/${property._id}`} className="property-card">
      <div className="card-image">
        <img src={image} alt={property.title} />

        <div className="property-badge">{property.status || "For Sale"}</div>

        <button
          className={`favorite-button ${favorite ? "active" : ""}`}
          onClick={toggleFavorite}
          title={favorite ? "Remove from Favorites" : "Add to Favorites"}
        >
          <Heart
            size={17}
            strokeWidth={2}
            fill={favorite ? "#B3261E" : "none"}
            color={favorite ? "#B3261E" : "#3A4149"}
          />
        </button>

        <div className="property-time">1 hour</div>
      </div>

      <div className="card-content">
        <h2 className="property-price">${Number(property.price).toLocaleString()}</h2>

        <div className="property-features">
          <span>
            <BedDouble size={15} strokeWidth={2} />
            {property.bedrooms || 0} bed
          </span>
          <span>
            <Bath size={15} strokeWidth={2} />
            {property.bathrooms || 0} bath
          </span>
          <span>
            <Ruler size={15} strokeWidth={2} />
            {property.area || 0} sqft
          </span>
          <span>
            <CalendarDays size={15} strokeWidth={2} />
            Built in {property.yearBuilt || "2024"}
          </span>
        </div>

        <p className="property-address">
          <MapPin size={14} strokeWidth={2} />
          {property.location}
        </p>

        <h3 className="property-title">{property.title}</h3>

        <p className="property-description">
          {property.description
            ? property.description.length > 110
              ? property.description.substring(0, 110) + "..."
              : property.description
            : "Beautiful property available for sale."}
        </p>

        <div className="property-footer">
          <div className="property-agent">
            <span className="agent-label">Listed By</span>
            <span className="agent-name">{property.agentName || "PrimeEstate Realty"}</span>
          </div>
          <div className="property-type">{property.propertyType || "House"}</div>
        </div>

        <div className="property-actions">
          <Link
            to={`/property/${property._id}`}
            className="details-button"
            onClick={(e) => e.stopPropagation()}
          >
            View Details →
          </Link>

          <button
            className="contact-button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              alert("Contact feature coming soon.");
            }}
          >
            Contact
          </button>
        </div>
      </div>
    </Link>
  );
}

export default PropertyCard;