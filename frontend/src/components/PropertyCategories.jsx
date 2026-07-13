import "../css/PropertyCategories.css";

function PropertyCategories() {
  const categories = [
    {
      title: "Apartments",
      image:
        "https://i.pinimg.com/1200x/72/be/54/72be547128a44dba4d35f0342077b883.jpg",
      
    },
    {
      title: "Luxury Villas",
      image:
        "https://i.pinimg.com/1200x/19/50/b2/1950b228d7c2b8602147933c3f34959b.jpg",
      
    },
    {
      title: "Family Homes",
      image:
        "https://i.pinimg.com/1200x/97/54/4c/97544c66bc176d2b24a288b7ae5ca91f.jpg",
      
    },
    {
      title: "Commercial",
      image:
        "https://i.pinimg.com/736x/06/a7/a4/06a7a42a44eecb0e4ca8dccfbb4b6d0e.jpg",
      
    },
  ];

  return (
    <section className="categories-section">
      <div className="section-header">
        <div>
          <h2>Browse By Property Type</h2>
          <p>Explore properties that fit your lifestyle.</p>
        </div>
      </div>

      <div className="categories-grid">
        {categories.map((item) => (
          <div className="category-card" key={item.title}>
            <img src={item.image} alt={item.title} />

            <div className="category-overlay">
              <h3>{item.title}</h3>
              <p>{item.count}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PropertyCategories;