import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MapPin, Search, RotateCcw } from "lucide-react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import "../css/Properties.css";

function Properties() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [properties, setProperties] = useState([]);

  const [location, setLocation] = useState(searchParams.get("location") || "");
  const [propertyType, setPropertyType] = useState(searchParams.get("type") || "");
  const [bedrooms, setBedrooms] = useState(searchParams.get("bedrooms") || "");
  const [bathrooms, setBathrooms] = useState(searchParams.get("bathrooms") || "");
  const [minPrice, setMinPrice] = useState(searchParams.get("minPrice") || "");
  const [maxPrice, setMaxPrice] = useState(searchParams.get("maxPrice") || "");
  const [sort, setSort] = useState("newest");

  const fetchProperties = async (overrides = {}) => {
    const filters = {
      location,
      propertyType,
      bedrooms,
      bathrooms,
      minPrice,
      maxPrice,
      ...overrides,
    };

    try {
      const res = await api.get("/properties", { params: filters });

      let data = [...res.data];

      if (sort === "low") {
        data.sort((a, b) => a.price - b.price);
      }

      if (sort === "high") {
        data.sort((a, b) => b.price - a.price);
      }

      if (sort === "newest") {
        data.reverse();
      }

      setProperties(data);
    } catch (err) {
      console.log(err);
    }
  };

  // Re-sync filters whenever the URL query params change
  // (e.g. user searches again from the navbar/hero SearchBar while on this page)
  useEffect(() => {
    const urlLocation = searchParams.get("location") || "";
    const urlType = searchParams.get("type") || "";
    const urlBedrooms = searchParams.get("bedrooms") || "";
    const urlBathrooms = searchParams.get("bathrooms") || "";
    const urlMinPrice = searchParams.get("minPrice") || "";
    const urlMaxPrice = searchParams.get("maxPrice") || "";

    setLocation(urlLocation);
    setPropertyType(urlType);
    setBedrooms(urlBedrooms);
    setBathrooms(urlBathrooms);
    setMinPrice(urlMinPrice);
    setMaxPrice(urlMaxPrice);

    fetchProperties({
      location: urlLocation,
      propertyType: urlType,
      bedrooms: urlBedrooms,
      bathrooms: urlBathrooms,
      minPrice: urlMinPrice,
      maxPrice: urlMaxPrice,
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams]);

  const handleManualSearch = () => {
    // Keep the URL in sync so filters are shareable/bookmarkable
    const params = new URLSearchParams();
    if (location) params.set("location", location);
    if (propertyType) params.set("type", propertyType);
    if (bedrooms) params.set("bedrooms", bedrooms);
    if (bathrooms) params.set("bathrooms", bathrooms);
    if (minPrice) params.set("minPrice", minPrice);
    if (maxPrice) params.set("maxPrice", maxPrice);
    setSearchParams(params);
  };

  const handleReset = () => {
    setLocation("");
    setPropertyType("");
    setBedrooms("");
    setBathrooms("");
    setMinPrice("");
    setMaxPrice("");
    setSort("newest");
    setSearchParams({});
  };

  return (
    <div className="properties-page">
      <div className="properties-header">
        <h1>Browse Properties</h1>
        <p>Discover luxury homes, apartments and villas.</p>
      </div>

      {/* ================= FILTER BAR ================= */}

      <div className="filter-card">
        <div className="filter-field-icon">
          <MapPin size={16} />
          <input
            type="text"
            placeholder="Location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
          />
        </div>

        <select
          value={propertyType}
          onChange={(e) => setPropertyType(e.target.value)}
        >
          <option value="">Property Type</option>
          <option>House</option>
          <option>Apartment</option>
          <option>Villa</option>
          <option>Condo</option>
          <option>Commercial</option>
        </select>

        <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)}>
          <option value="">Bedrooms</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
          <option value="5">5+</option>
        </select>

        <select value={bathrooms} onChange={(e) => setBathrooms(e.target.value)}>
          <option value="">Bathrooms</option>
          <option value="1">1+</option>
          <option value="2">2+</option>
          <option value="3">3+</option>
          <option value="4">4+</option>
        </select>

        <input
          type="number"
          placeholder="Min Price"
          value={minPrice}
          onChange={(e) => setMinPrice(e.target.value)}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
        />

        <select value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>

        <button className="search-btn" onClick={handleManualSearch}>
          <Search size={16} strokeWidth={2} />
          Search Properties
        </button>
      </div>

      {/* ================= RESULTS ================= */}

      <div className="results-header">
        <h3>{properties.length} Properties Found</h3>
      </div>

      {/* ================= PROPERTIES GRID ================= */}

      <div className="properties-grid">
        {properties.length > 0 ? (
          properties.map((property) => (
            <PropertyCard key={property._id} property={property} />
          ))
        ) : (
          <div className="no-properties">
            <h2>No Properties Found</h2>
            <p>Try changing your filters or search in another location.</p>
            <button className="search-btn" onClick={handleReset}>
              <RotateCcw size={16} strokeWidth={2} />
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Properties;