import { Newspaper, ArrowRight, Calendar, User } from "lucide-react";

const Blog = () => {
    const posts = [
        {
            title: "10 SEO Trends That Will Dominate 2025",
            excerpt: "Stay ahead of the curve with these essential SEO strategies that are shaping the future of search.",
            date: "Jan 20, 2025",
            author: "Orbyza Team",
            category: "SEO",
            image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop",
        },
        {
            title: "How to Build a Social Media Strategy",
            excerpt: "A step-by-step guide to creating a social media presence that engages and converts.",
            date: "Jan 15, 2025",
            author: "Orbyza Team",
            category: "Social Media",
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=250&fit=crop",
        },
        {
            title: "The Power of Content Marketing",
            excerpt: "Discover why content is still king and how to leverage it for maximum brand impact.",
            date: "Jan 10, 2025",
            author: "Orbyza Team",
            category: "Content",
            image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=400&h=250&fit=crop",
        },
    ];

    return (
        <div className="glass-card tilt-card rounded-[2rem] p-8 relative overflow-hidden group">
            {/* Background */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>

            <div className="relative z-10">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <span className="inline-flex items-center gap-2 text-accent font-bold text-xs uppercase tracking-widest mb-2">
                            <Newspaper className="w-4 h-4" />
                            Latest Insights
                        </span>
                        <h2 className="text-3xl font-black text-white">
                            From Our <span className="text-gradient">Blog</span>
                        </h2>
                    </div>
                    <a
                        href="/blog"
                        className="hidden md:flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-accent transition-colors group/link"
                    >
                        View All
                        <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
                    </a>
                </div>

                {/* Blog Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {posts.map((post, i) => (
                        <a
                            key={post.title}
                            href={`/blog/${post.title.toLowerCase().replace(/\s+/g, '-')}`}
                            className="group/card block rounded-2xl bg-white/5 border border-white/5 overflow-hidden hover:bg-white/10 hover:border-primary/20 transition-all duration-300"
                        >
                            <div className="aspect-video overflow-hidden">
                                {post.image ? (
                                    <img
                                        src={post.image}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-500"
                                        onError={(e) => {
                                            const target = e.target as HTMLImageElement;
                                            target.style.display = 'none';
                                        }}
                                    />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                                        <div className="w-12 h-12 text-white/20" />
                                    </div>
                                )}
                            </div>
                            <div className="p-5">
                                <div className="text-xs font-semibold text-primary mb-2">{post.category}</div>
                                <h3 className="font-bold text-white mb-2 line-clamp-2 group-hover/card:text-gradient transition-all">
                                    {post.title}
                                </h3>
                                <p className="text-sm text-white/50 line-clamp-2 mb-4">{post.excerpt}</p>
                                <div className="flex items-center gap-4 text-xs text-white/40">
                                    <span className="flex items-center gap-1">
                                        <Calendar className="w-3 h-3" />
                                        {post.date}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <User className="w-3 h-3" />
                                        {post.author}
                                    </span>
                                </div>
                            </div>
                        </a>
                    ))}
                </div>

                {/* Mobile View All */}
                <a
                    href="/blog"
                    className="md:hidden flex items-center justify-center gap-2 mt-6 text-sm font-semibold text-accent"
                >
                    View All Posts
                    <ArrowRight className="w-4 h-4" />
                </a>
            </div>
        </div>
    );
};

export default Blog;
