import { useEffect, useState } from "react";
import Button from "./Button";
import type { Dog } from "../data/dog";
import type { Shelter } from "../data/shelter";
import { Loader2, Plus, Save } from "lucide";
import { MorphIcon } from "morphicons/react";
import { cn } from "../utils/cn";
import { env } from "../utils/env";

type DogFormProps = {
  defaultValues?: typeof defaultState.values;
  onSubmit?: (data: Omit<Dog, "id">) => Promise<void>;
  onCancel?: () => void;
};

const defaultState = {
  isSubmitting: false,
  values: {
    name: "",
    breed: "",
    ageYears: "" as number | "", // "" = casella vuota (così si può scrivere anche un numero negativo)
    size: "media" as Dog["size"],
    vaccinated: false,
    shelterId: "",
  },
  errors: {
    name: [] as string[],
    breed: [] as string[],
    ageYears: [] as string[],
    shelterId: [] as string[],
  },
};

const sizes: Dog["size"][] = ["piccola", "media", "grande"];

const DogForm = ({ defaultValues, onSubmit, onCancel }: DogFormProps) => {
  const [formState, setFormState] = useState(defaultState);
  const [shelters, setShelters] = useState<Shelter[]>([]);

  useEffect(() => {
    setFormState({
      ...defaultState,
      values: defaultValues || defaultState.values,
    });
  }, [defaultValues]);

  useEffect(() => {
    fetch(`${env.backendUrl}/shelters`)
      .then((res) => res.json())
      .then((data: Shelter[]) => setShelters(data));
  }, []);

  async function addDog(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();

    let errors = { ...defaultState.errors };

    setFormState((prev) => ({
      ...prev,
      errors: defaultState.errors,
    }));

    if (!formState.values.name.trim()) {
      errors = { ...errors, name: ["Nome obbligatorio"] };
    }

    if (!formState.values.breed.trim()) {
      errors = { ...errors, breed: ["Razza obbligatoria"] };
    }

    if (formState.values.ageYears === "") {
      errors = { ...errors, ageYears: ["Età obbligatoria"] };
    } else if (Number(formState.values.ageYears) < 0) {
      errors = { ...errors, ageYears: ["L'età non può essere negativa"] };
    }

    if (!formState.values.shelterId) {
      errors = { ...errors, shelterId: ["Scegli un rifugio"] };
    }

    if (Object.values(errors).some((arr) => arr.length)) {
      setFormState((prev) => ({ ...prev, errors }));
      return;
    }

    setFormState((prev) => ({ ...prev, isSubmitting: true }));
    await onSubmit?.({
      ...formState.values,
      ageYears: Number(formState.values.ageYears),
    });
    setFormState(defaultState);
  }

  return (
    <form onSubmit={addDog} className="mb-8 flex flex-col gap-4">
      <input
        className="bg-gray-200 rounded-full w-full py-2 px-4"
        placeholder="Nome"
        value={formState.values.name}
        onChange={(e) => {
          setFormState((prev) => ({
            ...prev,
            values: { ...prev.values, name: e.target.value },
          }));
        }}
      />
      {formState.errors.name.map((error, i) => (
        <p key={i} className="text-red-500 text-xs">
          {error}
        </p>
      ))}
      <input
        className="bg-gray-200 rounded-full w-full py-2 px-4"
        placeholder="Razza"
        value={formState.values.breed}
        onChange={(e) => {
          setFormState((prev) => ({
            ...prev,
            values: { ...prev.values, breed: e.target.value },
          }));
        }}
      />
      {formState.errors.breed.map((error, i) => (
        <p key={i} className="text-red-500 text-xs">
          {error}
        </p>
      ))}
      <input
        className="bg-gray-200 rounded-full w-full py-2 px-4"
        placeholder="Età (anni)"
        type="number"
        value={formState.values.ageYears}
        onChange={(e) => {
          setFormState((prev) => ({
            ...prev,
            values: {
              ...prev.values,
              ageYears: e.target.value === "" ? "" : +e.target.value,
            },
          }));
        }}
      />
      {formState.errors.ageYears.map((error, i) => (
        <p key={i} className="text-red-500 text-xs">
          {error}
        </p>
      ))}
      <select
        className="bg-gray-200 rounded-full w-full py-2 px-4"
        value={formState.values.size}
        onChange={(e) => {
          setFormState((prev) => ({
            ...prev,
            values: { ...prev.values, size: e.target.value as Dog["size"] },
          }));
        }}
      >
        {sizes.map((size) => (
          <option key={size} value={size}>
            Taglia {size}
          </option>
        ))}
      </select>
      <select
        className="bg-gray-200 rounded-full w-full py-2 px-4"
        value={formState.values.shelterId}
        onChange={(e) => {
          setFormState((prev) => ({
            ...prev,
            values: { ...prev.values, shelterId: e.target.value },
          }));
        }}
      >
        <option value="">Scegli un rifugio</option>
        {shelters.map((shelter) => (
          <option key={shelter.id} value={shelter.id}>
            {shelter.name} ({shelter.city})
          </option>
        ))}
      </select>
      {formState.errors.shelterId.map((error, i) => (
        <p key={i} className="text-red-500 text-xs">
          {error}
        </p>
      ))}
      <label className="flex items-center gap-2 px-4">
        <input
          type="checkbox"
          checked={formState.values.vaccinated}
          onChange={(e) => {
            setFormState((prev) => ({
              ...prev,
              values: { ...prev.values, vaccinated: e.target.checked },
            }));
          }}
        />
        Vaccinato
      </label>

      <div className="flex gap-4" data-skeleton-role="container">
        <Button disabled={formState.isSubmitting} className="w-fit">
          <MorphIcon
            className={cn(formState.isSubmitting && "animate-spin")}
            icon={
              formState.isSubmitting ? Loader2 : defaultValues ? Save : Plus
            }
          />
          {defaultValues ? "Modifica" : "Aggiungi"} cane
        </Button>
        {defaultValues && (
          <Button
            type="button"
            disabled={formState.isSubmitting}
            onClick={onCancel}
            variant="tertiary"
          >
            Annulla modifica
          </Button>
        )}
      </div>
    </form>
  );
};

export default DogForm;
