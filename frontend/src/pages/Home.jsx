import { useEffect, useState } from "react";
import api from "../services/api";
import "../css/Home.css";

import {
  Star,
  MapPin,
  Search,
  Home as HomeIcon,
  DollarSign,
  ShieldCheck,
  Handshake,
} from "lucide-react";

import PropertyCard from "../components/PropertyCard";
import PropertyCategories from "../components/PropertyCategories";
import PropertyStats from "../components/PropertyStats";

function Home() {
  const [properties, setProperties] = useState([]);

  // Search Filters
  const [location, setLocation] = useState("");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const [propertyType, setPropertyType] = useState("");
  const [bedrooms, setBedrooms] = useState("");
  const [bathrooms, setBathrooms] = useState("");

  // Fetch Properties
  const fetchProperties = async () => {
    try {
      const res = await api.get("/properties", {
        params: {
          location,
          minPrice,
          maxPrice,
          propertyType,
          bedrooms,
          bathrooms,
        },
      });

      setProperties(res.data);

    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchProperties();
  }, []);
    return (
    <div className="home-container">

      {/* ================= HERO ================= */}

      <section className="hero">

        <div className="hero-overlay"></div>

        <div className="hero-content">

          <span className="hero-badge">
            <Star size={14} strokeWidth={2} fill="#f59e0b" color="#f59e0b" />
            Trusted Real Estate Agency
          </span>

          <h1>
            Find Your Perfect
            <br />
            Dream Home
          </h1>

          <p>
            Browse luxury villas, apartments, family homes,
            commercial spaces and investment properties from
            verified real estate agents.
          </p>

        </div>

        {/* ================= SEARCH ================= */}

        <div className="search-card">

          <div className="search-input-icon">
            <MapPin size={16} strokeWidth={2} />
            <input
              type="text"
              placeholder="Enter City or Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
            />
          </div>

          <select
            value={propertyType}
            onChange={(e) =>
              setPropertyType(e.target.value)
            }
          >
            <option value="">Property Type</option>
            <option value="House">House</option>
            <option value="Apartment">Apartment</option>
            <option value="Villa">Villa</option>
            <option value="Condo">Condo</option>
            <option value="Townhouse">Townhouse</option>
            <option value="Office">Office</option>
            <option value="Land">Land</option>
          </select>

          <select
            value={bedrooms}
            onChange={(e) =>
              setBedrooms(e.target.value)
            }
          >
            <option value="">Bedrooms</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
            <option value="5">5+</option>
          </select>

          <select
            value={bathrooms}
            onChange={(e) =>
              setBathrooms(e.target.value)
            }
          >
            <option value="">Bathrooms</option>
            <option value="1">1+</option>
            <option value="2">2+</option>
            <option value="3">3+</option>
            <option value="4">4+</option>
          </select>

          <input
            type="number"
            placeholder="Minimum Price"
            value={minPrice}
            onChange={(e) =>
              setMinPrice(e.target.value)
            }
          />

          <input
            type="number"
            placeholder="Maximum Price"
            value={maxPrice}
            onChange={(e) =>
              setMaxPrice(e.target.value)
            }
          />

          <button onClick={fetchProperties}>
            <Search size={16} strokeWidth={2.2} />
            Search Properties
          </button>

        </div>

      </section>

      {/* ================= PROPERTY CATEGORIES ================= */}

      <PropertyCategories />

      {/* ================= PROPERTY STATS ================= */}

      <PropertyStats />

      {/* ================= FEATURED PROPERTIES ================= */}

      <section className="property-section">

        <div className="section-header">

          <div>

            <h2>Featured Properties</h2>

            <p>
              {properties.length} premium properties available
            </p>

          </div>

          <button className="view-all-btn">
            View All Properties →
          </button>

        </div>

        <div className="properties-grid">

          {properties.map((property) => (
            <PropertyCard
              key={property._id}
              property={property}
            />
          ))}

        </div>

      </section>
            {/* ================= WHY CHOOSE US ================= */}

      <section className="features-section">

        <div className="section-title">
          <h2>Why Choose Our Agency</h2>
          <p>
            We provide a premium real estate experience from searching
            to closing the deal.
          </p>
        </div>

        <div className="features-grid">

          <div className="feature-box">
            <div className="feature-icon">
              <HomeIcon size={26} strokeWidth={2} color="white" />
            </div>

            <h3>Premium Listings</h3>

            <p>
              Browse verified luxury homes, apartments,
              villas and commercial properties.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon">
              <DollarSign size={26} strokeWidth={2} color="white" />
            </div>

            <h3>Best Market Prices</h3>

            <p>
              Compare thousands of listings and find
              properties that fit your budget.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon">
              <ShieldCheck size={26} strokeWidth={2} color="white" />
            </div>

            <h3>Verified Properties</h3>

            <p>
              Every listing is reviewed to ensure
              authenticity and trust.
            </p>
          </div>

          <div className="feature-box">
            <div className="feature-icon">
              <Handshake size={26} strokeWidth={2} color="white" />
            </div>

            <h3>Professional Agents</h3>

            <p>
              Connect directly with experienced real
              estate professionals.
            </p>
          </div>

        </div>

      </section>

      {/* ================= TESTIMONIALS ================= */}

      <section className="testimonial-section">

        <div className="section-title">
          <h2>What Our Clients Say</h2>
        </div>

        <div className="testimonial-grid">

          <div className="testimonial-card">

            <p>
              "The entire buying process was smooth and
              professional. Highly recommended!"
            </p>

            <div className="star-row">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} strokeWidth={0} fill="#f59e0b" />
              ))}
            </div>

            <span>Michael Johnson</span>

          </div>

          <div className="testimonial-card">

            <p>
              "I found my dream apartment within a week.
              The listings were genuine and well managed."
            </p>

            <div className="star-row">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} strokeWidth={0} fill="#f59e0b" />
              ))}
            </div>

            <span>Sarah Williams</span>

          </div>

          <div className="testimonial-card">

            <p>
              "Excellent customer service and beautiful
              properties. I would definitely use this
              agency again."
            </p>

            <div className="star-row">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={15} strokeWidth={0} fill="#f59e0b" />
              ))}
            </div>

            <span>David Brown</span>

          </div>

        </div>

      </section>

      {/* ================= CALL TO ACTION ================= */}

      <section className="cta-section">

        <h2>
          Ready to Find Your Dream Home?
        </h2>

        <p>
          Browse hundreds of verified listings and connect
          with trusted real estate professionals today.
        </p>

        <button className="cta-btn">
          Browse Properties
        </button>

      </section>

    </div>
  );
}

export default Home;