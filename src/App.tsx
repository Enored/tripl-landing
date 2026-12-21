import "../public/scss/main.scss";
import "./styles/tripl-clean.css";
import { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
// Providers & Common

const ScrollTop = lazy(() => import("@/components/common/ScrollTop"));
const ScrollTopBehaviour = lazy(
  () => import("./components/common/ScrolltoToBehaviour")
);

// Modals
const SearchModal = lazy(() => import("@/components/modals/SearchModal"));
const MobileMenu = lazy(() => import("@/components/modals/MobileMenu"));

// Pages
const Homepage1 = lazy(() => import("./pages"));
// const Homepage2 = lazy(() => import("./pages/homes/homepage-2"));
// const Homepage3 = lazy(() => import("./pages/homes/homepage-3"));

const CategoryPage1 = lazy(() => import("./pages/categories/categories-1"));
const CategoryPage2 = lazy(() => import("./pages/categories/categories-2"));
const SingleCategoryPage = lazy(
  () => import("./pages/categories/categories-1/category-single")
);

const SinglePostPage1 = lazy(() => import("./pages/blog-single/single-post-1"));
const TourPage = lazy(() => import("./pages/tours"));
const SinglePostPage2 = lazy(() => import("./pages/blog-single/single-post-2"));

const AboutPage = lazy(() => import("./pages/about"));
const ContactPage = lazy(() => import("./pages/contact"));

import { Route, Routes } from "react-router-dom";
export default function App() {
  return (
    <>
      <ErrorBoundary
        fallbackRender={({ error, resetErrorBoundary }) => (
          <div
            className="d-flex flex-column align-items-center justify-content-center"
            style={{ height: "100vh" }}
          >
            <h2>Something went wrong.</h2>
            <pre style={{ color: "red" }}>{error.message}</pre>
            <button
              className="btn btn-primary mt-3"
              onClick={resetErrorBoundary}
            >
              Try again
            </button>
          </div>
        )}
      >
        <Suspense
          fallback={
            <div
              className="position-fixed top-0 start-0 h-100 d-flex justify-content-center align-items-center bg-white"
              style={{ zIndex: 1050, width: "100vw" }}
            >
              <div
                className="spinner-border text-primary"
                role="status"
                style={{ width: "3rem", height: "3rem" }}
              >
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          }
        >
          <div id="wrapper">
            {" "}
            <Routes>
              <Route path="/">
                <Route index element={<Homepage1 />} />
                {/* <Route path="homepage-2" element={<Homepage2 />} /> */}
                {/* <Route path="homepage-3" element={<Homepage3 />} /> */}
                <Route path="experiences" element={<CategoryPage1 />} />
                <Route path="categories-1" element={<CategoryPage1 />} />
                <Route
                  path="categories-1/:category"
                  element={<SingleCategoryPage />}
                />
                <Route path="categories-2" element={<CategoryPage2 />} />

                <Route path="tours/:slug" element={<TourPage />} />
                <Route path="single-post-1/:id" element={<SinglePostPage1 />} />
                <Route path="single-post-2/:id" element={<SinglePostPage2 />} />
                <Route path="about" element={<AboutPage />} />
                <Route path="contact" element={<ContactPage />} />
              </Route>
            </Routes>
          </div>
          <SearchModal />
          <MobileMenu />
          <ScrollTop />
          <ScrollTopBehaviour />
        </Suspense>
      </ErrorBoundary>
    </>
  );
}
