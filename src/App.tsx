import styles from "./app.module.css";

export default function Home() {
  return (
    <main className={styles.text}>
      <h1 className={styles.fadeIn} style={{ animationDelay: "0.1s" }}>
        Hey 👋
      </h1>

      <p
        className={styles.fadeIn}
        style={{
          animationDelay: "0.2s",
          fontSize: "1.75rem",
          marginTop: "4rem",
        }}
      >
        I'm Mateo Meza{" "}
        <a
          href="https://www.linkedin.com/in/mezamateo/"
          target="_blank"
          rel="noreferrer"
          className={styles.a}
        >
          Linkedin
        </a>{" "}
      </p>

      <section
        className={`${styles.currentSection} ${styles.fadeIn}`}
        style={{ animationDelay: "0.4s" }}
      >
        <h2>Right Now I'm…</h2>
        <ul className={styles.currentList}>
          <li>
            Learning and going through{" "}
            <a
              href="https://csprimer.com/courses/"
              target="_blank"
              rel="noreferrer"
              className={styles.a}
            >
              CS Primer
            </a>
          </li>

          <li>
            Working as a Software Engineer at{" "}
            <a
              href="https://www.lidz.ai/"
              target="_blank"
              rel="noreferrer"
              className={styles.a}
            >
              Lidz
            </a>
          </li>
        </ul>

        <p style={{ fontSize: "1.25rem", lineHeight: 1.4, marginTop: "2rem" }}>
          Some of the things I've contributed to:
          <br />
          <br />- Created an LLM provider abstraction to switch between OpenAI,
          Anthropic, and Gemini behind one interface — models, tools, tracing,
          and fallbacks.
          <br />
          <br />- Implemented WhatsApp Calls end to end: webhooks, accept/reject
          flows, call history, and transcription + diarization with OpenAI.
          <br />
          <br />- Built notification infrastructure with Pub/Sub and Firebase,
          and introduced Cloud Tasks for async processing, schedulers, and
          workers.
          <br />
          <br />- Created internal logger and tracer packages — structured
          logging, sensitive-data redaction, and GCP trace correlation.
          <br />
          <br />- Built a Python/FastAPI service to evaluate LLM agent quality
          with Langfuse, BigQuery, and Cloud Run jobs.
        </p>
      </section>

      <section
        className={`${styles.currentSection} ${styles.fadeIn}`}
        style={{ animationDelay: "0.6s" }}
      >
        <h2>Future Plans…</h2>
        <ul className={styles.currentList}>
          <li>
            Read and learn from
            <a
              href="https://dataintensive.net/"
              target="_blank"
              rel="noreferrer"
              className={styles.a}
            >
              Designing Data-Intensive Applications
            </a>
          </li>

          <li>
            Learn
            <a
              href="https://ziglang.org/"
              target="_blank"
              rel="noreferrer"
              className={styles.a}
            >
              Zig
            </a>
          </li>
        </ul>
      </section>

      <section
        className={styles.fadeIn}
        style={{ marginTop: "6rem", animationDelay: "0.8s" }}
      >
        <h2 style={{ marginBottom: "2rem" }}>Past stuff…</h2>
        <p style={{ fontSize: "1.25rem", lineHeight: 1.4 }}>
          Before Lidz, I worked full stack across a few projects:
          <br />
          <br />- Built a full-stack app integrating with SAP (Next.js,
          TypeScript, Django, AWS CDK/EC2/VPC).
          <br />
          <br />- Created the core RAG pipeline for a chatbot and deployed ML
          models in production (LlamaIndex, vector DBs, AWS Fargate).
          <br />
          <br />- Tuned a Random Forest model with Optuna and optimized data
          work — query tuning and AWS Glue ETL jobs.
          <br />
          <br />❓ Plus plenty of random personal projects I'll never finish.
        </p>
      </section>

      <section
        className={styles.fadeIn}
        style={{ marginTop: "6rem", animationDelay: "1s" }}
      >
        <p style={{ fontSize: "1.25rem", lineHeight: 1.4 }}>
          When I'm not working you'll find me lifting weights 🏋️, playing
          videogames 🎮 or watching anime 🏯.
        </p>
      </section>

      <section
        className={styles.fadeIn}
        style={{ marginTop: "6rem", animationDelay: "1.2s" }}
      >
        <p style={{ fontSize: "1.25rem", lineHeight: 1.4 }}>
          Say Hi:{" "}
          <a href="mailto:mezamateoj@gmail.com" className={styles.a}>
            mezamateoj@gmail.com
          </a>
        </p>
      </section>
    </main>
  );
}
