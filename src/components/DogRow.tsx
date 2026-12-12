import { MorphIcon } from "morphicons/react";
import { cn } from "../utils/cn";
import Button from "./Button";
import { Loader2, Trash2 } from "lucide";
import type { Dog } from "../data/dog";
import { useState } from "react";
import { Edit, Star } from "lucide-react";

type DogProps = {
  dog: Dog;
  isFavorite?: boolean;
  onToggleFavorite?: () => void;
  onDelete?: () => Promise<void>;
  onEdit?: () => void;
};

const DogRow = ({
  dog,
  isFavorite,
  onToggleFavorite,
  onDelete,
  onEdit,
}: DogProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  return (
    // riga
    <div
      className={cn(
        "flex items-center justify-between p-4 rounded-full border border-gray-300",
        isFavorite && "border-blue-600",
      )}
    >
      {/* parte sinistra (stella + i 2 testi) */}
      <div className="flex items-center gap-4">
        <Button variant="tertiary" onlyIcon onClick={onToggleFavorite}>
          <Star fill={isFavorite ? "currentColor" : "none"} />
        </Button>
        <div>
          <p className="font-semibold">{dog.name}</p>
          <p className="opacity-60">
            {dog.breed} · {dog.ageYears} anni · {dog.size} ·{" "}
            {dog.vaccinated ? "vaccinato" : "non vaccinato"}
          </p>
        </div>
      </div>

      {/* parte destra */}
      <div className="flex items-center gap-4">
        <Button variant="secondary" onlyIcon onClick={onEdit}>
          <Edit />
        </Button>

        <Button
          variant="danger"
          onlyIcon
          disabled={isDeleting}
          className={cn(isDeleting && "animate-spin")}
          onClick={async () => {
            setIsDeleting(true);
            await onDelete?.();
            setIsDeleting(false);
          }}
        >
          <MorphIcon icon={isDeleting ? Loader2 : Trash2} />
        </Button>
      </div>
    </div>
  );
};

export default DogRow;
