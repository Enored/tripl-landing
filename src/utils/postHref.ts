import type { BlogPost } from "@/types/blog-post";

/** Tour cards (Journeys travellers are booking) use /tours/:slug; other blogs use /single-post-1/:id. */
export function getPostHref(post: Pick<BlogPost, "id" | "tourSlug">): string {
  if (post.tourSlug) {
    return `/tours/${post.tourSlug}`;
  }
  return `/single-post-1/${post.id}`;
}
