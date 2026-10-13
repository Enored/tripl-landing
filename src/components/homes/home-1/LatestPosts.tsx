import { gridPosts } from "@/data/blogs";

import BlogCard1 from "@/components/blog-cards/BlogCard1";

export default function LatestPosts() {
  return (
    <div className="tf-container tf-spacing-1">
      <div className="heading-section mb_28">
        <h3 className="title">Stories From The Island</h3>
      </div>
      <div className="tf-grid-layout xxl-col-3 sm-col-2">
        {gridPosts.map((post, index) => (
          <BlogCard1 key={index} post={post} />
        ))}
      </div>
    </div>
  );
}
