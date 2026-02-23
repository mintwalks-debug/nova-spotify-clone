import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { ArrowRight, Search, Briefcase, Phone } from 'lucide-react';
import { blogPosts, blogCategories } from '@/data/blogPosts';

function Blogs() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');

  const filtered = blogPosts.filter(p => {
    const matchSearch = !search || p.title.toLowerCase().includes(search.toLowerCase()) || p.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchCat = !category || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground">Blog</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">Our Blog</h1>
          <p className="text-primary-foreground/70 text-lg">Expert insights on tax, accounting, and business in Kenya.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-4 gap-8">
            {/* Main */}
            <div className="lg:col-span-3">
              {/* Search */}
              <div className="relative mb-8">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search articles..." className="pl-10" value={search} onChange={e => setSearch(e.target.value)} />
              </div>

              {/* Posts Grid */}
              <div className="grid md:grid-cols-2 gap-6">
                {filtered.map(post => (
                  <Card key={post.slug} className="group hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden border-border">
                    <div className="h-48 bg-primary/5 flex items-center justify-center">
                      <Briefcase className="h-12 w-12 text-primary/20" />
                    </div>
                    <CardContent className="p-5">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs px-2 py-0.5 bg-accent/10 text-accent rounded-full font-medium">{post.category}</span>
                        <span className="text-xs text-muted-foreground">{post.readTime}</span>
                      </div>
                      <h3 className="font-heading font-bold text-foreground mb-2 line-clamp-2">{post.title}</h3>
                      <p className="text-muted-foreground text-sm line-clamp-2 mb-3">{post.excerpt}</p>
                      <Link to={`/blogs/${post.slug}`} className="text-accent text-sm font-medium inline-flex items-center gap-1 hover:gap-2 transition-all">
                        Read More <ArrowRight className="h-3 w-3" />
                      </Link>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filtered.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-muted-foreground">No articles found matching your criteria.</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Categories */}
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-foreground mb-3">Categories</h3>
                  <ul className="space-y-2">
                    <li>
                      <button onClick={() => setCategory('')} className={`text-sm w-full text-left px-2 py-1 rounded ${!category ? 'text-accent font-medium' : 'text-muted-foreground hover:text-foreground'}`}>
                        All ({blogPosts.length})
                      </button>
                    </li>
                    {blogCategories.map(cat => (
                      <li key={cat}>
                        <button onClick={() => setCategory(cat)} className={`text-sm w-full text-left px-2 py-1 rounded ${category === cat ? 'text-accent font-medium' : 'text-muted-foreground hover:text-foreground'}`}>
                          {cat} ({blogPosts.filter(p => p.category === cat).length})
                        </button>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* Recent Posts */}
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-foreground mb-3">Recent Posts</h3>
                  <ul className="space-y-3">
                    {blogPosts.slice(0, 5).map(post => (
                      <li key={post.slug}>
                        <Link to={`/blogs/${post.slug}`} className="text-sm text-muted-foreground hover:text-accent transition-colors line-clamp-2">
                          {post.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              {/* CTA */}
              <Card className="bg-accent/5 border-accent/20">
                <CardContent className="p-6">
                  <h3 className="font-heading font-bold text-foreground mb-2">Need Expert Help?</h3>
                  <p className="text-muted-foreground text-sm mb-4">Our tax professionals are ready to assist you.</p>
                  <Link to="/tax-appointment">
                    <Button className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                      <Phone className="h-4 w-4" /> Free Consultation
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blogs;
