import Container from "../components/Container";

const values = [
  { title: "Quality first", text: "Every product is chosen with care." },
  { title: "Honest pricing", text: "Fair prices with no hidden surprises." },
  { title: "Customer focus", text: "Real people ready to help you." },
];

function About() {
  return (
    <Container className="py-16">
      <div className="mx-auto max-w-2xl text-center">
        <h1 className="font-display text-4xl font-bold">
          About <span className="text-gold">Aurum</span>
        </h1>
        <p className="mt-6 leading-relaxed text-muted">
          Aurum is a demo store built with React, React Router and Tailwind CSS.
          Products are loaded live from the Fake Store API.
        </p>
      </div>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        {values.map((item) => (
          <div
            key={item.title}
            className="rounded-2xl border border-line bg-card p-6 text-center"
          >
            <h3 className="font-display text-xl font-semibold text-gold">
              {item.title}
            </h3>
            <p className="mt-2 text-muted">{item.text}</p>
          </div>
        ))}
      </div>
    </Container>
  );
}

export default About;