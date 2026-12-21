import { Navigate, useParams } from "react-router-dom";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import MetaComponent from "@/components/common/MetaComponent";
import ItineraryPage from "@/components/trips/ItineraryPage";
import { getTrip } from "@/data/trips";
import SinglePostPage1 from "@/pages/blog-single/single-post-1";

export default function TourPage() {
  const { slug } = useParams();
  const trip = getTrip(slug);

  if (!slug) {
    return <Navigate to="/" replace />;
  }

  if (!trip) {
    return <SinglePostPage1 />;
  }

  return (
    <>
      <MetaComponent
        meta={{
          title: `${trip.title} || TRIPL — Sri Lanka Travel`,
          description: `${trip.headline}. ${trip.intro}`,
        }}
      />
      <Header1 />
      <ItineraryPage key={trip.slug} trip={trip} />
      <Footer1 />
    </>
  );
}
