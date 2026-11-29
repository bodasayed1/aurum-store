import Container from "./Container";

function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col items-center justify-between gap-2 text-sm text-muted sm:flex-row">
        <span className="font-display text-lg font-semibold text-gold">
          Aurum
        </span>
        <p>
          © {new Date().getFullYear()} Aurum Store. by{" "}
          <a className="hover:text-gold" target="_blank" href="https://github.com/bodasayed1">
            BodaSayed
          </a>
          .
        </p>
      </Container>
    </footer>
  );
}

export default Footer;
