import { ArrowLeft, Search, Calendar, User, ArrowRight, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { blogPosts } from "@/data/blogPosts";
import SEO from "@/components/SEO";

const BlogPage = () => {
    const [searchTerm, setSearchTerm] = useState("");

    const categories = [
        "On-Page SEO",
        "Off-Page SEO",
        "Social Media Marketing",
        "Google Ads (PPC)",
        "Content Marketing",
        "AI SEO"
    ];

    const allPosts = Object.entries(blogPosts).map(([slug, post]) => ({
        title: post.title,
        excerpt: post.content[0]?.text.substring(0, 150) + "...",
        date: post.date,
        author: post.author,
        category: post.category,
        image: post.image,
        slug: slug
    }));

    const filteredPosts = allPosts.filter(post =>
        post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        post.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-background p-4 md:p-8">
            <SEO
                title="Digital Marketing Blog & Insights"
                description="Expert insights on SEO, SMM, PPC, and AI-powered digital marketing strategies. Stay updated with the latest trends from Orbyza."
                keywords="digital marketing blog, seo tips, social media marketing insights, orbyza blog"
                canonical="/blog"
            />
            {/* Header */}
            <div className="max-w-7xl mx-auto pt-24 mb-12">
                <a href="/" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors mb-8">
                    <ArrowLeft className="w-4 h-4" />
                    Back to Home
                </a>

                <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-black text-white mb-4">
                            Our <span className="text-gradient">Blog</span>
                        </h1>
                        <p className="text-lg text-white/60 max-w-2xl">
                            Insights, strategies, and news from the world of digital marketing.
                        </p>
                    </div>

                    <div className="relative w-full md:w-72">
                        <input
                            type="text"
                            placeholder="Search articles..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-10 pr-4 text-white focus:outline-none focus:border-primary/50 transition-colors"
                        />
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
                    </div>
                </div>
            </div>

            {/* Blog Grid with Categories */}
            <div className="max-w-7xl mx-auto space-y-16">
                {categories.map((category) => {
                    const categoryPosts = filteredPosts.filter(post => post.category === category);

                    if (categoryPosts.length === 0) return null;

                    return (
                        <div key={category}>
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-8 flex items-center gap-3">
                                <span className="w-2 h-8 bg-gradient-to-b from-primary to-purple-600 rounded-full"></span>
                                {category}
                            </h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {categoryPosts.map((post) => (
                                    <a
                                        key={post.slug}
                                        href={`/blog/${post.slug}`}
                                        className="group flex flex-col glass-card rounded-2xl overflow-hidden hover:scale-[1.02] transition-all duration-300"
                                    >
                                        <div className="relative aspect-video overflow-hidden">
                                            {post.image ? (
                                                <img
                                                    src={post.image}
                                                    alt={post.title}
                                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                                    onError={(e) => {
                                                        const target = e.target as HTMLImageElement;
                                                        target.style.display = 'none';
                                                        // Optionally set a fallback or parent behavior here
                                                        target.parentElement?.classList.add('hidden');
                                                    }}
                                                />
                                            ) : (
                                                <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                                    <Tag className="w-12 h-12 text-white/20" />
                                                </div>
                                            )}
                                            <div className="absolute top-4 left-4">
                                                <span className="px-3 py-1 bg-black/60 backdrop-blur-md rounded-full text-xs font-semibold text-white border border-white/10 flex items-center gap-1.5">
                                                    <Tag className="w-3 h-3 text-primary" />
                                                    {post.category}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="p-6 flex flex-col flex-grow">
                                            <div className="flex items-center gap-4 text-xs text-white/40 mb-3">
                                                <span className="flex items-center gap-1">
                                                    <Calendar className="w-3 h-3" />
                                                    {post.date}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <User className="w-3 h-3" />
                                                    {post.author}
                                                </span>
                                            </div>

                                            <h2 className="text-xl font-bold text-white mb-3 line-clamp-2 group-hover:text-primary transition-colors">
                                                {post.title}
                                            </h2>
                                            <p className="text-white/60 text-sm line-clamp-3 mb-6 flex-grow">
                                                {post.excerpt}
                                            </p>

                                            <div className="flex items-center text-sm font-semibold text-primary group-hover:translate-x-1 transition-transform">
                                                Read Article
                                                <ArrowRight className="w-4 h-4 ml-2" />
                                            </div>
                                        </div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    );
                })}
            </div>

            {filteredPosts.length === 0 && (
                <div className="text-center py-20 text-white/50">
                    No articles found matching your search.
                </div>
            )}

            <div className="mt-20 p-8 md:p-12 glass-card rounded-[2rem] text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="relative z-10 max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-white mb-4">Subscribe to our newsletter</h2>
                    <p className="text-white/60 mb-8">Get the latest digital marketing insights delivered directly to your inbox.</p>
                    <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input
                            type="email"
                            placeholder="Enter your email"
                            className="flex-grow bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-primary/50"
                        />
                        <Button className="bg-primary hover:bg-primary/90 text-white font-bold rounded-xl px-8">
                            Subscribe
                        </Button>
                    </div>
                </div>
            </div>
        </div>

    );
};

export default BlogPage;
