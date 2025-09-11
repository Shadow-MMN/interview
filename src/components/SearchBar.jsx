import axios from "axios";
import { useState } from "react";
import { FaSearch } from "react-icons/fa";
import { toast } from "react-toastify";

const SearchBar = ({ setResults, setLoading, setError }) => {
  const [value, setValue] = useState("");
  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (value === "") {
      setLoading(false);
      return toast.error("Input a value before searching");
    }
    try {
      const response = await axios.get(
        `https://trustpilot-company-and-reviews-data.p.rapidapi.com/company-search?query=${value}&page=1&min_rating=any&min_review_count=any&locale=en-US`,
        {
          headers: {
            "x-rapidapi-host":
              "trustpilot-company-and-reviews-data.p.rapidapi.com",
            "x-rapidapi-key":
              "9a735d8d00msh0d16f1bba590cb9p14fec4jsn538730a23266",
          },
        }
      );
      setResults(response.data?.data?.companies);
      setValue("");
    } catch (error) {
      console.error("Error while fetching data", error);
      toast.error("Couldn't find companies");
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex items-center gap-2 max-w-xl w-full mx-auto my-10 px-3 py-2 rounded-2xl bg-white shadow border border-black"
    >
      <FaSearch className="text-black w-5 h-5 flex-shrink-0" />

      <input
        onChange={(e) => setValue(e.target.value)}
        type="text"
        placeholder="Type to search..."
        className="flex-1 text-base md:text-lg font-semibold bg-transparent focus:outline-none placeholder-gray-500 text-black"
      />

      <button
        type="submit"
        className="px-4 py-2 bg-black text-white font-bold rounded-lg hover:bg-gray-800 hover:shadow-lg hover:shadow-black/20 hover:-translate-y-0.5 hover:scale-[1.02] active:scale-[0.98] active:translate-y-0 active:shadow-md active:bg-gray-900 transition-all duration-200 ease-out cursor-pointer"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
