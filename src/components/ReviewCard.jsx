import StarRating from './StarRating.jsx'

export default function ReviewCard({ review }) {
  return (
    <div className="review-card fade-up">
      <StarRating rating={review.rating} />
      <h4>{review.title}</h4>
      <p>“{review.body}”</p>
      <span className="review-name">{review.name}</span>
    </div>
  )
}
