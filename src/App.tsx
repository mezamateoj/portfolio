import type { CSSProperties, ReactNode } from "react";
import s from "./app.module.css";
import { ChannelsDiagram, ProvidersDiagram } from "./diagrams";

const EMAIL = "mezamateoj@gmail.com";

const areas: {
  id: string;
  title: string;
  pitch: string;
  items: { name: string; detail: string }[];
  visual: ReactNode;
}[] = [
  {
    id: "agents",
    title: "Agents",
    pitch: "The AI sales agent that talks to clients on WhatsApp, and what keeps it safe and measurable.",
    items: [
      { name: "LLM provider layer", detail: "OpenAI, Anthropic and Gemini behind one interface, with tools, tracing and fallbacks." },
      { name: "Agent calls", detail: "WhatsApp Calls end to end, with transcription and speaker diarization." },
      { name: "Evals", detail: "A FastAPI service that scores agent quality with Langfuse, BigQuery and Cloud Run jobs." },
      { name: "Privacy", detail: "Client names, phones and emails become tokens before any LLM call." },
      { name: "Guardrails", detail: "Checks on every reply before it reaches a client." },
      { name: "Prompt versions", detail: "Every prompt is versioned, so the team can ship and roll back changes." },
    ],
    visual: <ProvidersDiagram />,
  },
  {
    id: "infrastructure",
    title: "Infrastructure",
    pitch: "The plumbing the product runs on: channels, queues and notifications.",
    items: [
      { name: "Channels", detail: "Many WhatsApp numbers and Instagram per project. New data models and one router for every message in and out." },
      { name: "Message queue", detail: "Client messages run in Cloud Tasks workers. Deploys no longer drop agent replies (615 lost in 4 weeks before)." },
      { name: "Notifications", detail: "Pub/Sub and Firebase push, with schedulers and workers for async work." },
    ],
    visual: <ChannelsDiagram />,
  },
  {
    id: "observability",
    title: "Observability",
    pitch: "Knowing what the system and the agent do, before a client tells us.",
    items: [
      { name: "Logger and tracer", detail: "Internal packages for structured logs, PII redaction and GCP trace correlation." },
      { name: "OpenTelemetry", detail: "Traces and metrics across services. Agent tool calls are traced in Grafana." },
      { name: "Grafana alerts", detail: "Alerts as code, on worker errors and queue backlog." },
      { name: "Langfuse", detail: "Traces of agent replies and LLM token use per model." },
    ],
    visual: (
      <pre className={s.log}>
        <span className={s.logInfo}>info</span> agent.reply trace=7f3a… 812ms{"\n"}
        <span className={s.logInfo}>info</span> tool.call search_units 96ms{"\n"}
        <span className={s.logWarn}>warn</span> phone=<span className={s.redacted}>[redacted]</span>
      </pre>
    ),
  },
  {
    id: "performance",
    title: "Performance",
    pitch: "Faster builds, faster starts, and a database that does less work.",
    items: [
      { name: "Docker builds", detail: "Build time from 10 minutes to 3. Servers no longer compile TypeScript at every start." },
      { name: "Bun runtime", detail: "Moved a service from Node to Bun." },
      { name: "Database", detail: "Indexes for the expensive queries, 274 reads trimmed to the columns they use, and a clients count 5x faster." },
    ],
    visual: <BuildTimeBars />,
  },
];

const integrations = ["Sperant", "HubSpot", "iCuadra", "PlanOK", "Banca.me", "Monday"];

const past = [
  { what: "Full-stack app that talks to SAP", stack: "Next.js · TypeScript · Django · AWS CDK" },
  { what: "Core RAG pipeline for a chatbot, plus ML models in production", stack: "LlamaIndex · vector DBs · Fargate" },
  { what: "Random Forest tuned with Optuna, query tuning, Glue ETL", stack: "Python · Optuna · AWS Glue" },
];

