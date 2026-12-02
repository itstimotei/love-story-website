import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-muted p-4 text-center">
      <div>
        <h1 className="mb-4 text-4xl font-bold">Pagină negăsită</h1>
        <Link to="/" className="text-primary underline">Înapoi la pagina principală</Link>
      </div>
    </main>
  );
}
