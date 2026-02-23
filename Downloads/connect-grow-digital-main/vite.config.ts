import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import Sitemap from "vite-plugin-sitemap";

const dynamicRoutes = [
  "/",
  "/about",
  "/services",
  "/services/on-page-seo",
  "/services/off-page-seo",
  "/services/social-media",
  "/services/content-marketing",
  "/services/ppc-advertising",
  "/case-studies",
  "/blog",
  "/contact",
  // City Pages
  "/digital-marketing-services-jaipur",
  "/digital-marketing-services-delhi",
  "/digital-marketing-services-bangalore",
  "/seo-services-jaipur",
  "/seo-services-delhi",
  "/seo-services-bangalore",
  // Detailed City Service Pages - Jaipur
  "/on-page-seo-services-jaipur",
  "/off-page-seo-services-jaipur",
  "/social-media-marketing-jaipur",
  "/ppc-advertising-jaipur",
  "/content-marketing-jaipur",
  // Detailed City Service Pages - Delhi
  "/on-page-seo-services-delhi",
  "/off-page-seo-services-delhi",
  "/social-media-marketing-delhi",
  // Detailed City Service Pages - Bangalore
  "/on-page-seo-services-bangalore",
  // Blog Posts matching blogPosts.ts
  "/blog/mastering-header-tags",
  "/blog/internal-linking-strategies",
  "/blog/guide-to-link-building",
  "/blog/guest-blogging-2025",
  "/blog/instagram-reels-vs-tiktok",
  "/blog/linkedin-b2b-lead-gen",
  "/blog/maximizing-quality-score",
  "/blog/ppc-budgeting-small-business",
  "/blog/creating-content-calendar",
  "/blog/repurposing-content",
  "/blog/ai-seo-future-search",
  "/blog/schema-markup-explained",
  "/blog/mobile-first-indexing-guide",
  "/blog/core-web-vitals-mastery",
  "/blog/seo-for-ecommerce",
  "/blog/optimizing-images-seo",
  "/blog/voice-search-optimization",
  "/blog/local-seo-basics",
  "/blog/seo-audit-checklist",
  "/blog/competitor-backlink-analysis",
  "/blog/haro-link-building",
  "/blog/social-signals-seo",
  "/blog/influencer-outreach-strategy",
  "/blog/broken-link-building-guide",
  "/blog/niche-forum-marketing",
  "/blog/press-releases-seo",
  "/blog/building-local-citations",
  "/blog/youtube-seo-mastery",
  "/blog/pinterest-marketing-tactics",
  "/blog/twitter-growth-strategies",
  "/blog/facebook-ads-vs-boosted-posts",
  "/blog/community-management-101",
  "/blog/influencer-marketing-guide",
  "/blog/social-media-crisis-management",
  "/blog/ugc-strategy-brands",
  "/blog/google-shopping-ads-guide",
  "/blog/display-advertising-101",
  "/blog/remarketing-campaigns-convert",
  "/blog/ppc-keyword-research-secrets",
  "/blog/ad-copywriting-sells",
  "/blog/landing-page-optimization-ppc",
  "/blog/google-ads-extensions",
  "/blog/ab-testing-ads",
  "/blog/video-content-strategy",
  "/blog/podcasting-for-business",
  "/blog/whitepapers-and-ebooks",
  "/blog/writing-case-studies",
  "/blog/newsletter-growth-tactics",
  "/blog/storytelling-in-marketing",
  "/blog/interactive-content-marketing",
  "/blog/creating-user-personas",
  "/blog/chatgpt-keyword-research",
  "/blog/ai-content-detection",
  "/blog/google-sge-explained",
  "/blog/ai-vs-human-content",
  "/blog/automating-seo-meta-tags",
  "/blog/programmatic-seo-ai",
  "/blog/ai-image-generation-blogs",
  "/blog/future-ai-marketing",
  "/blog/ethics-ai-content",
  "/blog/why-seo-is-dead-2026"
];

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    Sitemap({
      hostname: "https://orbyza.com",
      dynamicRoutes,
      generateRobotsTxt: false,
    }),
  ].filter(Boolean),
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom', 'react-router-dom'],
          utils: ['date-fns', 'clsx', 'tailwind-merge']
        }
      }
    }
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
