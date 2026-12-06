import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { sanitizeTextGlobal } from "@/lib/sanitizeGlobalCopy";

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  featured_image_url: string | null;
  is_published: boolean;
  published_at: string | null;
  author_name: string;
  read_time_minutes: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
}

const sanitizeBlogPost = (post: BlogPost): BlogPost => ({
  ...post,
  title: sanitizeTextGlobal(post.title),
  excerpt: sanitizeTextGlobal(post.excerpt),
  content: sanitizeTextGlobal(post.content),
  category: sanitizeTextGlobal(post.category),
});

export const useBlogPosts = (publishedOnly = true) => {
  return useQuery({
    queryKey: ["blog-posts", publishedOnly],
    queryFn: async () => {
      let query = supabase
        .from("blog_posts")
        .select("*")
        .order("sort_order", { ascending: true });

      if (publishedOnly) {
        query = query.eq("is_published", true);
      }

      const { data, error } = await query;

      if (error) throw error;
      return (data as BlogPost[]).map(sanitizeBlogPost);
    },
  });
};

export const useBlogPost = (slug: string) => {
  return useQuery({
    queryKey: ["blog-post", slug],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("*")
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (error) throw error;
      return sanitizeBlogPost(data as BlogPost);
    },
    enabled: !!slug,
  });
};

export const useBlogCategories = () => {
  return useQuery({
    queryKey: ["blog-categories"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("blog_posts")
        .select("category")
        .eq("is_published", true);

      if (error) throw error;
      
      const categories = [...new Set(data.map(p => sanitizeTextGlobal(p.category)))];
      return categories;
    },
  });
};
