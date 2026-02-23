import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { motion } from "framer-motion";
import { Home, ArrowLeft, MapPinOff } from "lucide-react";
import { Button } from "@/components/ui/button";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center bg-background px-4 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
        className="mb-8"
      >
        <img
          src="/orbyza-logo.png"
          alt="Orbyza Logo"
          className="h-32 w-auto drop-shadow-2xl sm:h-48"
        />
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="mb-6 bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-3xl font-extrabold text-transparent sm:text-5xl"
      >
        Lost in the Digital Space?
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
        className="mb-8 max-w-md text-lg text-muted-foreground"
      >
        Please click any of the sections in header or footer as you are on the wrong page.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        className="flex gap-4"
      >
        <Button asChild size="lg" className="group">
          <Link to="/">
            <Home className="mr-2 h-4 w-4 transition-transform group-hover:-translate-y-1" />
            Return Home
          </Link>
        </Button>
        <Button asChild variant="outline" size="lg" className="group">
          <Link to="/services">
            <ArrowLeft className="mr-2 h-4 w-4 transition-transform group-hover:-translate-x-1" />
            View Services
          </Link>
        </Button>
      </motion.div>
    </div>
  );
};

export default NotFound;
