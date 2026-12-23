import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center scene">
      <div className="text-center">
        <h1 className="text-8xl font-display mb-4">404</h1>
        <p className="text-xl text-ink mb-4">Oops! Page not found</p>
        <a href="/" className="inline-flex h-12 px-6 items-center rounded-xl btn-primary">
          Return to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
