import { Link } from "react-router-dom";

import BlogTags from "@/components/blog-single/BlogTags";
import Comment from "@/components/blog-single/Comment";
import RelatedBlogs from "@/components/blog-single/RelatedBlogs";
import Socialshare from "@/components/blog-single/Socialshare";
import Footer1 from "@/components/footers/Footer1";
import Header1 from "@/components/headers/Header1";

import { allBlogs } from "@/data/blogs";
import { culturalTourStory } from "@/data/culturalTourStory";
import { wildlifeSafariStory } from "@/data/wildlifeSafariStory";
import { hillCountryStory } from "@/data/hillCountryStory";
import { media } from "@/data/media";
import BlogStoryBody from "@/components/blog-single/BlogStoryBody";
import TourTabs from "@/components/blog-single/TourTabs";
import { useParams } from "react-router-dom";
import MetaComponent from "@/components/common/MetaComponent";
import { getPostHref } from "@/utils/postHref";
import type { BlogPost } from "@/types/blog-post";

const stories = {
  culturalTour: culturalTourStory,
  wildlifeSafari: wildlifeSafariStory,
  hillCountry: hillCountryStory,
} as const;

const metadata = {
  title: "Blog Details || TRIPL — Sri Lanka Travel",
  description: "TRIPL — curated and custom travel journeys through Sri Lanka.",
};
export default function SinglePostPage1() {
  const params = useParams();
  const id = params.id;
  const slug = params.slug;

  const numericId = id ? parseInt(id, 10) : NaN;
  const blog =
    (slug
      ? allBlogs.find(
          (p) => "tourSlug" in p && p.tourSlug === slug
        )
      : allBlogs.find((p) => p.id === numericId)) || allBlogs[0];
  const storyKey =
    "storyKey" in blog && blog.storyKey ? blog.storyKey : undefined;
  const story = storyKey ? stories[storyKey] : null;
  const isTour = Boolean(
    "tourSlug" in blog && (blog as BlogPost).tourSlug
  );
  const tourBlog = blog as BlogPost;

  const findId = "id" in blog ? Number(blog.id) : Number(id ?? 1);
  const prevBlog = allBlogs.find((b) => b.id == findId - 1) || null;
  const nextBlog = allBlogs.find((b) => b.id == findId + 1) || null;

  return (
    <>
      <MetaComponent meta={metadata} />
      <Header1 />
      <div className="bg-surface2-color">
        <div className="tf-container">
          <ul className="breadcrumb text-caption-1 text_on-surface-color">
            <li>
              <Link to={`/`} className="link">
                Home
              </Link>
            </li>
            <li>
              <Link to={`/categories-1`}>
                {"category" in blog && blog.category
                  ? blog.category
                  : "Journeys"}
              </Link>
            </li>
            <li>{blog.title}</li>
          </ul>
        </div>
      </div>
      <div className={`heading-post${isTour ? " heading-post--tour" : ""}`}>
        <div className="tf-container">
          <div className="content text-center">
            <div className="wrap-meta-feature d-flex align-items-center justify-content-center">
              <span className="tag">
                <a href="#" className="text-title fw-7 text_white">
                  {"category" in blog && blog.category
                    ? blog.category
                    : "Journeys"}
                </a>
              </span>
              <ul className="meta-feature fw-7 d-flex mb_16 text-body-1 mb-0 align-items-center">
                <li>{blog.date ?? "FEBRUARY 12, 2025"}</li>
                <li>
                  <span className="text_secodary2-color">POST BY</span>{" "}
                  <a href="#" className="link">
                    {"author" in blog && blog.author
                      ? blog.author
                      : "Ravindu Dilshan"}
                  </a>
                </li>
              </ul>
            </div>
            <h1 className="mb_16">{blog.title}</h1>
            {!isTour ? (
              <div className="user-post d-flex align-items-center justify-content-center gap_20">
                <div className="avatar">
                  <img
                    alt="avatar"
                    src="/images/avatar/avatar-1.jpg"
                    width={100}
                    height={100}
                  />
                </div>
                <p className="fw-7">
                  <span className="text_secodary2-color">Post by</span>{" "}
                  <a href="#" className="link">
                    {"author" in blog && blog.author
                      ? blog.author
                      : "Ravindu Dilshan"}
                  </a>
                </p>
              </div>
            ) : null}
          </div>
          <div className="thumbs-post">
            <img
              decoding="async"
              loading="eager"
              className="blog-single-image"
              width={1800}
              height={700}
              alt="page-title"
              src={
                "imgSrc" in blog && blog.imgSrc
                  ? blog.imgSrc
                  : media.sigiriya
              }
            />
          </div>
        </div>
      </div>
      <div className="main-content">
        <div className="single-post">
          <div className="tf-container">
            <div className="row">
              {!isTour ? (
                <div className="col-lg-3">
                  <div className="share-bar text-center lg-hide sticky-top">
                    <h6 className="mb_20">Share This Post</h6>
                    <ul className="d-grid gap_6">
                      <Socialshare />
                    </ul>
                  </div>
                </div>
              ) : null}
              <div className={isTour ? "col-lg-10 mx-auto" : "col-lg-6"}>
                <div className="post-details">
                  {isTour ? (
                    <TourTabs blog={tourBlog} story={story} />
                  ) : story ? (
                    <BlogStoryBody story={story} />
                  ) : (
                    <>
                      <p className="mb_28">
                        In a world that often feels overwhelming, building a
                        joyful and fulfilling life doesn’t have to be
                        complicated. Sometimes, it’s the small, consistent
                        habits that create the biggest impact. Here are 10
                        simple yet powerful habits you can start today to
                        cultivate more happiness and purpose in your everyday
                        life.
                      </p>
                      <div className="passage mb_28">
                        <h5 className="title mb_12">
                          1. Start Your Day With Gratitude.
                        </h5>
                        <p>
                          Start your mornings by writing down three things
                          you're grateful for, no matter how small. End your day
                          by reflecting on one positive moment, even if the day
                          felt challenging. Over time, these bookends of
                          gratitude anchor your days in positivity, build
                          resilience, and increase your overall satisfaction
                          with life.
                        </p>
                      </div>
                      <div className="passage">
                        <h5 className="title mb_12">
                          2. Move Your Body With Joy.
                        </h5>
                        <p className="mb_8">
                          Exercise shouldn’t feel like a chore; it should feel
                          like a celebration of what your body can do. Instead
                          of forcing yourself into rigid workouts you hate, find
                          movement that sparks joy — dancing, hiking,
                          stretching, yoga, or even a playful walk with your
                          dog.
                        </p>
                        <p>
                          Physical activity boosts endorphins, reduces stress,
                          and energizes you from the inside out.
                        </p>
                      </div>
                      <div className="quote text-center">
                        <span className="divider mx-auto" />
                        <p className="h4 mb_16">
                          "Joy Is Not Found In Grand Moments, But In The Quiet,
                          Simple Habits We Nurture Every Day."
                        </p>
                        <a
                          href="#"
                          className="text-title text_secodary-color link fw-7"
                        >
                          John Smith
                        </a>
                      </div>
                      <div className="passage mb_28">
                        <h5 className="title mb_12">
                          3. Create Space For Meaningful Connections.
                        </h5>
                        <p className="mb_8">
                          Human connection is one of the strongest predictors of
                          happiness. In a busy world, it's easy to let true
                          relationships fade. Make a conscious effort to reach
                          out — send that text, schedule that coffee date, write
                          that heartfelt message.
                        </p>
                        <p>
                          Invest in quality over quantity. A few deep,
                          supportive relationships nourish your heart far more
                          than a hundred surface-level ones.
                        </p>
                      </div>
                      <div className="passage">
                        <h5 className="title mb_12">
                          4. Design A Nurturing Environment.
                        </h5>
                        <p className="mb_8">
                          Your environment dramatically influences your mood and
                          mental clarity. Create spaces around you that inspire
                          peace and creativity. Declutter your room, add plants,
                          hang art you love, or light a candle that makes you
                          feel calm.
                        </p>
                        <p>
                          A beautiful, intentional space isn't about perfection
                          — it's about designing surroundings that reflect and
                          support who you want to become.
                        </p>
                      </div>
                      <div className="img-thumbs">
                        <img
                          decoding="async"
                          loading="eager"
                          width={885}
                          height={498}
                          alt="thumbs-post"
                          src={media.ella.town}
                        />
                      </div>
                      <div className="passage">
                        <h5 className="title mb_12">Final Thoughts.</h5>
                        <p className="mb_8">
                          Happiness doesn’t have to be complicated. By
                          cultivating small, consistent habits that honor your
                          mind, body, and spirit, you naturally create a
                          foundation for a more joyful and fulfilling life.
                        </p>
                        <p>
                          Start with just one habit today — your future self
                          will thank you.
                        </p>
                      </div>
                    </>
                  )}
                  <div className="wrap-tag d-flex flex-wrap align-items-center gap_12">
                    <span className="text-title text_on-surface-color fw-7">
                      Tag:
                    </span>
                    <ul className="d-flex flex-wrap gap_12">
                      <BlogTags />
                    </ul>
                  </div>
                  <div
                    className={
                      isTour ? "tour-author-panel" : undefined
                    }
                  >
                    <h4 className="title mb_24">About The Author</h4>
                    <div className="box-author">
                      <div className="info text-center">
                        <div className="avatar mb_12">
                          <img
                            alt="avatar"
                            src="/images/avatar/avatar-1.jpg"
                            width={100}
                            height={100}
                          />
                        </div>
                        <h6 className="mb_4">
                          <a href="#" className="link">
                            {"author" in blog && blog.author
                              ? blog.author
                              : "Ravindu Dilshan"}
                          </a>
                        </h6>
                        <p className="text-caption-1">Colombo, Sri Lanka</p>
                      </div>
                      <div className="content">
                        <p className="mb_20">
                          {story
                            ? story.authorBio.replace(
                                "{author}",
                                "author" in blog && blog.author
                                  ? blog.author
                                  : "Ravindu Dilshan"
                              )
                            : `${"author" in blog && blog.author ? blog.author : "Ravindu Dilshan"} writes field notes and journey guides for TRIPL — helping travellers plan Sri Lanka with local pace, clear routes and honest recommendations.`}
                        </p>
                        <ul className="social">
                          <li className="text-title fw-7 text_on-surface-color">
                            <a
                              href="https://www.facebook.com/triplvoyage/"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="d-flex align-items-center gap_12"
                            >
                              <i className="icon-FacebookLogo" />
                              23k Likes
                            </a>
                          </li>
                          <li className="text-title fw-7 text_on-surface-color">
                            <a
                              href="#"
                              className="d-flex align-items-center gap_12"
                            >
                              <i className="icon-XLogo" />
                              41k Follower
                            </a>
                          </li>
                          <li className="text-title fw-7 text_on-surface-color">
                            <a
                              href="#"
                              className="d-flex align-items-center gap_12"
                            >
                              <i className="icon-PinterestLogo" />
                              32k Follower
                            </a>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                  <div className="tf-article-navigation">
                    {prevBlog ? (
                      <div className="item prev">
                        <Link
                          to={getPostHref(prevBlog)}
                          className="hover-underline-link text-body-1 text_on-surface-color fw-7 mb_12"
                        >
                          Previous
                        </Link>
                        <h6>
                          <a href="#" className="link line-clamp-2">
                            How to Stay Productive While Working From Home.
                          </a>
                        </h6>
                      </div>
                    ) : (
                      ""
                    )}
                    {nextBlog ? (
                      <div className="item next">
                        <Link
                          to={getPostHref(nextBlog)}
                          className="hover-underline-link text-body-1 text_on-surface-color fw-7 mb_12"
                        >
                          Next
                        </Link>
                        <h6>
                          <a href="#" className="link line-clamp-2">
                            Simple Habits That Will Transform Your Daily.
                          </a>
                        </h6>
                      </div>
                    ) : (
                      ""
                    )}
                  </div>
                </div>
                {!isTour ? <Comment /> : null}
              </div>
            </div>
          </div>
        </div>
        {!isTour ? <RelatedBlogs /> : null}
      </div>
      <Footer1 parentClass="tf-container" />
    </>
  );
}
