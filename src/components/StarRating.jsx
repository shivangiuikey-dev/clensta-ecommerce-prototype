import { StarIcon } from './Icons.jsx'

export default function StarRating({ rating = 0, size = 14 }) {
  const stars = [0, 1, 2, 3, 4]
  return (
    <span className="stars" style={{ display: 'inline-flex', gap: 2 }} aria-label={`${rating} out of 5 stars`}>
      {stars.map((i) => (
        <StarIcon key={i} width={size} height={size} filled={i < Math.round(rating)} />
      ))}
    </span>
  )
}
