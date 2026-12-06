import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { BlogPost } from "@/hooks/useBlogPosts";
import BlogThumbnail from "./BlogThumbnail";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
  className?: string;
  variant?: "default" | "large" | "wide" | "tall";
}

const BlogCard = ({ post, index = 0, className, variant = "default" }: BlogCardProps) => {
  const isLarge = variant === "large";
  const isWide = variant === "wide";
  const isTall = variant === "tall";
  const showExcerpt = isLarge || isWide || isTall;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: Math.min(index * 0.04, 0.25), duration: 0.45, ease: [0.25, 0.1, 0.25, 1] }}
      className={cn("h-full", className)}
    >
      <Link
        to={`/blog/${post.slug}`}
        className="group block rounded-2xl overflow-hidden h-full relative"
      >
        <div className={cn(
          "relative bg-[#FFFFFF] border-2 border-[#252A30]/15 group-hover:border-[#252A30] rounded-2xl overflow-hidden h-full transition-colors duration-200",
          isWide ? "flex flex-row" : "flex flex-col"
        )}>
          {/* Custom Thumbnail Graphic */}
          <div className={cn(
            "relative overflow-hidden bg-[#E9DDC9] shrink-0 border-[#252A30]/15",
            isWide ? "border-r-2 w-2/5 max-w-[240px] min-h-[160px]" : "border-b-2",
            isLarge && "h-48 sm:h-52",
            isTall && "h-44 sm:h-48",
            !isLarge && !isWide && !isTall && "h-40"
          )}>
            {post.featured_image_url ? (
              <img
                src={post.featured_image_url}
                alt={post.title}
                loading="lazy"
                className="w-full h-full object-cover"
                onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
              />
            ) : (
              <BlogThumbnail
                category={post.category}
                slug={post.slug}
                index={index + 1}
                className="w-full h-full"
              />
            )}
          </div>

          {/* Content */}
          <div className={cn(
            "flex flex-col",
            isLarge && "p-5 md:p-6",
            isWide && "p-4 md:p-5 flex-1 justify-center",
            isTall && "p-4",
            !isLarge && !isWide && !isTall && "p-3 md:p-4"
          )}>
            {/* Category & Read time */}
            <div className="flex items-center gap-2 mb-2">
              <span className={cn(
                "font-semibold rounded-full border border-[#252A30]/30 bg-[#E9DDC9] text-[#252A30]",
                isLarge || isWide ? "px-2.5 py-0.5 text-xs" : "px-2 py-0.5 text-[10px]"
              )}>
                {post.category}
              </span>
              <span className={cn(
                "flex items-center gap-1 text-muted-foreground/60",
                isLarge || isWide ? "text-xs" : "text-[10px]"
              )}>
                <Clock className={cn(isLarge || isWide ? "w-3 h-3" : "w-2.5 h-2.5")} />
                {post.read_time_minutes} min
              </span>
            </div>

            {/* Title */}
            <h3 className={cn(
              "font-bold font-display text-foreground group-hover:text-primary transition-colors",
              isLarge && "text-xl md:text-2xl line-clamp-3 mb-2",
              isWide && "text-lg md:text-xl line-clamp-2 mb-2",
              isTall && "text-base md:text-lg line-clamp-3 mb-2",
              !isLarge && !isWide && !isTall && "text-sm line-clamp-2 mb-1.5"
            )}>
              {post.title}
            </h3>

            {/* Excerpt - only show on larger cards */}
            {showExcerpt && (
              <p className={cn(
                "text-muted-foreground flex-1",
                isLarge && "text-sm md:text-base line-clamp-3 mb-3",
                isWide && "text-sm line-clamp-2 mb-3",
                isTall && "text-sm line-clamp-2 mb-2"
              )}>
                {post.excerpt}
              </p>
            )}

            {/* Read more */}
            <div className={cn(
              "flex items-center font-medium text-primary mt-auto",
              isLarge || isWide ? "text-sm" : "text-xs"
            )}>
              Read article
              <ArrowRight className={cn(
                "ml-1 group-hover:translate-x-1 transition-transform",
                isLarge || isWide ? "w-4 h-4" : "w-3 h-3"
              )} />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
};

export default BlogCard;