export default function Home() {
  return (
    <div className={s.page}>
      <Nav />
      <main className={s.main}>
        <Hero />
        <BuiltAtLidz />
        <CurrentlyBuilding />
        <PastStuff />
        <OffHours />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className={s.nav}>
      <div className={s.contactLinks}>
        <A href="https://www.linkedin.com/in/mezamateo/">LinkedIn</A>
        <A href={`mailto:${EMAIL}`}>{EMAIL}</A>
      </div>
      <nav className={s.navLinks}>
        <a href="#work">Work</a>
        <a href="#past">Past</a>
        <a href="#hi">Say hi</a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className={`${s.hero} ${s.fadeIn}`}>
      <div className={s.heroDots} aria-hidden />
      <div className={s.heroDots2} aria-hidden />
      <h1 className={s.heroTitle}>
        Hey, I'm
        <br />
        <span className={s.heroName} data-text="Mateo Meza.">
          Mateo Meza.
        </span>
      </h1>
      <p className={s.heroIntro}>
        Software Engineer at <A href="https://www.lidz.ai/">Lidz</A>, mostly infrastructure, agents and performance.
      </p>
    </section>
  );
}

function BuiltAtLidz() {
  return (
    <Section id="work" title="Stuff I built." delay={0.3} tinted>
      <p className={s.workIntro}>At Lidz my work sits in four areas.</p>
      <div className={s.areas}>
        {areas.map((a) => (
          <article key={a.id} className={s.area}>
            <div className={s.areaText}>
              <h3 className={s.areaTitle}>{a.title}</h3>
              <p className={s.cardBody}>{a.pitch}</p>
              <ul className={s.areaItems}>
                {a.items.map((item) => (
                  <li key={item.name}>
                    <strong>{item.name}</strong>
                    <span>{item.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className={s.areaVisual}>{a.visual}</div>
          </article>
        ))}
      </div>
      <p className={s.integrations}>
        <span className={s.label}>Also integrations with</span> {integrations.join(" · ")}
      </p>
    </Section>
  );
}

function BuildTimeBars() {
  return (
    <div className={s.bars} role="img" aria-label="Docker build time from 10 minutes to 3 minutes">
      <div className={s.barRow}>
        <span className={s.label}>Before</span>
        <span className={s.bar} style={{ width: "100%" }} />
        <span className={s.barValue}>10 min</span>
      </div>
      <div className={s.barRow}>
        <span className={s.label}>After</span>
        <span className={`${s.bar} ${s.barFast}`} style={{ width: "30%" }} />
        <span className={s.barValue}>3 min</span>
      </div>
    </div>
  );
}

function CurrentlyBuilding() {
  return (
    <Section title="Currently building." delay={0.35}>
      <div className={s.build}>
        <h3 className={s.buildTitle}>
          <A href="https://cargup.cl/">CargUp</A>
        </h3>
        <p className={s.buildBody}>
          A freight marketplace for Chile. You tell the chat what you need to move in one sentence and see a price range
          at once. Verified drivers send offers, and the payment stays protected until delivery.
        </p>
      </div>
    </Section>
  );
}

function PastStuff() {
  return (
    <Section id="past" title="Past stuff." delay={0.5}>
      <ul className={s.pastList}>
        {past.map((p) => (
          <li key={p.what} className={s.pastRow}>
            <p>{p.what}</p>
            <span className={s.stack}>{p.stack}</span>
          </li>
        ))}
        <li className={s.pastRow}>
          <p className={s.mutedText}>Plus plenty of random personal projects I'll never finish.</p>
          <span />
        </li>
      </ul>
    </Section>
  );
}

function OffHours() {
  const hobbies = ["Lifting weights", "Video games", "Anime"];
  return (
    <Section title="When I'm not coding." delay={0.6}>
      <div className={s.hobbies}>
        {hobbies.map((h, i) => (
          <div key={h} className={s.hobby} style={{ "--dot-angle": `${i * 60}deg` } as CSSProperties}>
            <span className={s.hobbyName}>{h}</span>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer id="hi" className={s.footer}>
      <div className={s.footerDots} aria-hidden />
      <h2 className={s.footerTitle}>Say hi.</h2>
      <a className={s.footerMail} href={`mailto:${EMAIL}`}>
        {EMAIL}
      </a>
      <div className={s.footerMeta}>
        <A href="https://www.linkedin.com/in/mezamateo/">LinkedIn</A>
      </div>
    </footer>
  );
}

function Section({
  id,
  title,
  delay,
  tinted,
  children,
}: {
  id?: string;
  title: string;
  delay: number;
  tinted?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className={`${s.section} ${tinted ? s.sectionTinted : ""} ${s.fadeIn}`}
      style={{ animationDelay: `${delay}s` }}
    >
      <div className={s.sectionHead}>
        <h2 className={s.sectionTitle}>{title}</h2>
      </div>
      <div className={s.sectionBody}>{children}</div>
    </section>
  );
}

function A({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a className={s.a} href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
      {children}
    </a>
  );
}
