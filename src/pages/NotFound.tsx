import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { FileQuestion } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-4">
      <div className="text-center">
        <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 flex items-center justify-center">
          <FileQuestion className="w-12 h-12 text-gray-400" />
        </div>
        <h1 className="mb-3 text-hero text-black font-bold">404</h1>
        <p className="mb-6 text-section text-gray-600">Oops! Page not found</p>
        <Link 
          to="/dashboard" 
          className="inline-block px-6 py-3 bg-black text-white rounded-button text-label font-semibold hover:bg-gray-900 transition-colors"
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
