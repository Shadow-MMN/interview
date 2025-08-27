import CompanyCard from "./ComapanyCard";
import Error from "./Error";
import Loading from "./loading";

const SearchResultList = ({ loading, error, results }) => {
  if (loading) return <Loading />;
  if (error) return <Error />;
  return results.length !== 0 ? (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {results.map((result, index) => {
        const { name, domain, rating, review_count } = result;
        return (
          <CompanyCard
            key={index}
            companyName={name}
            domain={domain}
            rating={rating}
            reviewCount={review_count}
          />
        );
      })}
    </div>
  ) : (
    <div>
      <div className="min-h-[70vh] flex items-center justify-center">
        <h2 className="text-4xl text-black">Search Company</h2>
      </div>
    </div>
  );
};

export default SearchResultList;
