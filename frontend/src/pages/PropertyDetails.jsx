import PropertyMap from "../components/PropertyMap";
import ImageLightbox from "../components/ImageLightbox";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Images, Check } from "lucide-react";
import api from "../services/api";
import "../css/PropertyDetails.css";

function PropertyDetails() {
  const { id } = useParams();

  const [property, setProperty] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useEffect(() => {
    api
      .get(`/properties/${id}`)
      .then((res) => {
        setProperty(res.data);

        if (res.data.images && res.data.images.length > 0) {
          setSelectedImage(res.data.images[0]);
        } else if (res.data.image) {
          setSelectedImage(res.data.image);
        }
      })
      .catch((err) => {
        console.error(err);
      });
  }, [id]);

  if (!property) {
    return <h2 className="details-loading">Loading...</h2>;
  }

  const images =
    property.images && property.images.length > 0
      ? property.images
      : [property.image || "https://via.placeholder.com/1200x700?text=No+Image"];

  const selectImage = (img) => setSelectedImage(img);

  const openLightbox = (img) => {
    const index = images.indexOf(img);
    setLightboxIndex(index === -1 ? 0 : index);
  };

  const closeLightbox = () => setLightboxIndex(null);

  return (
    <div className="details-container">
      {/* ================= GALLERY ================= */}
      <div className="gallery-section">
        <div className={images.length > 1 ? "gallery-main" : "gallery-main gallery-main-full"}>
          <img
            src={selectedImage}
            alt={property.title}
            className="gallery-main-image"
            onClick={() => openLightbox(selectedImage)}
          />
        </div>

        {images.length > 1 && (
          <div className="gallery-side">
            {images.slice(1, 3).map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${property.title} ${index + 2}`}
                className="gallery-side-image"
                onClick={() => selectImage(img)}
              />
            ))}

            {images.length > 3 && (
              <div className="gallery-more" onClick={() => openLightbox(images[3])}>
                <img src={images[3]} alt="More" className="gallery-side-image dimmed" />
                <span className="gallery-more-label">
                  <Images size={15} strokeWidth={2} />
                  See all {images.length} Photos
                </span>
              </div>
            )}
          </div>
        )}
      </div>

      {images.length > 1 && (
        <div className="thumbnail-strip">
          {images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Thumbnail ${index + 1}`}
              className={
                selectedImage === img ? "thumbnail active-thumbnail" : "thumbnail"
              }
              onClick={() => selectImage(img)}
            />
          ))}
        </div>
      )}

      {lightboxIndex !== null && (
        <ImageLightbox
          images={images}
          activeIndex={lightboxIndex}
          onClose={closeLightbox}
          onNavigate={setLightboxIndex}
        />
      )}

      {/* ================= HEADER ================= */}
      <div className="details-header">
        <div className="details-header-main">
          <h1 className="details-title">{property.title}</h1>
          <p className="details-location">
            <MapPin size={15} strokeWidth={2} />
            {property.location}
          </p>

          <div className="details-price">
            ${Number(property.price).toLocaleString()}
          </div>

          <div className="details-specs">
            <span>{property.bedrooms || 0} bed</span>
            <span className="dot">•</span>
            <span>{property.bathrooms || 0} bath</span>
            <span className="dot">•</span>
            <span>{property.area || 0} sqft</span>
          </div>

          <div className="details-status-row">
            <span className="status-dot" />
            {property.status || "For Sale"}
          </div>
        </div>
      </div>

      {/* ================= BODY (two column) ================= */}
      <div className="details-body">
        {/* -------- LEFT: main content -------- */}
        <div className="details-main">
          {property.description && (
            <p className="details-description">{property.description}</p>
          )}

          <div className="info-table">
            <h2 className="info-table-title">Property Information</h2>

            <div className="info-row">
              <span className="info-label">Property ID</span>
              <span className="info-value">{property._id}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Status</span>
              <span className="info-value">{property.status || "For Sale"}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Price</span>
              <span className="info-value">
                ${Number(property.price).toLocaleString()}
              </span>
            </div>

            <div className="info-row">
              <span className="info-label">Property Type</span>
              <span className="info-value">{property.propertyType || "House"}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Bedrooms</span>
              <span className="info-value">{property.bedrooms || 0}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Bathrooms</span>
              <span className="info-value">{property.bathrooms || 0}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Garage</span>
              <span className="info-value">{property.garage || 0}</span>
            </div>

            <div className="info-row">
              <span className="info-label">Area</span>
              <span className="info-value">{property.area || 0} sqft</span>
            </div>

            <div className="info-row">
              <span className="info-label">Year Built</span>
              <span className="info-value">{property.yearBuilt || "N/A"}</span>
            </div>
          </div>

          {property.amenities && property.amenities.length > 0 && (
            <div className="amenities-section">
              <h3 className="amenities-title">Amenities</h3>
              <div className="amenities-list">
                {property.amenities.map((item, index) => (
                  <span key={index} className="amenity">
                    <Check size={14} strokeWidth={2.5} />
                    {item}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="map-section">
            <h2 className="map-title">
              <MapPin size={18} strokeWidth={2} />
              Property Location
            </h2>
            <PropertyMap address={property.location} title={property.title} />
          </div>
        </div>

        {/* -------- RIGHT: sticky contact sidebar -------- */}
        <div className="details-sidebar">
          <div className="contact-card">
            <h3>Ask About this Home</h3>
            <p className="contact-subtext">
              A PrimeEstate agent will get back to you shortly.
            </p>

            <input type="text" placeholder="Full Name" className="contact-input" />
            <input type="email" placeholder="Email Address" className="contact-input" />
            <input type="tel" placeholder="Phone Number" className="contact-input" />
            <textarea
              className="contact-input contact-textarea"
              defaultValue={`I would like more information regarding the property at ${property.location}`}
            />

            <button className="contact-btn">Contact Agent</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetails;