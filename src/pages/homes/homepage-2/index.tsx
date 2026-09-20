import MetaComponent from "@/components/common/MetaComponent";
import Footer1 from "@/components/footers/Footer1";
import Header2 from "@/components/headers/Header2";
import Categories from "@/components/homes/home-2/Categories";
import Cta from "@/components/homes/home-2/Cta";
import Hero from "@/components/homes/home-2/Hero";
import HighlightPosts from "@/components/homes/home-2/HighlightPosts";
import InstagramPosts from "@/components/homes/home-2/InstagramPosts";
import LatestPosts from "@/components/homes/home-2/LatestPosts";
import PopularBlogs from "@/components/homes/home-2/PopularBlogs";

const metadata = {
  title: "Home 02 || TRIPL — Sri Lanka Travel",
  description: "TRIPL — curated and custom travel journeys through Sri Lanka.",
};
export default function Homepage2() {
  return (
    <>
      {" "}
      <MetaComponent meta={metadata} />
      <Header2 />
      <Hero />
      <div className="main-content">
        <Categories />
        <PopularBlogs />
        <Cta />
        <LatestPosts />
        <HighlightPosts />
        <InstagramPosts />
      </div>
      <Footer1 type={2} parentClass="tf-container w-xxl tf-spacing-8 pt-0" />
    </>
  );
}
