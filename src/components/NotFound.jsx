import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-black px-4">
      <h1 className="text-6xl font-bold mb-4">404</h1>
      <p className="text-lg mb-6 text-center">
        Oops! The page you’re looking for doesn’t exist.
      </p>
      <Link
        to="/"
        className="px-4 py-2 bg-black text-white font-bold rounded-lg hover:bg-gray-800 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] active:translate-y-0 active:shadow-md active:bg-gray-900 transition-all duration-200 ease-out cursor-pointer"
      >
        Go Back Home
      </Link>
    </div>
  );
}
