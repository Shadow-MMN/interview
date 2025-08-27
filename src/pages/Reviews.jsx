import axios from "axios";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";
import Loading from "../components/loading";
import Error from "../components/Error";
import ReviewCard from "../components/ReviewCard";

const Reviews = () => {
  const { domain } = useParams();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reviewData, setReviewData] = useState([]);
  useEffect(() => {
    const fetchReviews = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `https://trustpilot-company-and-reviews-data.p.rapidapi.com/company-reviews?company_domain=${domain}&date_posted=any&locale=en-US`,
          {
            headers: {
              "x-rapidapi-host":
                "trustpilot-company-and-reviews-data.p.rapidapi.com",
              "x-rapidapi-key":
                "9a735d8d00msh0d16f1bba590cb9p14fec4jsn538730a23266",
            },
          }
        );
        console.log(response);
        setReviewData(response.data?.data?.reviews);
      } catch (error) {
        console.error("An error occured while fetching data", error);
        toast.error("Data is not fetched");
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, [domain]);

  if (loading) return <Loading />;
  if (error) return <Error />;
  return reviewData.length !== 0 ? (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 p-6 md:p-12">
      {reviewData.map((review, index) => {
        const {
          review_title,
          review_rating,
          review_time,
          consumer_name,
          consumer_image,
        } = review;
        return (
          <ReviewCard
            key={index}
            reviewerName={consumer_name}
            profilePic={consumer_image}
            rating={review_rating}
            title={review_title}
            datePosted={review_time}
          />
        );
      })}
    </div>
  ) : (
    <div>
      <div className="min-h-[70vh] flex items-center justify-center">
        <h2 className="text-4xl text-black">No Reviews</h2>
      </div>
    </div>
  );
};

export default Reviews;
