import { MapPin, Pencil, Trash2 } from "lucide-react";
import "../css/OwnerPropertyCard.css";

const API_BASE_URL = "http://localhost:3000";

function resolveImage(property) {
  const raw =
    property.images && property.images.length > 0
      ? property.images[0]
      : property.image;

  if (!raw) return "https://via.placeholder.com/700x500?text=No+Image";
  if (raw.startsWith("http")) return raw;
  return `${API_BASE_URL}/${raw}`;
}

/**
 * Dashboard card for a property the current user owns.
 * Not clickable-to-detail like the public PropertyCard — surfaces
 * Edit / Delete actions instead of a favorite toggle.
 */
function OwnerPropertyCard({ property, onEdit, onDelete }) {
  const image = resolveImage(property);

  return (
    <div className="owner-card">
      <div className="owner-card-image">
        <img src={image} alt={property.title} />

        <span className="owner-card-badge">
          {property.status || "For Sale"}
        </span>

        <span className="owner-card-price">
          ${Number(property.price).toLocaleString()}
        </span>
      </div>

      <div className="owner-card-content">
        <div className="owner-card-specs">
          <span>{property.bedrooms || 0} bed</span>
          <span className="dot">•</span>
          <span>{property.bathrooms || 0} bath</span>
          <span className="dot">•</span>
          <span>{property.area || 0} sqft</span>
        </div>

        <p className="owner-card-address">
          <MapPin size={14} strokeWidth={2} />
          {property.location}
        </p>

        <h3 className="owner-card-title">{property.title}</h3>

        <span className="owner-card-type">
          {property.propertyType || "House"}
        </span>

        <div className="owner-card-actions">
          <button
            className="owner-edit-btn"
            onClick={() => onEdit && onEdit(property._id)}
          >
            <Pencil size={14} strokeWidth={2} />
            Edit
          </button>
          <button
            className="owner-delete-btn"
            onClick={() => onDelete && onDelete(property._id)}
          >
            <Trash2 size={14} strokeWidth={2} />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default OwnerPropertyCard;