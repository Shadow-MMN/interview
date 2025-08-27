import { Link } from "react-router-dom";

export default function CompanyCard({
  companyName,
  domain,
  rating,
  reviewCount,
}) {
  return (
    <Link className="block" to={`/reviews/${domain}`}>
      <div className="rounded-xl shadow-md hover:shadow-xl hover:shadow-blue-500/10 hover:-translate-y-1 hover:scale-[1.02] active:scale-[0.98] active:shadow-md transition-all duration-200 ease-out p-4 w-full max-w-sm bg-white hover:bg-gray-50 active:bg-gray-100 cursor-pointer">
        <div className="space-y-2">
          <h2 className="text-lg font-semibold hover:text-blue-600 transition-colors duration-150">
            {companyName}
          </h2>
          <p className="text-sm text-gray-500 hover:text-gray-700 transition-colors duration-150">
            {domain}
          </p>

          <div className="flex items-center gap-4 text-sm text-gray-700">
            <p className="hover:text-gray-900 transition-colors duration-150">
              Rating:{" "}
              <span className="font-semibold hover:text-blue-600 transition-colors duration-150">
                {rating}
              </span>
            </p>
            <p className="hover:text-gray-900 transition-colors duration-150">
              <span className="font-semibold hover:text-blue-600 transition-colors duration-150">
                {reviewCount}
              </span>{" "}
              Reviews
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
}
