import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import api from "../services/api";
import "../css/EditProperty.css";
import { getToken } from "../utils/auth";

const API_BASE_URL = "http://localhost:3000";
const MAX_IMAGES = 10;

function resolveImageUrl(path) {
  if (!path) return "";
  return path.startsWith("http") ? path : `${API_BASE_URL}/${path}`;
}

function EditProperty() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const [propertyType, setPropertyType] = useState("House");
  const [status, setStatus] = useState("For Sale");

  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [garage, setGarage] = useState(1);

  const [area, setArea] = useState(1800);

  const [yearBuilt, setYearBuilt] = useState(new Date().getFullYear());

  const [amenities, setAmenities] = useState("");

  const [existingImages, setExistingImages] = useState([]);

  const [newImages, setNewImages] = useState([]);
  const [newImagePreviews, setNewImagePreviews] = useState([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProperty();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchProperty = async () => {
    try {
      const res = await api.get(`/properties/${id}`);
      const property = res.data;

      setTitle(property.title || "");
      setPrice(property.price || "");
      setLocation(property.location || "");
      setDescription(property.description || "");

      setPropertyType(property.propertyType || "House");
      setStatus(property.status || "For Sale");

      setBedrooms(property.bedrooms ?? 3);
      setBathrooms(property.bathrooms ?? 2);
      setGarage(property.garage ?? 1);

      setArea(property.area ?? 1800);
      setYearBuilt(property.yearBuilt || new Date().getFullYear());

      setAmenities(
        Array.isArray(property.amenities)
          ? property.amenities.join(", ")
          : ""
      );

      setExistingImages(
        property.images && property.images.length > 0
          ? property.images
          : property.image
          ? [property.image]
          : []
      );

      setLoading(false);
    } catch (err) {
      console.error(err);
      alert("Failed to load property.");
    }
  };

  // Appends newly-picked files to whatever is already selected, rather
  // than replacing them — so opening the file dialog a second time (to
  // add a few more photos) doesn't wipe out the first batch.
  const handleImageChange = (e) => {
    const pickedFiles = Array.from(e.target.files);

    setNewImages((prev) => {
      const combined = [...prev, ...pickedFiles].slice(0, MAX_IMAGES);
      setNewImagePreviews(combined.map((file) => URL.createObjectURL(file)));
      return combined;
    });

    // Reset the input so selecting the same file again (after removing
    // it) still fires a change event.
    e.target.value = "";
  };

  const removeNewImage = (index) => {
    setNewImages((prev) => {
      const next = prev.filter((_, i) => i !== index);
      setNewImagePreviews(next.map((file) => URL.createObjectURL(file)));
      return next;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("price", price);
    formData.append("location", location);
    formData.append("description", description);

    formData.append("propertyType", propertyType);
    formData.append("status", status);

    formData.append("bedrooms", bedrooms);
    formData.append("bathrooms", bathrooms);
    formData.append("garage", garage);

    formData.append("area", area);
    formData.append("yearBuilt", yearBuilt);

    formData.append("amenities", amenities);

    newImages.forEach((image) => {
      formData.append("images", image);
    });

    try {
      const token = getToken();

      await api.put(`/properties/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Property updated successfully!");
      navigate("/my-properties");
    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Failed to update property.");
      }
    }
  };

  if (loading) {
    return (
      <div className="edit-page">
        <p className="edit-loading">Loading property...</p>
      </div>
    );
  }

  return (
    <div className="edit-page">
      <div className="edit-card">
        <h1>Edit Property</h1>

        <p className="subtitle">
          Update the details of your listing.
        </p>

        <form className="edit-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Property Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Price ($)</label>
            <input
              type="number"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Property Type</label>
            <select
              value={propertyType}
              onChange={(e) => setPropertyType(e.target.value)}
            >
              <option>House</option>
              <option>Apartment</option>
              <option>Villa</option>
              <option>Condo</option>
              <option>Townhouse</option>
              <option>Office</option>
              <option>Land</option>
            </select>
          </div>

          <div className="form-group">
            <label>Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option>For Sale</option>
              <option>For Rent</option>
              <option>Sold</option>
            </select>
          </div>

          <div className="form-group">
            <label>Bedrooms</label>
            <input
              type="number"
              value={bedrooms}
              onChange={(e) => setBedrooms(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Bathrooms</label>
            <input
              type="number"
              value={bathrooms}
              onChange={(e) => setBathrooms(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Garage Spaces</label>
            <input
              type="number"
              value={garage}
              onChange={(e) => setGarage(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Area (sqft)</label>
            <input
              type="number"
              value={area}
              onChange={(e) => setArea(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Year Built</label>
            <input
              type="number"
              value={yearBuilt}
              onChange={(e) => setYearBuilt(e.target.value)}
            />
          </div>

          <div className="form-group full-width">
            <label>Amenities</label>
            <input
              type="text"
              placeholder="Pool, Gym, Balcony, Garden, Security..."
              value={amenities}
              onChange={(e) => setAmenities(e.target.value)}
            />
          </div>

          <div className="form-group full-width">
            <label>Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>

          {existingImages.length > 0 && newImagePreviews.length === 0 && (
            <div className="form-group full-width">
              <label>Current Images</label>
              <div className="preview-grid">
                {existingImages.map((img, index) => (
                  <div className="preview-card" key={index}>
                    <img
                      src={resolveImageUrl(img)}
                      alt={`Current ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="form-group full-width">
            <label>Replace Images (optional)</label>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              disabled={newImages.length >= MAX_IMAGES}
            />
            <span className="field-hint">
              Hold <strong>Ctrl</strong> (Windows) or <strong>Cmd</strong> (Mac)
              while clicking to select several photos at once — or add more in
              batches by opening this picker again. Leave empty to keep the
              current images. {newImages.length}/{MAX_IMAGES} selected.
            </span>
          </div>

          {newImagePreviews.length > 0 && (
            <div className="form-group full-width">
              <label>New Image Preview</label>
              <div className="preview-grid">
                {newImagePreviews.map((image, index) => (
                  <div className="preview-card" key={index}>
                    <img src={image} alt={`New preview ${index + 1}`} />

                    <button
                      type="button"
                      className="preview-remove-btn"
                      onClick={() => removeNewImage(index)}
                      aria-label="Remove image"
                    >
                      <X size={14} strokeWidth={2.5} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button className="update-btn" type="submit">
            Update Property
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditProperty;