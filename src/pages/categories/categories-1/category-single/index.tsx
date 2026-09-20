import { Link, useSearchParams } from "react-router-dom";

import BlogSidebar from "@/components/features/BlogSidebar";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";
import { listPosts, posts } from "@/data/blogs";

import BlogCard1 from "@/components/blog-cards/BlogCard1";
import BlogCard4 from "@/components/blog-cards/BlogCard4";

import { useParams } from "react-router-dom";
import MetaComponent from "@/components/common/MetaComponent";
function unslugify(slug) {
  return slug
    .split("-") // Split by dashes
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // Capitalize each word
    .join(" "); // Join back with spaces
}
const metadata = {
  title: "Blog Category || TRIPL — Sri Lanka Travel",
  description: "TRIPL — curated and custom travel journeys through Sri Lanka.",
};
export default function SingleCategoryPage() {
  let params = useParams();
  const category = params.category;

  const filtered =
    posts.filter((elm) => elm.category == unslugify(category)) || posts[0];
  const [searchParams, setSearchParams] = useSearchParams();
  const page = parseInt(searchParams.get("page")) || 1;
  const pages = Math.ceil(filtered.length / 9);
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
              <li>{unslugify(category)}</li>
            </ul>
          </div>
        </div>
        {/* End breadcrumb */}
        {/* page-title */}
        <div className="page-title style-default">
          <div className="tf-container">
            <div className="title d-flex align-items-center gap_16">
              <h1 className="mb_12">{unslugify(category)}</h1>
              <span className="tag text-caption-1 black-on-dark text_white">
                {filtered.length} journeys
              </span>
            </div>
            <p>
              Curated journeys built around this side of the island. <br />
              Any of them can be reshaped around your dates.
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
                  {filtered.length ? (
                    <>
                      <div className="tf-grid-layout lg-col-3 md-col-2">
                        {filtered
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
                    </>
                  ) : (
                    <div className="text-center py-5">
                      <h4 className="mb-2">
                        No results found with this category
                      </h4>
                      <p className="text-muted">
                        Try adjusting your filters or search terms.
                      </p>
                    </div>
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
