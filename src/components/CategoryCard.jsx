import { Link } from 'react-router-dom'

export default function CategoryCard({ category }) {
  return (
    <Link to={`/shop?category=${category.id}`} className="category-card">
      <img src={category.image} alt={category.name} loading="lazy" />
      <div className="cat-body">
        <h3>{category.name}</h3>
        <span>{category.tagline}</span>
      </div>
    </Link>
  )
}
