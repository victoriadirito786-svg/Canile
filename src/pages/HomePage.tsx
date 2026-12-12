import { useEffect, useState } from "react";
import DogRow from "../components/DogRow";
import { type Dog } from "../data/dog";
import { env } from "../utils/env";
import Button from "../components/Button";
import { Loader2, Plus } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { AutoSkeleton } from "auto-skeleton-react";
import { useDog } from "../context/DogContext";

const skeletonDog: Dog = {
  id: "",
  name: "",
  breed: "",
  ageYears: 0,
  size: "media",
  vaccinated: false,
  shelterId: "",
};

function HomePage() {
  const { dogs, setDogs, favoriteIds, setFavoriteIds } = useDog();
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    document.title = "Canile";
    loadDogs();
  }, []);

  async function loadDogs() {
    setLoading(true);
    const res = await fetch(`${env.backendUrl}/dogs`);
    const data: Dog[] = await res.json();
    console.log(data);
    
    setDogs(data);
    setLoading(false);
  }

  async function onDeleteDog(id: string) {
    await fetch(`${env.backendUrl}/dogs/${id}`, { method: "DELETE" });
    setDogs((prev) => prev.filter((dog) => dog.id !== id));
    setFavoriteIds((prev) => prev.filter((favoriteId) => favoriteId !== id));
  }

  function onToggleFavorite(id: string) {
    setFavoriteIds((prev) =>
      prev.includes(id)
        ? prev.filter((favoriteId) => favoriteId !== id)
        : [...prev, id],
    );
  }

  return (
    <>
      <section className="flex justify-center p-6">
        <div className="w-full max-w-2xl">
          {/* titolo */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="font-bold text-4xl">I cani da adottare</h1>
            {loading && !!dogs.length && <Loader2 className="animate-spin" />}
            <Link to={"/dogs/new"}>
              <Button>
                <Plus /> Aggiungi cane
              </Button>
            </Link>
          </div>

          {/* lista */}
          <div className="flex flex-col gap-4">
            {loading && !dogs.length ? (
              <AutoSkeleton loading>
                <DogRow dog={skeletonDog} />
                <DogRow dog={skeletonDog} />
                <DogRow dog={skeletonDog} />
                <DogRow dog={skeletonDog} />
              </AutoSkeleton>
            ) : !dogs.length ? (
              <div>
                <p>Non ci sono cani!</p>
              </div>
            ) : (
              dogs.map((dog) => (
                <DogRow
                  key={dog.id}
                  dog={dog}
                  isFavorite={favoriteIds.includes(dog.id)}
                  onToggleFavorite={() => onToggleFavorite(dog.id)}
                  onDelete={() => onDeleteDog(dog.id)}
                  onEdit={() => navigate(`/dogs/${dog.id}`)}
                />
              ))
            )}
          </div>
        </div>
      </section>
    </>
  );
}

export default HomePage;
