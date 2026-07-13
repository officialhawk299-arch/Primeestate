import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import api from "../services/api";
import PropertyCard from "../components/PropertyCard";
import "../css/Favorites.css";
import { getToken } from "../utils/auth";

function Favorites() {

  const [favorites, setFavorites] = useState([]);

  const token = getToken();

  useEffect(() => {

    const loadFavorites = async () => {

      try {

        const res = await api.get(
          "/favorites",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setFavorites(res.data);

      }

      catch (err) {

        console.error(err);

      }

    };

    if (token) {

      loadFavorites();

    }

  }, [token]);

  return (

    <div className="favorites-page">

      <div className="favorites-header">

        <h1>

          My Favorites

        </h1>

        <p>

          {favorites.length} saved properties

        </p>

      </div>

      <div className="favorites-grid">
                {favorites.length === 0 ? (

          <div className="favorites-empty">

            <Heart
              size={44}
              strokeWidth={1.5}
              className="favorites-empty-icon"
            />

            <h2>

              No Favorites Yet

            </h2>

            <p>

              Start browsing properties and click the heart icon
              to save your favorite homes.

            </p>

          </div>

        ) : (

          favorites.map((item) => (

            <PropertyCard
              key={item._id}
              property={item.property}
            />

          ))

        )}
              </div>

    </div>

  );

}

export default Favorites;