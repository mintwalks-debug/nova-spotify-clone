import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from '@/components/ui/breadcrumb';
import { ArrowRight, Newspaper } from 'lucide-react';
import { newsArticles } from '@/data/blogPosts';

const categories = ['All', 'Tax News', 'KRA Updates', 'Business News'];

function NewsMedia() {
  const [activeCategory, setActiveCategory] = useState('All');
  const filtered = activeCategory === 'All' ? newsArticles : newsArticles.filter(a => a.category === activeCategory);

  return (
    <div className="pt-16 lg:pt-20">
      <section className="bg-primary py-16">
        <div className="container mx-auto px-4">
          <Breadcrumb className="mb-6">
            <BreadcrumbList>
              <BreadcrumbItem><BreadcrumbLink asChild><Link to="/" className="text-primary-foreground/60">Home</Link></BreadcrumbLink></BreadcrumbItem>
              <BreadcrumbSeparator className="text-primary-foreground/40" />
              <BreadcrumbItem><BreadcrumbPage className="text-primary-foreground">News & Media</BreadcrumbPage></BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-4">News & Media</h1>
          <p className="text-primary-foreground/70 text-lg">Latest tax news, KRA updates, and business developments in Kenya.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          {/* Filter */}
          <div className="flex flex-wrap gap-2 mb-8">
            {categories.map(cat => (
              <button key={cat} onClick={() => setActiveCategory(cat)} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${activeCategory === cat ? 'bg-primary text-primary-foreground' : 'bg-secondary text-foreground hover:bg-secondary/80'}`}>
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(article => (
              <Card key={article.slug} className="group hover:shadow-lg transition-all hover:-translate-y-1 overflow-hidden border-border">
                <div className="h-48 bg-primary/5 flex items-center justify-center">
                  <Newspaper className="h-12 w-12 text-primary/20" />
                </div>
                <CardContent className="p-5">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs px-2 py-0.5 bg-accent/10 text-accent rounded-full font-medium">{article.category}</span>
                    <span className="text-xs text-muted-foreground">{new Date(article.date).toLocaleDateString('en-KE', { year: 'numeric', month: 'short', day: 'numeric' })}</span>
                  </div>
                  <h3 className="font-heading font-bold text-foreground mb-2 line-clamp-2">{article.title}</h3>
                  <p className="text-muted-foreground text-sm line-clamp-2 mb-3">{article.excerpt}</p>
                  <span className="text-accent text-sm font-medium inline-flex items-center gap-1">
                    Read More <ArrowRight className="h-3 w-3" />
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default NewsMedia;
