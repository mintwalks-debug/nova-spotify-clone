import { useParams, Link, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { ArrowRight, Clock, User, Calendar, Phone, MessageCircle, Share2, Briefcase } from 'lucide-react';
import { getBlogBySlug, blogPosts } from '@/data/blogPosts';

function BlogArticle() {
  const { slug } = useParams<{ slug: string }>();
  const [readProgress, setReadProgress] = useState(0);
  const post = slug ? getBlogBySlug(slug) : null;

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setReadProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!post) return <Navigate to="/blogs" replace />;

  const relatedPosts = blogPosts.filter(p => p.slug !== post.slug && p.category === post.category).slice(0, 3);

  return (
    <div className="pt-16 lg:pt-20">
      {/* Reading Progress */}
      <div className="fixed top-16 lg:top-20 left-0 right-0 z-40 h-1 bg-border">
        <div className="h-full bg-accent transition-all" style={{ width: `${readProgress}%` }} />
      </div>

      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/blogs" className="text-primary-foreground/60">Blog</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground line-clamp-1">{post.title}</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <span className="inline-block px-3 py-1 bg-accent/20 text-accent-foreground rounded-full text-sm font-medium mb-4">{post.category}</span>
          <h1 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-primary-foreground/60 text-sm">
            <span className="flex items-center gap-1"><User className="h-4 w-4" /> {post.author}</span>
            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {new Date(post.date).toLocaleDateString('en-KE', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readTime} read</span>
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Article */}
            <article className="lg:col-span-3 prose prose-lg max-w-none">
              {/* Featured Image Placeholder */}
              <div className="w-full h-64 md:h-96 bg-secondary rounded-xl flex items-center justify-center mb-8 not-prose">
                <Briefcase className="h-16 w-16 text-muted-foreground/20" />
              </div>

              {/* Content */}
              <div className="text-foreground leading-relaxed space-y-4">
                {post.content.split('\n\n').map((paragraph, i) => {
                  if (paragraph.startsWith('## ')) {
                    return <h2 key={i} className="font-heading text-2xl font-bold text-foreground mt-8 mb-4">{paragraph.replace('## ', '')}</h2>;
                  }
                  return <p key={i} className="text-muted-foreground leading-relaxed">{paragraph}</p>;
                })}
              </div>

              {/* Mid-article CTA */}
              <div className="bg-accent/5 border border-accent/20 rounded-xl p-6 my-8 not-prose">
                <h3 className="font-heading text-lg font-bold text-foreground mb-2">Need help with this?</h3>
                <p className="text-muted-foreground text-sm mb-4">Our experts can assist you with any questions about this topic.</p>
                <div className="flex gap-3">
                  <Link to="/tax-appointment">
                    <Button size="sm" className="bg-accent hover:bg-accent/90 text-accent-foreground"><Phone className="h-3 w-3" /> Talk to an Expert</Button>
                  </Link>
                  <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer">
                    <Button size="sm" variant="outline"><MessageCircle className="h-3 w-3" /> WhatsApp</Button>
                  </a>
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-8 not-prose">
                {post.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 bg-secondary text-muted-foreground rounded-full text-xs font-medium">{tag}</span>
                ))}
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-6">
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-foreground mb-2">Expert Help</h3>
                  <p className="text-muted-foreground text-sm mb-4">Let our tax experts handle this for you.</p>
                  <Link to="/tax-appointment">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold mb-2"><Phone className="h-4 w-4" /> Book Consultation</Button>
                  </Link>
                  <a href="https://wa.me/254711827149" target="_blank" rel="noopener noreferrer">
                    <Button variant="outline" className="w-full"><MessageCircle className="h-4 w-4" /> WhatsApp Us</Button>
                  </a>
                </CardContent>
              </Card>

              {relatedPosts.length > 0 && (
                <Card className="border-border">
                  <CardContent className="p-6">
                    <h3 className="font-heading font-bold text-foreground mb-3">Related Articles</h3>
                    <ul className="space-y-3">
                      {relatedPosts.map(rp => (
                        <li key={rp.slug}>
                          <Link to={`/blogs/${rp.slug}`} className="text-sm text-muted-foreground hover:text-accent transition-colors line-clamp-2">{rp.title}</Link>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              )}
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}

export default BlogArticle;
