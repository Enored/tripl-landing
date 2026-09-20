import { Link, useSearchParams } from "react-router-dom";

import BlogSidebar from "@/components/features/BlogSidebar";
import CategoriSlider from "@/components/features/CategoriSlider";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import { featurePosts3 } from "@/data/blogs";

import BlogCard4 from "@/components/blog-cards/BlogCard4";
import MetaComponent from "@/components/common/MetaComponent";
import Pagination from "@/components/common/Pagination";
const metadata = {
  title: "Categories 02 || TRIPL — Sri Lanka Travel",
  description: "TRIPL — curated and custom travel journeys through Sri Lanka.",
};
export default function CategoryPage2() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get("page")) || 1;
  const pages = Math.ceil(featurePosts3.length / 4);
  return (
    <>
      {" "}
      <MetaComponent meta={metadata} />
      <Header1 />
      <>
        {/* breadcrumb */}
        <div className="bg-surface2-color">
          <div className="tf-container">
            <ul className="breadcrumb text-caption-1 text_on-surface-color">
              <li>
                <Link to={`/`} className="link">
                  Home
                </Link>
              </li>
              <li>Destinations</li>
              <li>All Journeys</li>
            </ul>
          </div>
        </div>
        {/* End breadcrumb */}
        {/* page-title */}
        <div className="page-title style-default">
          <div className="tf-container">
            <div className="title d-flex align-items-center gap_16">
              <h1 className="mb_12">All Journeys</h1>
              <span className="tag text-caption-1 black-on-dark text_white">
                30 journeys
              </span>
            </div>
            <p>
              Eight ways into the island — wildlife, hill country, the coast,
              culture and more. <br />
              Every one of them can be reshaped around your dates.
            </p>
          </div>
        </div>
        <div className="main-content">
          <div className="list-features-post sw-layout pt-0 tf-spacing-1">
            <div className="tf-container">
              <CategoriSlider />
              <div className="row">
                <div className="col-lg-9">
                  <div>
                    {featurePosts3
                      .slice((page - 1) * 4, page * 4)
                      .map((post, index) => (
                        <BlogCard4 post={post} key={index} />
                      ))}
                  </div>
                  {pages > 1 ? (
                    <ul className="wg-pagination d-flex gap_12">
                      <Pagination
                        pages={pages}
                        currentPage={page}
                        onPageChange={(newPage) =>
                          setSearchParams({ page: newPage })
                        }
                      />
                    </ul>
                  ) : (
                    ""
                  )}
                </div>
                <div className="col-lg-3">
                  <BlogSidebar />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Footer1 />
      </>
    </>
  );
}
