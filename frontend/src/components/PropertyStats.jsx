import "../css/PropertyStats.css";

function PropertyStats() {
  const stats = [
    {
      number: "15,000+",
      title: "Properties Listed",
      description: "Luxury homes, apartments, villas and commercial spaces.",
    },
    {
      number: "8,500+",
      title: "Happy Clients",
      description: "Thousands of satisfied buyers and sellers worldwide.",
    },
    {
      number: "350+",
      title: "Cities Covered",
      description: "Find your dream property in top locations.",
    },
    {
      number: "12+",
      title: "Years Experience",
      description: "Helping families find their perfect homes.",
    },
  ];

  return (
    <section className="stats-section">

      <div className="stats-header">

  <span className="stats-badge">
    OUR IMPACT
  </span>

  <h2>
    Trusted by Thousands
  </h2>

  <p>
    We make buying and selling properties simple,
    secure and stress-free.
  </p>

</div>

      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div className="stat-card" key={index}>
            <h3>{stat.number}</h3>
            <h4>{stat.title}</h4>
            <p>{stat.description}</p>
          </div>
        ))}
      </div>

    </section>
  );
}

export default PropertyStats;   