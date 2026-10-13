import type { BlogPost } from "@/types/blog-post";
import { Link } from "react-router-dom";
import { getPostHref } from "@/utils/postHref";

type BlogCardProps = {
  post: BlogPost;
  showDiscount?: boolean;
  showReadTime?: boolean;
  showDate?: boolean;
};

export default function BlogCard1({
  post,
  showDiscount = false,
  showReadTime = true,
  showDate = true,
}: BlogCardProps) {
  const href = getPostHref(post);

  return (
    <div
      className={`feature-post-item style-default hover-image-translate${
        post.subtitle ? " feature-post-item--tour-card" : ""
      }`}
    >
      {post.imgSrc ? (
        <div className="img-style mb_24" style={{ aspectRatio: "328 / 246" }}>
          <img
            className="lazyload"
            srcSet={`${post.imgSrc} 328w`}
            sizes="(max-width: 328px) 100vw, 328px"
            width={328}
            height={246}
            alt="feature post"
            src={post.imgSrc}
          />
          <div className="wrap-tag">
            <Link
              to={`/categories-1`}
              className="tag categories text-caption-2 text_white"
            >
              {post.category}
            </Link>
            {showReadTime ? (
              <div className="tag time text-caption-2 text_white">
                <i className="icon-Timer" /> 4 Mins read
              </div>
            ) : null}
          </div>
          {showDiscount ? (
            <>
              <span className="tag tag--price text-caption-2">
                <s>$600</s>
                <span>$450</span>
              </span>
              <span className="tag tag--days text-caption-2">
                {post.days ?? 12} Days
              </span>
            </>
          ) : null}
          <Link to={href} className="overlay-link" />
        </div>
      ) : (
        ""
      )}
      <div className="content">
        {!post.subtitle ? (
          <ul className="meta-feature fw-7 d-flex text-caption-2 text-uppercase mb_12">
            {showDate ? <li>{post.date}</li> : null}
            <li>
              <span className="text_secodary2-color">POST BY</span>
              <a href="#" className="link">
                {post.author}
              </a>
            </li>
          </ul>
        ) : null}
        {post.subtitle ? (
          <div className="tour-card-textband">
            <div className="title-row title-row--with-subtitle">
              <div className="title-row__text">
                <p className="feature-post-subtitle text-caption-1 text_secodary2-color">
                  {post.subtitle}
                </p>
                <h5 className="title">
                  <Link to={href} className="line-clamp-2 link">
                    {post.title}
                  </Link>
                </h5>
              </div>
              <Link
                to={href}
                className="sw-button style-cycle title-row__btn"
                aria-label={`Read ${post.title}`}
              >
                <i className="icon-CaretRight" />
              </Link>
            </div>
          </div>
        ) : (
          <div className="title-row">
            <div className="title-row__text">
              <h5 className="title">
                <Link to={href} className="line-clamp-2 link">
                  {post.title}
                </Link>
              </h5>
            </div>
            <Link
              to={href}
              className="sw-button style-cycle title-row__btn"
              aria-label={`Read ${post.title}`}
            >
              <i className="icon-CaretRight" />
            </Link>
          </div>
        )}
        {post.excerpt ? (
          <p className="text-body-1 line-clamp-2">{post.excerpt}</p>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
