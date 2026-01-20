import BlogHero from "@/sections/blog/BlogHero";
import BlogCards from "@/sections/blog/BlogCards";
import { getBlogsCached } from "@/lib/api/services";

const BlogPage = async () => {
  // Fetch blogs from API with caching (1 hour revalidation) - Server Component
  const blogs = await getBlogsCached({
    isPublished: true,
    limit: 100,
  });

  return (
    <div className="bg-white mt-20">
      <BlogHero />
      <BlogCards initialBlogs={blogs} />
    </div>
  );
};

export default BlogPage;
