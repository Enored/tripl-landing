import MetaComponent from "@/components/common/MetaComponent";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import Cta from "@/components/homes/home-1/Cta";
import EditorsPic from "@/components/homes/home-1/EditorsPic";
import Hero from "@/components/homes/home-1/Hero";
import HighlightPosts from "@/components/homes/home-1/HighlightPosts";
// import LatestPosts from "@/components/homes/home-1/LatestPosts";
import PopularBlogs from "@/components/homes/home-1/PopularBlogs";
import ExperienceTypes from "@/components/homes/home-1/ExperienceTypes";
import BrandSplit from "@/components/homes/home-1/BrandSplit";
import FeatureImageCards from "@/components/homes/home-1/FeatureImageCards";
import SocialPills from "@/components/homes/home-1/SocialPills";
import Testimonials from "@/components/homes/home-1/Testimonials";
const metadata = {
  title: "Home || TRIPL — Sri Lanka Travel",
  description: "TRIPL — curated and custom travel journeys through Sri Lanka.",
};
export default function Homepage1() {
  return (
    <>
      {" "}
      <MetaComponent meta={metadata} />
      <Header1 />
      <Hero />
      <ExperienceTypes />
      <BrandSplit />
      <FeatureImageCards />
      <SocialPills />
      <div className="main-content">
        <PopularBlogs />
        <EditorsPic />
        <Testimonials />
        {/* <LatestPosts /> Stories from the Island */}
        <HighlightPosts />
        <Cta />
      </div>
      <Footer1 />
    </>
  );
}
