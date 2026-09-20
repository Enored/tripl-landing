import { Link, useSearchParams } from "react-router-dom";

import BlogSidebar from "@/components/features/BlogSidebar";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import { listPosts, posts } from "@/data/blogs";

import BlogCard1 from "@/components/blog-cards/BlogCard1";
import BlogCard4 from "@/components/blog-cards/BlogCard4";
import MetaComponent from "@/components/common/MetaComponent";
import Pagination from "@/components/common/Pagination";
const metadata = {
  title: "Categories 01 || TRIPL — Sri Lanka Travel",
  description: "TRIPL — curated and custom travel journeys through Sri Lanka.",
};
export default function CategoryPage1() {
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get("page")) || 1;
  const pages = Math.ceil(posts.length / 9);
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
          <div className="grid-features-post tf-spacing-1 pt-0">
            <div className="tf-container">
              <div className="row">
                <div className="col-lg-9">
                  {listPosts.map((post, index) => (
                    <BlogCard4 post={post} key={index} />
                  ))}
                  <span className="tf-line" />
                  <div className="tf-grid-layout lg-col-3 md-col-2">
                    {posts
                      .slice((page - 1) * 9, page * 9)
                      .map((post, index) => (
                        <BlogCard1 key={index} post={post} />
                      ))}
                  </div>
                  {pages > 1 ? (
                    <ul className="wg-pagination d-flex justify-content-center gap_12">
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
      </>
      <Footer1 />
    </>
  );
}
