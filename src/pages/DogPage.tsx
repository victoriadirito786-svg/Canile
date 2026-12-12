import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { env } from "../utils/env";
import DogForm from "../components/DogForm";
import type { Dog } from "../data/dog";
import { ArrowLeft } from "lucide-react";
import Button from "../components/Button";
import { AutoSkeleton } from "auto-skeleton-react";

const DogPage = () => {
  const { id } = useParams<{ id: string }>();
  const [currentDog, setCurrentDog] = useState<Dog>();
  const [notFound, setNotFound] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${env.backendUrl}/dogs/${id}`)
      .then((res) => {
        if (res.status === 404) {
          setNotFound(true);
          return undefined;
        }
        return res.json();
      })
      .then((data: Dog | undefined) => {
        if (!data) return;
        setCurrentDog(data);
        document.title = `${data.name} | Canile`;
      });
  }, [id]);

  async function onUpdateDog(data: Omit<Dog, "id">) {
    await fetch(`${env.backendUrl}/dogs/${id}`, {
      method: "PUT",
      body: JSON.stringify(data),
      headers: { "Content-Type": "application/json" },
    });
    navigate("/");
  }

  function resetForm() {
    setCurrentDog({ ...currentDog! });
  }

  if (notFound) {
    return (
      <div className="flex justify-center p-6">
        <div className="w-full max-w-md">
          <div className="flex items-center mb-4 gap-3">
            <Link to={"/"}>
              <Button onlyIcon variant="secondary">
                <ArrowLeft />
              </Button>
            </Link>
            <h1 className="font-bold text-4xl">Cane non trovato</h1>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex justify-center p-6">
      <div className="w-full max-w-md">
        <div className="flex items-center mb-4 gap-3">
          <Link to={"/"}>
            <Button onlyIcon variant="secondary">
              <ArrowLeft />
            </Button>
          </Link>
          <h1 className="font-bold text-4xl">Modifica cane</h1>
        </div>
        <AutoSkeleton loading={!currentDog}>
          <DogForm
            defaultValues={currentDog}
            onSubmit={onUpdateDog}
            onCancel={resetForm}
          />
        </AutoSkeleton>
      </div>
    </div>
  );
};

export default DogPage;
