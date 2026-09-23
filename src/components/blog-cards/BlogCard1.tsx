import type { BlogPost } from "@/types/blog-post";
import { Link } from "react-router-dom";
type BlogCardProps = {
  post: BlogPost;
  showDiscount?: boolean;
};

export default function BlogCard1({
  post,
  showDiscount = false,
}: BlogCardProps) {
  return (
    <div className="feature-post-item style-default hover-image-translate">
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
            <div className="tag time text-caption-2 text_white">
              <i className="icon-Timer" /> 4 Mins read
            </div>
          </div>
          {showDiscount ? (
            <>
              <span className="tag tag--discount text-caption-2">
                30% DISCOUNT
              </span>
              <span className="tag tag--price text-caption-2">
                <s>$600</s>
                <span>$450</span>
              </span>
            </>
          ) : null}
          <Link to={`/single-post-1/${post.id}`} className="overlay-link" />
        </div>
      ) : (
        ""
      )}
      <div className="content">
        <ul className="meta-feature fw-7 d-flex text-caption-2 text-uppercase mb_12">
          <li>{post.date}</li>
          <li>
            <span className="text_secodary2-color">POST BY</span>
            <a href="#" className="link">
              {post.author}
            </a>
          </li>
        </ul>
        <div className="title-row">
          <h5 className="title">
            <Link to={`/single-post-1/${post.id}`} className="line-clamp-2 link">
              {post.title}
            </Link>
          </h5>
          <Link
            to={`/single-post-1/${post.id}`}
            className="sw-button style-cycle title-row__btn"
            aria-label={`Read ${post.title}`}
          >
            <i className="icon-CaretRight" />
          </Link>
        </div>
        {post.excerpt ? (
          <p className="text-body-1 line-clamp-2">{post.excerpt}</p>
        ) : (
          ""
        )}
      </div>
    </div>
  );
}
