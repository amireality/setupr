import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { BookOpen, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BlogCard from "@/components/blog/BlogCard";
import BlogThumbnail from "@/components/blog/BlogThumbnail";
import { AnimatedGridBackground } from "@/components/ui/animated-grid-background";
import { useBlogPosts, useBlogCategories } from "@/hooks/useBlogPosts";
import { useSiteSettingsByCategory } from "@/hooks/useSiteSettings";
import { resolveGlobalSetting, sanitizeTextGlobal } from "@/lib/sanitizeGlobalCopy";

const breadcrumbSchema = {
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
    }
  ]
};

const Blog = () => {
  const { data: posts = [], isLoading: postsLoading } = useBlogPosts();
  const { data: categories = [], isLoading: categoriesLoading } = useBlogCategories();
  const { data: contentSettings = [] } = useSiteSettingsByCategory("content");
  
  const blogBadge = sanitizeTextGlobal(resolveGlobalSetting(contentSettings.find(s => s.key === "blog_page_badge")?.value, "BUSINESS GUIDES & RESOURCES"));
  const blogTitle = sanitizeTextGlobal(resolveGlobalSetting(contentSettings.find(s => s.key === "blog_page_title")?.value, "How to build and grow your business globally"));
  const blogSubtitle = sanitizeTextGlobal(resolveGlobalSetting(contentSettings.find(s => s.key === "blog_page_subtitle")?.value, "Expert guides on company formation, compliance, web systems, and startup infrastructure for founders worldwide."));
  
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const isLoading = postsLoading || categoriesLoading;

  // Filter posts
  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesCategory = !selectedCategory || post.category === selectedCategory;
      const matchesSearch = !searchQuery || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [posts, selectedCategory, searchQuery]);

  // Featured post (first one)
  const featuredPost = filteredPosts[0];
  const remainingPosts = filteredPosts.slice(1);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background relative">
        <AnimatedGridBackground />
        <Navbar />
        <main className="pt-24 pb-16 relative z-10">
          <div className="container px-4 md:px-6 flex justify-center items-center min-h-[60vh]">
            <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background relative">
      <Helmet>
        <title>Setupr Engineering & Insights | Tech, AI & Architecture</title>
        <meta name="description" content="Engineering guides, AI agent architecture, web systems, and modern startup infrastructure for founders worldwide." />
        <link rel="canonical" href="https://setupr.com/blog" />
        <meta property="og:title" content="Setupr Engineering & Insights | Tech, AI & Architecture" />
        <meta property="og:description" content="Engineering guides, AI agent architecture, web systems, and modern startup infrastructure for founders worldwide." />
        <meta property="og:url" content="https://setupr.com/blog" />
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <AnimatedGridBackground />
      <Navbar />
      <main className="pt-32 md:pt-36 pb-16 relative z-10">
        <div className="container px-4 md:px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-12"
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 text-xs font-medium tracking-wide text-primary bg-primary/10 rounded-full border border-primary/20">
              <BookOpen className="w-3.5 h-3.5" />
              {blogBadge}
            </span>
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold font-display mb-4">
              {blogTitle}
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-2xl mx-auto">
              {blogSubtitle}
            </p>
          </motion.div>

          {/* Search & Filter */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="flex flex-col md:flex-row gap-4 mb-10"
          >
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category filters */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={selectedCategory === null ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(null)}
              >
                All
              </Button>
              {categories.map(category => (
                <Button
                  key={category}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                >
                  {category}
                </Button>
              ))}
            </div>
          </motion.div>

          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No articles found matching your criteria.</p>
            </div>
          ) : (
            <>
              {/* Featured Post */}
              {featuredPost && (
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.15, duration: 0.45 }}
                  className="mb-12"
                >
                  <Link
                    to={`/blog/${featuredPost.slug}`}
                    className="group block rounded-3xl overflow-hidden"
                  >
                    <div className="bg-[#FFFFFF] border-2 border-[#252A30] rounded-3xl overflow-hidden transition-transform duration-200 group-hover:-translate-y-0.5">
                      <div className="grid md:grid-cols-2 gap-0">
                        {/* Featured Image or Thumbnail */}
                        <div className="relative aspect-video md:aspect-auto min-h-[200px] sm:min-h-[250px] overflow-hidden bg-[#E9DDC9]">
                          {featuredPost.featured_image_url ? (
                            <img
                              src={featuredPost.featured_image_url}
                              alt={featuredPost.title}
                              loading="lazy"
                              className="w-full h-full object-cover"
                              onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                            />
                          ) : (
                            <BlogThumbnail
                              category={featuredPost.category}
                              slug={featuredPost.slug}
                              index={0}
                              className="w-full h-full"
                            />
                          )}
                        </div>

                        {/* Content */}
                        <div className="p-6 sm:p-8 flex flex-col justify-center">
                          <span className="inline-block w-fit px-3 py-1 text-xs font-semibold text-[#252A30] bg-[#A9CDE0] rounded-full border border-[#252A30] mb-3 sm:mb-4">
                            {featuredPost.category}
                          </span>
                          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold font-display text-[#252A30] mb-2 sm:mb-3 group-hover:text-[#B84E00] transition-colors">
                            {featuredPost.title}
                          </h2>
                          <p className="text-[#252A30]/75 mb-3 sm:mb-4 line-clamp-2 sm:line-clamp-3 text-sm sm:text-base">
                            {featuredPost.excerpt}
                          </p>
                          <div className="flex items-center gap-3 sm:gap-4 text-xs sm:text-sm text-[#252A30]/65 font-medium">
                            <span>{featuredPost.author_name}</span>
                            <span>•</span>
                            <span>{featuredPost.read_time_minutes} min read</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              )}

              {/* Bento Grid Layout */}
              {remainingPosts.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-12 gap-3 md:gap-4">
                  {remainingPosts.map((post, index) => {
                    // Extended bento pattern with more variety - 10 card cycle
                    const pattern = index % 10;
                    let gridClass = "";
                    let variant: "default" | "large" | "wide" | "tall" = "default";
                    
                    switch (pattern) {
                      case 0: // Hero large - spans 6 cols, 2 rows
                        gridClass = "col-span-2 md:col-span-4 lg:col-span-6 row-span-2";
                        variant = "large";
                        break;
                      case 1: // Tall right - spans 3 cols, 2 rows
                        gridClass = "col-span-1 md:col-span-2 lg:col-span-3 row-span-2";
                        variant = "tall";
                        break;
                      case 2: // Standard top right
                        gridClass = "col-span-1 md:col-span-2 lg:col-span-3";
                        variant = "default";
                        break;
                      case 3: // Wide horizontal - spans 8 cols
                        gridClass = "col-span-2 md:col-span-4 lg:col-span-8";
                        variant = "wide";
                        break;
                      case 4: // Standard
                        gridClass = "col-span-1 md:col-span-2 lg:col-span-4";
                        variant = "default";
                        break;
                      case 5: // Medium - spans 4 cols, 2 rows
                        gridClass = "col-span-2 md:col-span-2 lg:col-span-4 row-span-2";
                        variant = "tall";
                        break;
                      case 6: // Standard
                        gridClass = "col-span-1 md:col-span-2 lg:col-span-4";
                        variant = "default";
                        break;
                      case 7: // Standard
                        gridClass = "col-span-1 md:col-span-2 lg:col-span-4";
                        variant = "default";
                        break;
                      case 8: // Wide bottom - spans 6 cols
                        gridClass = "col-span-2 md:col-span-4 lg:col-span-6";
                        variant = "wide";
                        break;
                      case 9: // Tall end - spans 6 cols
                        gridClass = "col-span-2 md:col-span-4 lg:col-span-6";
                        variant = "wide";
                        break;
                      default:
                        gridClass = "col-span-1 md:col-span-2 lg:col-span-4";
                    }
                    
                    return (
                      <BlogCard 
                        key={post.id} 
                        post={post} 
                        index={index} 
                        className={gridClass}
                        variant={variant}
                      />
                    );
                  })}
                </div>
              )}
            </>
          )}

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45 }}
            className="mt-16 text-center"
          >
            <div className="bg-[#E9DDC9] border-2 border-[#252A30] rounded-3xl p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold font-display text-[#252A30] mb-4">
                Ready to build and scale your business?
              </h2>
              <p className="text-[#252A30]/75 mb-6 max-w-xl mx-auto">
                Setupr provides open-source AI tools, custom web engineering, feature integrations, and global company setup for modern founders.
              </p>
              <Button asChild variant="hero" size="lg">
                <Link to="/services">Explore Services</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Blog;
