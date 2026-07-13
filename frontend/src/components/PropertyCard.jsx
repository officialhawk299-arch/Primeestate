import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import api from "../services/api";
import "../css/PropertyCard.css";
import { getToken } from "../utils/auth";
// ...
const token = getToken();

function PropertyCard({ property }) {

  const [favorite, setFavorite] = useState(false);

  const token = localStorage.getItem("token");

  const image =
    property.images &&
    property.images.length > 0
      ? property.images[0]
      : property.image
      ? property.image
      : "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=1200";

  useEffect(() => {

    if (!token) return;

    const checkFavorite = async () => {

      try {

        const res = await api.get(
          "/favorites",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        const exists = res.data.some(
          (item) =>
            item.property &&
            item.property._id === property._id
        );

        setFavorite(exists);

      } catch (err) {

        console.log(err);

      }

    };

    checkFavorite();

  }, [property._id]);

  const toggleFavorite = async (e) => {

    e.preventDefault();

    e.stopPropagation();

    if (!token) {

      alert("Please login first.");

      return;

    }

    try {

      if (favorite) {

        await api.delete(
          `/favorites/${property._id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFavorite(false);

      } else {

        await api.post(
          `/favorites/${property._id}`,
          {},
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFavorite(true);

      }

    } catch (err) {

      console.log(err);

    }

  };

  return (

    <Link
      to={`/property/${property._id}`}
      className="property-card"
    >

      <div className="card-image">

        <img
          src={image}
          alt={property.title}
        />

        <div className="property-badge">

          {property.status || "For Sale"}

        </div>

        <button
          className="favorite-button"
          onClick={toggleFavorite}
        >

          {favorite ? "❤️" : "🤍"}

        </button>

        <div className="property-time">

          1 hour

        </div>
              </div>

      {/* ================= CONTENT ================= */}

      <div className="card-content">

        <h2 className="property-price">

          ${Number(property.price).toLocaleString()}

        </h2>

        <div className="property-features">

          <span>

            🛏 {property.bedrooms || 0} bed

          </span>

          <span>

            🛁 {property.bathrooms || 0} bath

          </span>

          <span>

            📐 {property.area || 0} sqft

          </span>

          <span>

            📅 Built in {property.yearBuilt || "2024"}

          </span>

        </div>

        <p className="property-address">

          📍 {property.location}

        </p>

        <h3 className="property-title">

          {property.title}

        </h3>

        <p className="property-description">

          {property.description
            ? property.description.length > 110
              ? property.description.substring(0, 110) + "..."
              : property.description
            : "Beautiful property available for sale."}

        </p>
                <div className="property-footer">

          <div className="property-agent">

            <span className="agent-label">

              Listed By

            </span>

            <span className="agent-name">

              {property.agentName ||
                "PrimeEstate Realty"}

            </span>

          </div>

          <div className="property-type">

            {property.propertyType ||
              "House"}

          </div>

        </div>

        <div className="property-actions">

          <Link
            to={`/property/${property._id}`}
            className="details-button"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            View Details →

          </Link>

          <button
            className="contact-button"
            onClick={(e) => {

              e.preventDefault();

              e.stopPropagation();

              alert(
                "Contact feature coming soon."
              );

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