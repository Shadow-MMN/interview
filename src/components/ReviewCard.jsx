import { FaStar, FaRegStar } from "react-icons/fa";

export default function ReviewCard({ review }) {
  const {
    reviewerName = "Anonymous",
    profilePic,
    rating = 0,
    title = "No Title",
    content = "No content available.",
    datePosted,
    helpful = 0,
    unhelpful = 0,
  } = review || {};

  // Format date nicely
  const formattedDate = datePosted
    ? new Date(datePosted).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric",
      })
    : "Unknown date";

  return (
    <div className="w-full max-w-md bg-white border border-black rounded-2xl shadow p-4 flex flex-col gap-3">
      {/* Reviewer Info */}
      <div className="flex items-center gap-3">
        <img
          src={profilePic || "/default-avatar.png"}
          alt={reviewerName}
          className="w-12 h-12 rounded-full object-cover border border-black"
        />
        <div>
          <p className="font-semibold text-black">{reviewerName}</p>
          <p className="text-xs text-gray-600">{formattedDate}</p>
        </div>
      </div>

      {/* Star Rating */}
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, i) =>
          i < rating ? (
            <FaStar key={i} className="text-black" />
          ) : (
            <FaRegStar key={i} className="text-black" />
          )
        )}
        <span className="ml-2 text-sm text-gray-700">{rating}/5</span>
      </div>

      {/* Review Title + Content */}
      <div>
        <h3 className="font-bold text-lg text-black">{title}</h3>
        <p className="text-sm text-gray-800 mt-1">{content}</p>
      </div>

      {/* Helpful / Unhelpful */}
      {(helpful || unhelpful) && (
        <div className="flex gap-4 text-xs text-gray-600">
          <span>👍 Helpful: {helpful}</span>
          <span>👎 Unhelpful: {unhelpful}</span>
        </div>
      )}
    </div>
  );
}
