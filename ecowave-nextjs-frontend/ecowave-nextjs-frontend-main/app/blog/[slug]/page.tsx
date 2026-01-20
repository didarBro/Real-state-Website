import React from "react";
import { notFound } from "next/navigation";
import DetHero from "@/sections/BlogDet/DetHero";
import BlogContent from "@/sections/BlogDet/BlogContent";
import SimilarNews from "@/sections/BlogDet/SimilarNews";
import { getBlogBySlugCached } from "@/lib/api/services";

interface BlogPageProps {
  params: Promise<{
    slug: string;
  }>;
}

const BlogPage = async ({ params }: BlogPageProps) => {
  // Await params in Next.js 16+
  const { slug } = await params;

  // Fetch blog by slug from API
  const blog = await getBlogBySlugCached(slug);

  // If blog not found, show 404
  if (!blog) {
    notFound();
  }

  return (
    <div>
      <DetHero blog={blog} />
      <BlogContent blog={blog} />
      <SimilarNews currentBlogSlug={slug} currentBlogCategory={blog.category} />
    </div>
  );
};

export default BlogPage;
