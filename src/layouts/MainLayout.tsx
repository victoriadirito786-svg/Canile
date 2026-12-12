import { Link, Outlet } from "react-router";
import { Heart } from "lucide-react";
import { useDog } from "../context/DogContext";

const MainLayout = () => {
  const { favoriteIds } = useDog();
  return (
    <>
      <header className="h-16 bg-blue-500 sticky top-0 text-white flex items-center justify-between px-6">
        <Link to={"/"} className="font-bold text-xl">
          Canile
        </Link>
        <p className="flex items-center gap-2">
          <Heart /> Preferiti: {favoriteIds.length}
        </p>
      </header>
      <Outlet />
    </>
  );
};

export default MainLayout;
