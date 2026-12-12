import { ArrowLeft } from "lucide-react";
import { Link } from "react-router";
import Button from "../components/Button";

const NotFoundPage = () => {
  return (
    <div className="flex justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex items-center mb-4 gap-3">
          <Link to={"/"}>
            <Button onlyIcon variant="secondary">
              <ArrowLeft />
            </Button>
          </Link>
          <h1 className="font-bold text-4xl">Pagina non trovata</h1>
        </div>
      </div>
    </div>
  );
};

export default NotFoundPage;
