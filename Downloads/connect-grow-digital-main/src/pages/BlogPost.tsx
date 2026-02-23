import { ArrowLeft, Calendar, User, Share2, Clock, CheckCircle } from "lucide-react";
import { useParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import NotFound from "./NotFound";
import { blogPosts } from "@/data/blogPosts";
import SEO from "@/components/SEO";

const BlogPost = () => {
    const { slug } = useParams();

    const post = slug ? blogPosts[slug] : null;

    if (!post) return <NotFound />;

    return (
        <div className="min-h-screen bg-background">
            <SEO
                title={post.title}
                description={post.content[0]?.text.substring(0, 160).replace(/<[^>]*>/g, '') + "..."}
                keywords={`${post.category.toLowerCase()}, digital marketing, ${post.title.toLowerCase().split(' ').join(', ')}`}
                author={post.author}
                canonical={`/blog/${slug}`}
            />
            {/* Hero Image */}
            <div className="w-full h-[40vh] md:h-[50vh] relative">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-background z-10"></div>
                {post.image ? (
                    <img
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            const target = e.target as HTMLImageElement;
                            target.style.display = 'none';
                        }}
                    />
                ) : (
                    <div className="w-full h-full bg-gradient-to-r from-primary/10 to-secondary/10"></div>
                )}
                <div className="absolute top-24 left-4 md:left-8 z-20">
                    <a href="/blog" className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors bg-black/40 backdrop-blur-md px-4 py-2 rounded-full">
                        <ArrowLeft className="w-4 h-4" />
                        Back to Blog
                    </a>
                </div>
            </div>

            {/* Content Container */}
            <div className="max-w-4xl mx-auto px-4 relative z-20 -mt-20 md:-mt-32">
                <div className="glass-card rounded-[2rem] p-6 md:p-12 mb-12">
                    {/* Meta */}
                    <div className="flex flex-wrap items-center gap-4 text-sm text-white/60 mb-6">
                        <span className="px-3 py-1 bg-primary/20 text-primary font-semibold rounded-full border border-primary/20">
                            {post.category}
                        </span>
                        <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {post.readTime}
                        </span>
                    </div>

                    {/* Title */}
                    <h1 className="text-3xl md:text-5xl font-black text-white mb-8 leading-tight">
                        {post.title}
                    </h1>

                    {/* Author */}
                    <div className="flex items-center justify-between border-b border-white/10 pb-8 mb-8">
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-bold">
                                {post.author[0]}
                            </div>
                            <div>
                                <div className="text-white font-medium">{post.author}</div>
                                <div className="text-white/40 text-xs">Content Creator</div>
                            </div>
                        </div>
                        <Button variant="outline" size="sm" className="gap-2 rounded-full border-white/10 hover:bg-white/10 text-white/70">
                            <Share2 className="w-4 h-4" />
                            Share
                        </Button>
                    </div>

                    {/* Article Content */}
                    <div className="prose prose-invert prose-lg max-w-none">
                        {post.content.map((section, idx) => (
                            <div key={idx} className="mb-8">
                                <h2 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                                    <CheckCircle className="w-6 h-6 text-secondary" />
                                    {section.heading}
                                </h2>
                                <div
                                    className="text-white/70 leading-relaxed"
                                    dangerouslySetInnerHTML={{ __html: section.text }}
                                />
                            </div>
                        ))}

                        <div className="bg-white/5 border-l-4 border-primary p-6 my-8 rounded-r-xl">
                            <h3 className="text-lg font-bold text-white mb-2">Key Takeaway</h3>
                            <p className="text-white/60">
                                Implementation is key. Take one action item from this guide and apply it today to see immediate results in your {post.category} efforts.
                            </p>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="mt-12 pt-8 border-t border-white/10">
                        <div className="bg-gradient-to-r from-primary/20 to-secondary/20 rounded-2xl p-8 text-center">
                            <h3 className="text-2xl font-bold text-white mb-4">Want to implement these strategies?</h3>
                            <p className="text-white/70 mb-6">Our team of experts can help you stay ahead of the curve.</p>
                            <a href="/contact">
                                <Button className="bg-white text-black hover:bg-white/90 font-bold rounded-xl px-8 py-6">
                                    Book a Consultation
                                </Button>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BlogPost;
