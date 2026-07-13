import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import api from "../services/api";
import "../css/AddProperty.css";
import { getToken } from "../utils/auth";

const MAX_IMAGES = 10;

function AddProperty() {
  const navigate = useNavigate();

  // ==========================
  // STATES
  // ==========================

  const [title, setTitle] = useState("");
  const [price, setPrice] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");

  const [propertyType, setPropertyType] = useState("House");

  const [bedrooms, setBedrooms] = useState(3);
  const [bathrooms, setBathrooms] = useState(2);
  const [garage, setGarage] = useState(1);

  const [area, setArea] = useState(1800);

  const [yearBuilt, setYearBuilt] = useState(
    new Date().getFullYear()
  );

  const [amenities, setAmenities] = useState("");

  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);

  // ==========================
  // IMAGE HANDLING
  // ==========================

  // Appends newly-picked files to whatever is already selected, rather
  // than replacing them — so opening the file dialog a second time (to
  // add a few more photos) doesn't wipe out the first batch.
  const handleImageChange = (e) => {
    const newFiles = Array.from(e.target.files);

    setImages((prev) => {
      const combined = [...prev, ...newFiles].slice(0, MAX_IMAGES);
      setPreviewImages(combined.map((file) => URL.createObjectURL(file)));
      return combined;
    });

    // Reset the input so selecting the same file again (after removing
    // it) still fires a change event.
    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => {
      const next = prev.filter((_, i) => i !== index);
      setPreviewImages(next.map((file) => URL.createObjectURL(file)));
      return next;
    });
  };

  // ==========================
  // SUBMIT
  // ==========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formData = new FormData();

    formData.append("title", title);
    formData.append("price", price);
    formData.append("location", location);
    formData.append("description", description);

    formData.append("propertyType", propertyType);

    formData.append("bedrooms", bedrooms);
    formData.append("bathrooms", bathrooms);
    formData.append("garage", garage);

    formData.append("area", area);

    formData.append("yearBuilt", yearBuilt);

    formData.append("amenities", amenities);

    images.forEach((image) => {
      formData.append("images", image);
    });

    try {
      const token = getToken();

      await api.post("/properties", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Property added successfully!");

      navigate("/my-properties");

    } catch (err) {
      console.error(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert("Something went wrong.");
      }
    }
  };
    return (
    <div className="add-property-page">
      <div className="add-property-card">

        <h1>Add Property</h1>

        <p className="subtitle">
          Create a professional listing with detailed information.
        </p>

        <form
          className="property-form"
          onSubmit={handleSubmit}
        >

          <div className="form-group">
            <label>Property Title</label>

            <input
              type="text"
              placeholder="Luxury Villa"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Price ($)</label>

            <input
              type="number"
              placeholder="500000"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Location</label>

            <input
              type="text"
              placeholder="Toronto"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Property Type</label>

            <select
              value={propertyType}
              onChange={(e) =>
                setPropertyType(e.target.value)
              }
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
            <label>Bedrooms</label>

            <input
              type="number"
              value={bedrooms}
              onChange={(e) =>
                setBedrooms(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Bathrooms</label>

            <input
              type="number"
              value={bathrooms}
              onChange={(e) =>
                setBathrooms(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Garage Spaces</label>

            <input
              type="number"
              value={garage}
              onChange={(e) =>
                setGarage(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Area (sqft)</label>

            <input
              type="number"
              value={area}
              onChange={(e) =>
                setArea(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label>Year Built</label>

            <input
              type="number"
              value={yearBuilt}
              onChange={(e) =>
                setYearBuilt(e.target.value)
              }
            />
          </div>

          <div className="form-group full-width">
            <label>Amenities</label>

            <input
              type="text"
              placeholder="Pool, Gym, Balcony, Garden, Security..."
              value={amenities}
              onChange={(e) =>
                setAmenities(e.target.value)
              }
            />
          </div>

          <div className="form-group full-width">
            <label>Description</label>

            <textarea
              placeholder="Describe your property..."
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              required
            />
          </div>

          <div className="form-group full-width">
            <label>Property Images</label>

            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleImageChange}
              disabled={images.length >= MAX_IMAGES}
            />

            <span className="field-hint">
              Hold <strong>Ctrl</strong> (Windows) or <strong>Cmd</strong> (Mac)
              while clicking to select several photos at once — or add more
              in batches by opening this picker again. {images.length}/{MAX_IMAGES} selected.
            </span>
          </div>

          {previewImages.length > 0 && (

            <div className="preview-grid">

              {previewImages.map((image, index) => (

                <div
                  className="preview-card"
                  key={index}
                >
                  <img
                    src={image}
                    alt={`Preview ${index + 1}`}
                  />

                  <button
                    type="button"
                    className="preview-remove-btn"
                    onClick={() => removeImage(index)}
                    aria-label="Remove image"
                  >
                    <X size={14} strokeWidth={2.5} />
                  </button>
                </div>

              ))}

            </div>

          )}

          <button
            className="submit-btn"
            type="submit"
          >
            Publish Property
          </button>

        </form>

      </div>
    </div>
  );
  }

export default AddProperty;