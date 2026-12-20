import { Link } from "react-router";
import { useAuth } from "../auth/useAuth";
import { setupGuideUrl, sourceUrl } from "../config";
import { t, type StringKey } from "../i18n/t";
import "../home/home.css";

const rules = ["total", "youtube", "teams", "once", "end"] as const;

const platforms: [StringKey, StringKey][] = [
  ["home.platforms.windows", "home.platforms.windowsText"],
  ["home.platforms.browser", "home.platforms.browserText"],
  ["home.platforms.mobile", "home.platforms.plannedText"],
  ["home.platforms.desktop", "home.platforms.plannedText"],
];

/** A dashboard screenshot; phones get a narrower capture so its text stays readable. */
function Shot(props: {
  name: string;
  alt: StringKey;
  size: [number, number];
  phone: [number, number];
}) {
  return (
    <figure
      className="shot stock"
      data-slot={props.name}
      data-kind="product"
      data-alt={t(props.alt)}
    >
      <picture>
        <source
          media="(max-width: 40rem)"
          srcSet={`/home/${props.name}-phone.png`}
          width={props.phone[0]}
          height={props.phone[1]}
        />
        <img
          src={`/home/${props.name}.png`}
          width={props.size[0]}
          height={props.size[1]}
          alt={t(props.alt)}
          loading="lazy"
        />
      </picture>
    </figure>
  );
}

/** The public homepage at "/", for parents who aren't signed in yet (#30). */
export function HomePage() {
  const { me } = useAuth();
  const signIn = me ? t("home.toDashboard") : t("home.signIn");

  return (
    <div className="home">
      <a className="skip" href="#main">
        {t("home.skip")}
      </a>
      <header className="nav">
        <div className="container nav-inner">
          <Link to="/" className="wordmark" aria-label={t("app.name")}>
            {t("app.name")}
          </Link>
          <Link to="/dashboard" className="nav-link">
            {signIn}
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="hero desk">
          <div className="container hero-grid">
            <div className="hero-text">
              <h1>{t("home.hero.title")}</h1>
              <p className="lead">{t("home.hero.lead")}</p>
              <div className="actions">
                <Link to="/dashboard" className="btn btn-ink">
                  {signIn}
                </Link>
                <a href={sourceUrl} className="btn btn-card">
                  {t("home.hostOwn")}
                </a>
              </div>
              <p className="status">{t("home.hero.status")}</p>
            </div>
            <div className="hero-visual">
              <figure className="sheet stock" data-slot="today" data-kind="product">
                <img
                  src="/home/today-phone.png"
                  width={784}
                  height={1376}
                  alt={t("home.hero.shotAlt")}
                  fetchPriority="high"
                />
              </figure>
              <aside className="index-card stock" aria-label={t("home.hero.cardTitle")}>
                <p className="index-card-title">{t("home.hero.cardTitle")}</p>
                <dl>
                  <div>
                    <dt>{t("home.hero.cardMinecraft")}</dt>
                    <dd>{t("home.hero.card35")}</dd>
                  </div>
                  <div>
                    <dt>{t("home.hero.cardYoutube")}</dt>
                    <dd>{t("home.hero.card22")}</dd>
                  </div>
                  <div className="index-card-total">
                    <dt>{t("home.hero.cardUsed")}</dt>
                    <dd className="pressed">{t("home.hero.card35")}</dd>
                  </div>
                </dl>
              </aside>
            </div>
          </div>
        </section>

        <section className="steps" aria-labelledby="steps-title">
          <div className="container">
            <h2 id="steps-title">{t("home.steps.title")}</h2>
            <ol className="step-list">
              <li className="step">
                <div className="step-text">
                  <h3>{t("home.steps.host.title")}</h3>
                  <p>{t("home.steps.host.text")}</p>
                </div>
                <figure className="command">
                  <pre>
                    <code>docker compose -f deploy/docker-compose.yml up -d</code>
                  </pre>
                  <figcaption>{t("home.steps.host.caption")}</figcaption>
                </figure>
              </li>
              <li className="step">
                <div className="step-text">
                  <h3>{t("home.steps.pair.title")}</h3>
                  <p>{t("home.steps.pair.text")}</p>
                </div>
                <Shot
                  name="pairing"
                  alt="home.steps.pair.alt"
                  size={[1704, 594]}
                  phone={[784, 640]}
                />
              </li>
              <li className="step">
                <div className="step-text">
                  <h3>{t("home.steps.rules.title")}</h3>
                  <p>{t("home.steps.rules.text")}</p>
                </div>
                <Shot
                  name="rules"
                  alt="home.steps.rules.alt"
                  size={[1704, 716]}
                  phone={[784, 894]}
                />
              </li>
            </ol>
          </div>
        </section>

        <section className="rules" aria-labelledby="rules-title">
          <div className="container">
            <h2 id="rules-title" className="rules-title">
              {t("home.rules.title")}
            </h2>
            <table className="rule-table">
              <thead>
                <tr>
                  <th scope="col">{t("home.rules.colRule")}</th>
                  <th scope="col">{t("home.rules.colSetting")}</th>
                  <th scope="col">{t("home.rules.colMeaning")}</th>
                </tr>
              </thead>
              <tbody>
                {rules.map((rule) => (
                  <tr key={rule}>
                    <th scope="row">{t(`home.rules.${rule}`)}</th>
                    <td className="setting">{t(`home.rules.${rule}Setting`)}</td>
                    <td>{t(`home.rules.${rule}Meaning`)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section className="offline" aria-labelledby="offline-title">
          <div className="container">
            <h2 id="offline-title" className="visually-hidden">
              {t("home.offline.title")}
            </h2>
            <p className="statement">{t("home.offline.text")}</p>
            <p className="statement-note">{t("home.offline.note")}</p>
          </div>
        </section>

        <section className="privacy board" aria-labelledby="privacy-title">
          <div className="container privacy-grid">
            <div>
              <h2 id="privacy-title">{t("home.privacy.title")}</h2>
              <p className="lead">{t("home.privacy.lead")}</p>
            </div>
            <dl className="facts">
              <div>
                <dt>{t("home.privacy.sentTitle")}</dt>
                <dd>{t("home.privacy.sentText")}</dd>
              </div>
              <div>
                <dt>{t("home.privacy.ownTitle")}</dt>
                <dd>{t("home.privacy.ownText")}</dd>
              </div>
              <div>
                <dt>{t("home.privacy.codeTitle")}</dt>
                <dd>
                  <a href={sourceUrl}>{t("home.privacy.codeText")}</a>
                </dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="platforms" aria-labelledby="platforms-title">
          <div className="container platforms-grid">
            <div>
              <h2 id="platforms-title">{t("home.platforms.title")}</h2>
              <p className="lead">{t("home.platforms.lead")}</p>
            </div>
            <dl className="platform-rows">
              {platforms.map(([name, status]) => (
                <div key={name}>
                  <dt>{t(name)}</dt>
                  <dd>{t(status)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          <p className="footer-title">{t("home.footer.title")}</p>
          <div className="actions">
            <a href={sourceUrl} className="btn btn-card">
              {t("home.hostOwn")}
            </a>
            <Link to="/dashboard" className="btn btn-card">
              {signIn}
            </Link>
          </div>
          <div className="footer-base">
            <p className="wordmark">{t("app.name")}</p>
            <ul className="footer-links">
              <li>
                <a href={setupGuideUrl}>{t("home.footer.guide")}</a>
              </li>
              <li>
                <a href={sourceUrl}>{t("home.footer.source")}</a>
              </li>
            </ul>
            <p className="footer-note">{t("home.footer.name")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
