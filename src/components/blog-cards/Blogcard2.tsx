import type { BlogPost } from "@/types/blog-post";
import { Link } from "react-router-dom";
type BlogCardProps = {
  post: BlogPost;
};
export default function Blogcard2({ post }: BlogCardProps) {
  return (
    <div className="feature-post-item style-small d-flex align-items-center hover-image-rotate">
      <Link
        to={`/single-post-1/${post.id}`}
        className="img-style"
        style={{ aspectRatio: "123 / 92" }}
      >
        <img
          decoding="async"
          loading="lazy"
          width={123}
          height={92}
          alt="feature"
          src={post.imgSrc}
        />
      </Link>
      <div className="content">
        <ul className="meta-feature text-caption-2 fw-7 text_secodary-color d-flex align-items-center mb_8 text-uppercase">
          <li>{post.date}</li>
          <li>
            <a href="#" className="text-uppercase">
              {post.author}
            </a>
          </li>
        </ul>
        <h6 className="title">
          <Link to={`/single-post-1/${post.id}`} className="link line-clamp-2">
            {post.title}
          </Link>
        </h6>
      </div>
    </div>
  );
}
