<div className="categories-grid">
  {categories.map((item) => (
    <div className="category-card" key={item.title}>
      <div className="category-image-wrap">
        <img src={item.image} alt={item.title} />
      </div>

      <div className="category-caption">
        <h3>{item.title}</h3>
        <p>{item.count}</p>
      </div>
    </div>
  ))}
</div>