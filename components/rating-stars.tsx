"use client"

interface RatingStarsProps {
  rating: number
  maxRating?: number
  size?: "sm" | "md" | "lg"
  interactive?: boolean
  onRate?: (rating: number) => void
}

export default function RatingStars({
  rating,
  maxRating = 5,
  size = "md",
  interactive = false,
  onRate,
}: RatingStarsProps) {
  const sizeClasses = {
    sm: "text-sm",
    md: "text-lg",
    lg: "text-2xl",
  }

  return (
    <div className="flex gap-1">
      {Array.from({ length: maxRating }).map((_, i) => (
        <button
          key={i}
          onClick={() => interactive && onRate?.(i + 1)}
          disabled={!interactive}
          className={`${sizeClasses[size]} ${interactive ? "cursor-pointer" : "cursor-default"}`}
        >
          {i < Math.floor(rating) ? "★" : i < rating ? "⭐" : "☆"}
        </button>
      ))}
    </div>
  )
}
