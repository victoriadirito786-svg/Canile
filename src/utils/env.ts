// Legge l'indirizzo del backend dal file .env.
// Le variabili lette dal browser devono iniziare con VITE_.
const backendUrl: string | undefined = import.meta.env.VITE_BACKEND_URL;

if (!backendUrl) {
  throw new Error("Manca VITE_BACKEND_URL nel file .env");
}

export const env = { backendUrl };
