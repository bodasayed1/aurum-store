import { Link } from "react-router";
import Container from "../components/Container";

function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <p className="font-display text-8xl font-bold text-gold">404</p>
      <h1 className="mt-4 text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 max-w-md text-muted">
        The page you are looking for does not exist or was moved.
      </p>
      <Link
        to="/"
        className="mt-8 rounded-full bg-gold-solid px-8 py-3 font-semibold text-black transition hover:bg-gold-light"
      >
        Back to home
      </Link>
    </Container>
  );
}

export default NotFound;