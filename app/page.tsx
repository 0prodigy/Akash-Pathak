const EMAIL = 'pathakvikash9211@gmail.com';
const MAILTO = `mailto:${EMAIL}?subject=${encodeURIComponent('AI agent project')}&body=${encodeURIComponent(
  'What we are building:\n\nWhat is not working:\n\nWhen we need it:\n',
)}`;
const GITHUB = 'https://github.com/0prodigy';
const LINKEDIN = 'https://www.linkedin.com/in/akash-pathak-0796a7165';

const services = [
  {
    name: 'Production review',
    length: '1 week',
    text: 'I read your agent’s code, traces and infrastructure, then test where it fails. You get a written list of what to fix first, and how.',
  },
  {
    name: 'Evaluation setup',
    length: '3 to 4 weeks',
    text: 'I build the tests that show whether a prompt, model or tool change made your product better or worse. Your team owns them when I leave.',
  },
  {
    name: 'Team workshop',
    length: '1 or 2 days',
    text: 'Hands-on training for your engineers on agent design, evaluation, sandboxing and human approval. We use your own product as the example.',
  },
];

const jobs = [
  {
    role: 'Senior Platform Engineer, supply-chain AI company',
    dates: 'Jul 2024 to present',
    points: [
      'Built the Agent SDK that every AI agent workflow in the product runs on, and the framework that evaluates those agents.',
      'Led delivery of an AI agent that builds, runs and releases data pipelines from a conversation, with sandboxed execution and human approval.',
      'Set technical direction for a Ray and Spark platform that handles up to 1.5 billion rows in one production run. Cut 3,000-simulation runs from days to about 30 minutes.',
    ],
  },
  {
    role: 'Engineering Team Lead, Tune AI',
    dates: 'Mar 2021 to Jun 2024',
    points: [
      'Led 8 engineers. Put Llama 2 into production within 24 hours of its release and Llama 3 within 1 hour.',
      'Scaled the chat product to more than 500,000 users.',
      'Built a Kubernetes operator with GPU-aware scheduling: 60% faster cold starts and 35% higher GPU utilization.',
      'Built a model-serving layer that cut inference latency by 40%.',
    ],
  },
];

const projects = [
  {
    name: 'OpenE2B',
    text: 'An open-source sandbox platform for running untrusted AI-agent code, written in Go. Containers work today. Firecracker microVMs are in progress.',
    href: 'https://github.com/0prodigy/OpenE2B',
  },
  {
    name: 'Private-network VM access',
    text: 'A Go tunnel and client SDK that give engineers access to ML training machines without exposing them to the public internet.',
  },
];

const link = 'underline decoration-line underline-offset-4 hover:decoration-accent';
const h2 = 'text-2xl md:text-3xl mb-8';

export default function Home() {
  return (
    <div className="mx-auto max-w-4xl px-6">
      <header className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-6 text-sm">
        <a href="#top" className="font-semibold">Akash Pathak</a>
        <nav aria-label="Main" className="flex gap-5 text-muted">
          <a className="py-2 hover:text-accent" href="#services">Services</a>
          <a className="py-2 hover:text-accent" href="#work">Work</a>
          <a className="py-2 hover:text-accent" href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">
        <section className="py-16 md:py-28">
          <h1 className="max-w-3xl text-4xl leading-[1.12] md:text-6xl md:leading-[1.08]">
            Your AI agent works in the demo. I help you get it to production.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted">
            I’m a platform and AI infrastructure engineer. I work with engineering teams on the hard part of
            AI products: running agents safely, testing them, and knowing when they are wrong.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <a href={MAILTO} className="rounded-md bg-accent px-5 py-3 font-medium text-page hover:opacity-90">
              Tell me what’s breaking
            </a>
            <a href="#work" className={link}>See my work</a>
          </div>
        </section>

        <section id="services" className="scroll-mt-6 border-t border-line py-16">
          <h2 className={h2}>How I can help</h2>
          <ul>
            {services.map((s) => (
              <li key={s.name} className="grid gap-x-8 gap-y-2 border-b border-line py-6 first:pt-0 last:border-0 md:grid-cols-[15rem_1fr]">
                <div>
                  <h3 className="text-lg">{s.name}</h3>
                  <p className="text-sm text-accent">{s.length}</p>
                </div>
                <p className="leading-relaxed text-muted">{s.text}</p>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-2xl leading-relaxed">
            We start with a free 30-minute call. If I can help, you get a written scope and a fixed price before
            any work begins. If I can’t, I’ll say so on the call.
          </p>
        </section>

        <section id="work" className="scroll-mt-6 border-t border-line py-16">
          <h2 className={h2}>What I’ve built</h2>
          <div className="space-y-12">
            {jobs.map((j) => (
              <article key={j.role} className="grid gap-x-8 gap-y-4 md:grid-cols-[15rem_1fr]">
                <div>
                  <h3 className="text-lg leading-snug">{j.role}</h3>
                  <p className="mt-1 text-sm text-muted">{j.dates}</p>
                </div>
                <ul className="list-disc space-y-3 pl-5 leading-relaxed text-muted marker:text-accent">
                  {j.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </article>
            ))}
            {projects.map((p) => (
              <article key={p.name} className="grid gap-x-8 gap-y-2 md:grid-cols-[15rem_1fr]">
                <h3 className="text-lg leading-snug">{p.name}</h3>
                <p className="leading-relaxed text-muted">
                  {p.text}{' '}
                  {p.href && <a href={p.href} className={`${link} text-ink`}>View the code</a>}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className="scroll-mt-6 border-t border-line py-16">
          <h2 className={h2}>Start with one problem</h2>
          <p className="max-w-2xl leading-relaxed text-muted">
            Send me a few lines about what you’re building and what isn’t working. I take on a small number of
            projects at a time, in India and remotely.
          </p>
          <p className="mt-6 break-words text-lg"><a href={MAILTO} className={link}>{EMAIL}</a></p>
        </section>
      </main>

      <footer className="flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-line py-8 text-sm text-muted">
        <p>Consulting is independent work and is not connected to my employer.</p>
        <p className="flex gap-5">
          <a className="hover:text-accent" href={GITHUB}>GitHub</a>
          <a className="hover:text-accent" href={LINKEDIN}>LinkedIn</a>
        </p>
      </footer>
    </div>
  );
}
