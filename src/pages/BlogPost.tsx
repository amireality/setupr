import { Link, useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, User, Calendar, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AuthorBio from "@/components/blog/AuthorBio";
import BlogThumbnail from "@/components/blog/BlogThumbnail";
import { useBlogPost, useBlogPosts } from "@/hooks/useBlogPosts";
import { useAuthorByName } from "@/hooks/useAuthors";
import { format } from "date-fns";
import { Helmet } from "react-helmet-async";
import { renderMarkdown } from "@/lib/markdown";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { data: post, isLoading, error } = useBlogPost(slug || "");
  const { data: allPosts = [] } = useBlogPosts();
  const { data: authorData } = useAuthorByName(post?.author_name || "");

  // Get related posts (same category, excluding current)
  const relatedPosts = allPosts
    .filter(p => p.slug !== slug && p.category === post?.category)
    .slice(0, 2);

  // Generate author link
  const authorSlug = authorData?.slug || post?.author_name?.toLowerCase().replace(/\s+/g, "-") || "amir-khan";

  // Generate Article schema
  const articleSchema = post ? {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": post.title,
    "description": post.excerpt,
    "image": post.featured_image_url ? [post.featured_image_url] : undefined,
    "author": {
      "@type": "Person",
      "name": post.author_name,
      "url": `https://setupr.com/team/${authorSlug}`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Setupr",
      "logo": {
        "@type": "ImageObject",
        "url": "https://setupr.com/favicon.png"
      }
    },
    "datePublished": post.published_at,
    "dateModified": post.updated_at || post.published_at,
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `https://setupr.com/blog/${post.slug}`
    },
    "articleSection": post.category,
    "wordCount": post.content.split(/\s+/).length,
    "timeRequired": `PT${post.read_time_minutes}M`
  } : null;

  // Generate BreadcrumbList schema
  const breadcrumbSchema = post ? {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://setupr.com/"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Blog",
        "item": "https://setupr.com/blog"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": post.title,
        "item": `https://setupr.com/blog/${post.slug}`
      }
    ]
  } : null;

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container px-4 md:px-6 flex justify-center items-center min-h-[60vh]">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container px-4 md:px-6 text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Article not found</h1>
            <p className="text-muted-foreground mb-6">
              The article you're looking for doesn't exist or has been removed.
            </p>
            <Button onClick={() => navigate("/blog")}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Blog
            </Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Helmet>
        <title>{post.title} | Setupr Blog</title>
        <meta name="description" content={post.excerpt} />
        <meta name="author" content={post.author_name} />
        <link rel="canonical" href={`https://setupr.com/blog/${post.slug}`} />
        <meta property="og:title" content={post.title} />
        <meta property="og:description" content={post.excerpt} />
        <meta property="og:type" content="article" />
        <meta property="og:url" content={`https://setupr.com/blog/${post.slug}`} />
        <meta property="article:author" content={post.author_name} />
        <meta property="article:section" content={post.category} />
        {post.published_at && (
          <meta property="article:published_time" content={post.published_at} />
        )}
        <script type="application/ld+json">
          {JSON.stringify(articleSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      <Navbar />
      <main className="pt-16 pb-20 bg-[#F7F3EA]">
        {/* Crisp Editorial Split Hero */}
        <section className="w-full bg-[#F4F3EE] pt-12 pb-12 md:py-16 mb-10 border-b-2 border-[#0D0D0D]">
          <div className="container px-4 md:px-6 max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <div className="lg:col-span-7 space-y-5 text-left">
                <Button
                  variant="outline"
                  size="sm"
                  asChild
                  className="bg-[#FFFFFF] border-2 border-[#0D0D0D] hover:bg-[#F7C600]"
                >
                  <Link to="/blog">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    All articles
                  </Link>
                </Button>

                <div>
                  <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] bg-[#F7C600] border-2 border-[#0D0D0D]">
                    {post.category}
                  </span>
                </div>

                <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-bold font-display text-[#0D0D0D] leading-[1.08] tracking-[-0.03em]">
                  {post.title}
                </h1>

                {post.excerpt && (
                  <p className="text-base md:text-lg text-[#4A4A48] leading-relaxed max-w-2xl">
                    {post.excerpt}
                  </p>
                )}

                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs sm:text-sm text-[#4A4A48] font-medium">
                  <Link
                    to={`/team/${authorSlug}`}
                    className="flex items-center gap-1.5 text-[#0D0D0D] hover:text-[#E96900] transition-colors font-semibold"
                  >
                    <User className="w-4 h-4 text-[#E96900]" />
                    <span>{post.author_name}</span>
                  </Link>
                  {post.published_at && (
                    <span className="flex items-center gap-1.5">
                      <Calendar className="w-4 h-4" />
                      {format(new Date(post.published_at), "MMM d, yyyy")}
                    </span>
                  )}
                  <span className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4" />
                    {post.read_time_minutes} min read
                  </span>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="border-2 border-[#0D0D0D] bg-[#FFFFFF] overflow-hidden shadow-[5px_5px_0_#0D0D0D] aspect-[4/3]">
                  {post.featured_image_url ? (
                    <img
                      src={post.featured_image_url}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      loading="eager"
                    />
                  ) : (
                    <BlogThumbnail
                      category={post.category}
                      slug={post.slug}
                      className="w-full h-full"
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        <article className="container px-4 md:px-6 max-w-4xl mx-auto">
          {/* Article Body Paper Card */}
          <div className="bg-[#FFFFFF] border-2 border-[#0D0D0D] p-6 sm:p-10 md:p-12 shadow-[4px_4px_0_#0D0D0D] mb-10">
            <div className="max-w-none">{renderMarkdown(post.content)}</div>
          </div>

          {/* Author Bio */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <AuthorBio authorName={post.author_name} />
          </motion.div>

          {/* CTA */}
          <div className="mt-12 bg-[#F7C600] border-2 border-[#0D0D0D] p-8 text-center shadow-[4px_4px_0_#0D0D0D]">
            <h2 className="text-2xl font-bold font-display text-[#0D0D0D] mb-3">
              Need Help with {post.category}?
            </h2>
            <p className="text-[#0D0D0D]/80 mb-6 max-w-xl mx-auto">
              Setupr helps founders, consultants, and startups worldwide with entity formation, web systems, and custom integrations.
            </p>
            <Button asChild variant="ink">
              <Link to="/services">
                Explore Services
                <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
            </Button>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <div className="mt-14">
              <h2 className="text-xl sm:text-2xl font-bold font-display text-[#0D0D0D] mb-6">Related Articles</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                {relatedPosts.map(relatedPost => (
                  <Link
                    key={relatedPost.id}
                    to={`/blog/${relatedPost.slug}`}
                    className="group bg-[#FFFFFF] border-2 border-[#0D0D0D] p-6 transition-all hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#0D0D0D]"
                  >
                    <span className="inline-block px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] bg-[#E9DDC9] border border-[#0D0D0D] mb-3">
                      {relatedPost.category}
                    </span>
                    <h3 className="font-bold font-display text-[#0D0D0D] group-hover:text-[#E96900] transition-colors mb-2">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-[#4A4A48] line-clamp-2">
                      {relatedPost.excerpt}
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </article>
      </main>
      <Footer />
    </div>
  );
};

export default BlogPost;