import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Building2, DollarSign, Star, Plus } from "lucide-react";
import api from "../services/api";
import OwnerPropertyCard from "../components/OwnerPropertyCard";
import "../css/MyProperties.css";
import { getToken } from "../utils/auth";

function MyProperties() {
  const navigate = useNavigate();

  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  const token = getToken();

  useEffect(() => {
    const loadMyProperties = async () => {
      try {
        const res = await api.get("/properties/my-properties", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setProperties(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      loadMyProperties();
    } else {
      setLoading(false);
    }
  }, [token]);

  const handleEdit = (id) => {
    navigate(`/edit-property/${id}`);
  };

  const handleDelete = async (id) => {
    const confirmed = window.confirm(
      "Delete this property? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      await api.delete(`/properties/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProperties((prev) => prev.filter((p) => p._id !== id));
    } catch (err) {
      console.error(err);
      alert("Failed to delete property. Please try again.");
    }
  };

  const totalListings = properties.length;

  const totalValue = properties.reduce(
    (sum, p) => sum + (Number(p.price) || 0),
    0
  );

  const featuredCount = properties.filter((p) => p.featured).length;

  if (loading) {
    return (
      <div className="dashboard">
        <p className="dashboard-loading">Loading your properties...</p>
      </div>
    );
  }

  if (!token) {
    return (
      <div className="dashboard">
        <div className="empty-state">
          <h2>Please log in</h2>
          <p>You need to be logged in to view your listed properties.</p>
          <Link to="/login" className="empty-btn">
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <div>
          <h1>My Properties</h1>
          <p>Manage the listings you've published on PrimeEstate.</p>
        </div>

        <Link to="/add-property" className="add-property-btn">
          <Plus size={16} strokeWidth={2.2} />
          Add Property
        </Link>
      </div>

      <div className="dashboard-stats-grid">
        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">
            <Building2 size={20} strokeWidth={2} />
          </div>
          <h2>{totalListings}</h2>
          <p>Total Listings</p>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">
            <DollarSign size={20} strokeWidth={2} />
          </div>
          <h2>${totalValue.toLocaleString()}</h2>
          <p>Combined Portfolio Value</p>
        </div>

        <div className="dashboard-stat-card">
          <div className="dashboard-stat-icon">
            <Star size={20} strokeWidth={2} />
          </div>
          <h2>{featuredCount}</h2>
          <p>Featured Listings</p>
        </div>
      </div>

      {properties.length === 0 ? (
        <div className="empty-state">
          <h2>No Properties Listed Yet</h2>
          <p>
            You haven't listed any properties yet. Add your first property
            to start reaching buyers.
          </p>
          <Link to="/add-property" className="empty-btn">
            Add Your First Property
          </Link>
        </div>
      ) : (
        <div className="property-grid">
          {properties.map((property) => (
            <OwnerPropertyCard
              key={property._id}
              property={property}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyProperties;