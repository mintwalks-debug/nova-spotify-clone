import { Outlet, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingContact from "@/components/FloatingContact";
import MouseTrail from "@/components/MouseTrail";
import { useEffect } from "react";

const Layout = () => {
    const location = useLocation();

    // Scroll to top on route change
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [location.pathname]);

    return (
        <div className="min-h-screen bg-background relative selection:bg-primary/30 text-foreground">
            <MouseTrail />
            <Header />

            {/* 
        We don't enforce padding here because Index page handles Hero overlap differently 
        than standard content pages. Individual pages should manage their top padding 
        Use <main> for semantics
      */}
            <main className="relative">
                <Outlet />
            </main>

            <Footer />
            <FloatingContact />
        </div>
    );
};

export default Layout;
