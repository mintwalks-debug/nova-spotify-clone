import { Helmet } from "react-helmet-async";

interface SEOProps {
    title: string;
    description?: string;
    keywords?: string;
    canonical?: string;
    robots?: string;
    author?: string;
    publisher?: string;
    schema?: Record<string, any>;
}

const SEO = ({
    title,
    description = "Orbyza - Leading Digital Marketing Agency specializing in SEO, SMM, and PPC.",
    keywords = "seo services, digital marketing, ppc, social media marketing, orbyza",
    canonical,
    robots = "index, follow",
    author = "Orbyza",
    publisher = "Orbyza",
    schema
}: SEOProps) => {
    return (
        <Helmet>
            {/* Primary Meta Tags */}
            <title>{title} | Orbyza</title>
            <meta name="title" content={`${title} | Orbyza`} />
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords} />
            <meta name="robots" content={robots} />
            <meta name="author" content={author} />
            <link rel="publisher" href="https://orbyza.com" />

            {/* Canonical Link */}
            {canonical && <link rel="canonical" href={`https://orbyza.com${canonical}`} />}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content="website" />
            <meta property="og:url" content={`https://orbyza.com${canonical || ""}`} />
            <meta property="og:title" content={`${title} | Orbyza`} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content="https://orbyza.com/og-image.jpg" />

            {/* Twitter */}
            <meta property="twitter:card" content="summary_large_image" />
            <meta property="twitter:url" content={`https://orbyza.com${canonical || ""}`} />
            <meta property="twitter:title" content={`${title} | Orbyza`} />
            <meta property="twitter:description" content={description} />
            <meta property="twitter:image" content="https://orbyza.com/og-image.jpg" />

            {/* Structured Data */}
            {schema && (
                <script type="application/ld+json">
                    {JSON.stringify(schema)}
                </script>
            )}
        </Helmet>
    );
};

export default SEO;
