import {
  minimalFeaturePosts,
  productivityPosts,
  simpleFeaturePosts,
} from "@/data/blogs";

import BlogCard1 from "@/components/blog-cards/BlogCard1";
import Reveal from "@/components/common/Reveal";

export default function HighlightPosts() {
  return (
    <div className="section-highlight">
      <div className="tf-container">
        <Reveal className="heading-section mb_28">
          <h3 className="title">Wildlife. Hill Country. Coast.</h3>
        </Reveal>
        <div className="tf-grid-layout lg-col-3">
          <div className="col-feature item-grid">
            {simpleFeaturePosts.slice(0, 1).map((post, index) => (
              <BlogCard1 key={index} post={post} />
            ))}
          </div>
          <div className="col-feature item-grid">
            {minimalFeaturePosts.slice(0, 1).map((post, index) => (
              <BlogCard1 key={index} post={post} />
            ))}
          </div>
          <div className="col-feature item-grid">
            {productivityPosts.slice(0, 1).map((post, index) => (
              <BlogCard1 key={index} post={post} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
