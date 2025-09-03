import { useLocation } from "react-router-dom";
import { useEffect } from "react";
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
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="text-8xl font-poppins font-bold text-primary mb-4">404</div>
        <h1 className="text-2xl font-poppins font-bold text-secondary mb-4">Stránka nebola nájdená</h1>
        <p className="text-muted-foreground mb-8">
          Prepáčte, ale stránka ktorú hľadáte neexistuje alebo bola premiestnená.
        </p>
        <Button 
          onClick={() => window.location.href = "/"}
          className="brand-gradient hover:shadow-brand transition-smooth"
        >
          Späť na domovskú stránku
        </Button>
      </div>
    </div>
  );
};

export default NotFound;
