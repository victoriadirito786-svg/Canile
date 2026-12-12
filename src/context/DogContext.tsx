import {
  createContext,
  use,
  useEffect,
  useState,
  type Dispatch,
  type ReactNode,
  type SetStateAction,
} from "react";
import type { Dog } from "../data/dog";

type DogContextType = {
  dogs: Dog[];
  setDogs: Dispatch<SetStateAction<Dog[]>>;
  favoriteIds: string[];
  setFavoriteIds: Dispatch<SetStateAction<string[]>>;
};
export const DogContext = createContext<DogContextType | undefined>(undefined);

type DogProviderProps = {
  children: ReactNode;
};

const DogProvider = ({ children }: DogProviderProps) => {
  const [dogs, setDogs] = useState<Dog[]>([]);
  // all'avvio legge i preferiti salvati nel browser (se ci sono)
  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    const saved = localStorage.getItem("favoriteIds");
    return saved ? (JSON.parse(saved) as string[]) : [];
  });

  // ogni volta che i preferiti cambiano, li salva nel browser
  useEffect(() => {
    localStorage.setItem("favoriteIds", JSON.stringify(favoriteIds));
  }, [favoriteIds]);

  return (
    <DogContext
      value={{
        dogs,
        setDogs,
        favoriteIds,
        setFavoriteIds,
      }}
    >
      {children}
    </DogContext>
  );
};

export default DogProvider;

export function useDog() {
  const context = use(DogContext);
  if (!context) {
    throw new Error(
      "useDog deve essere usato da un componente che è all'interno di <DogProvider />",
    );
  }
  return context;
}
