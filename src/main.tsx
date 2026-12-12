import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/HomePage";
import NewDogPage from "./pages/NewDogPage";
import DogPage from "./pages/DogPage";
import NotFoundPage from "./pages/NotFoundPage";
import MainLayout from "./layouts/MainLayout";
import DogProvider from "./context/DogContext";

const router = createBrowserRouter([
  {
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "/dogs/new",
        element: <NewDogPage />,
      },
      {
        path: "/dogs/:id",
        element: <DogPage />,
      },
      {
        path: "*",
        element: <NotFoundPage />,
      },
    ],
  },
]);

// entry point dell'app => ovvero da dove parte tutto il codice
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <DogProvider>
      <RouterProvider router={router} />
    </DogProvider>
  </StrictMode>,
);
