import "../css/Categories.css";
import { Link } from "react-router-dom";

const categories = [
  { name: "AI & Machine Learning", icon: "🤖" },
  { name: "Python", icon: "🐍" },
  { name: "Web Development", icon: "💻" },
  { name: "Software Engineering", icon: "⚙️" },
  { name: "Testing", icon: "🧪" },
  { name: "Developer Community", icon: "👥" },
  { name: "Career & Growth", icon: "🚀" },
];

function Categories() {
  return (
    <section className="categories-section">
      <div className="section-heading">
        <span>EXPLORE BY INTEREST</span>
        <h2>Explore Event Categories</h2>
        <p>Find events that match your interests and career goals.</p>
      </div>

      <div className="categories-grid">
        {categories.map((category) => (
          <Link
            to={`/events?category=${encodeURIComponent(category.name)}`}
            className="category-card"
            key={category.name}
          >
            <span className="category-icon">{category.icon}</span>
            <h3>{category.name}</h3>
          </Link>
        ))}
      </div>
    </section>
  );
}

export default Categories;