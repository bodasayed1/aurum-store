import { Link } from "react-router";
import Container from "../components/Container";

const features = [
  { title: "Curated selection", text: "Hand-picked products across every category." },
  { title: "Fast delivery", text: "Quick shipping straight to your door." },
  { title: "Secure checkout", text: "Your data and payments stay protected." },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-solid/20 blur-3xl" />

        <Container className="relative py-20 text-center sm:py-32">
          <p className="text-sm uppercase tracking-[0.3em] text-gold">Welcome to Aurum</p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-6xl">
            Timeless style,{" "}
            <span className="bg-linear-to-r from-gold-solid to-gold-light bg-clip-text text-transparent">
              golden quality
            </span>
          </h1>
          <p className="mx-auto mt-6 max-w-xl text-muted sm:text-lg">
            Discover electronics, jewelery and fashion picked for people who love
            quality.
          </p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link
              to="/products"
              className="rounded-full bg-gold-solid px-8 py-3 font-semibold text-black transition hover:bg-gold-light"
            >
              Shop now
            </Link>
            <Link
              to="/about"
              className="rounded-full border border-line px-8 py-3 font-semibold transition hover:border-gold hover:text-gold"
            >
              Learn more
            </Link>
          </div>
        </Container>
      </section>

      {/* Features */}
      <Container className="pb-20">
        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-2xl border border-line bg-card p-6 transition hover:border-gold"
            >
              <h3 className="font-display text-xl font-semibold text-gold">
                {feature.title}
              </h3>
              <p className="mt-2 text-muted">{feature.text}</p>
            </div>
          ))}
        </div>
      </Container>
    </>
  );
}

export default Home;