import { ArrowLeft } from "lucide-react";
import DogForm from "../components/DogForm";
import Button from "../components/Button";
import { Link, useNavigate } from "react-router";
import type { Dog } from "../data/dog";
import { env } from "../utils/env";
import { useEffect } from "react";

const NewDogPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Nuovo cane | Canile";
  }, []);

  async function onAddDog(data: Omit<Dog, "id">) {
    await fetch(env.backendUrl + "/dogs", {
      method: "POST",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });
    navigate("/");
  }

  return (
    <div className="flex justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-3 mb-4">
          <Link to={"/"}>
            <Button onlyIcon variant="secondary">
              <ArrowLeft />
            </Button>
          </Link>
          <h1 className="font-bold text-4xl">Aggiungi cane</h1>
        </div>
        <DogForm onSubmit={onAddDog} />
      </div>
    </div>
  );
};

export default NewDogPage;
