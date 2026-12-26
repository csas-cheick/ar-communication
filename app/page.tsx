import Image from "next/image";
import {
  articles,
  gallery,
  navigation,
  news,
  phone,
  photos,
  whatsapp,
  type Article,
} from "./_components/content";
import { Gallery } from "./_components/gallery";
import { LiveSection } from "./_components/live-section";
import { Logo } from "./_components/logo";
import { SiteHeader } from "./_components/site-header";

function ArticleCard({ article, lead }: { article: Article; lead?: boolean }) {
  return (
    <article className={lead ? "story story--lead" : "story"}>
      <div className="story-image">
        <Image
          src={article.photo.image}
          alt={article.photo.alt}
          fill
          placeholder="blur"
          sizes={lead ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 35vw"}
        />
      </div>
      <p className="topic">{article.topic}</p>
      <h3>{article.title}</h3>
      <p>{article.description}</p>
      {article.href ? (
        <a className="link" href={article.href}>
          Lire l’article
        </a>
      ) : (
        <p className="status">En préparation</p>
      )}
    </article>
  );
}

export default function Home() {
  const [lead, ...others] = articles;

  return (
    <>
      <a className="skip" href="#contenu">
        Aller au contenu
      </a>
      <SiteHeader />

      <main id="contenu">
        <section className="hero" id="accueil">
          <Image
            src={photos.agadezMosquee.image}
            alt={photos.agadezMosquee.alt}
            fill
            preload
            placeholder="blur"
            sizes="100vw"
          />
          <div className="wrap hero-title">
            <h1>
              Le Niger, <span>au cœur de nos récits</span>
            </h1>
          </div>
          <p className="hero-caption">Grande Mosquée d’Agadez</p>
        </section>

        <div className="wrap lede">
          <p>
            Des histoires, des images et des idées pour raconter le Niger avec
            justesse, fierté et humanité.
          </p>
          <a className="button button--orange" href="#articles">
            Découvrir nos sujets
          </a>
        </div>

        <LiveSection />

        <section className="wrap section" id="photos">
          <div className="section-head">
            <h2>Le Niger en images</h2>
            <p>
              Des lieux, des visages et des gestes, pour garder une trace et
              transmettre une mémoire.
            </p>
          </div>
          <Gallery photos={gallery} />
          <p className="invite">
            Vous photographiez le Niger&nbsp;?{" "}
            <a
              className="link"
              href={whatsapp("Bonjour, je souhaite vous proposer une photo.")}
              target="_blank"
              rel="noreferrer"
            >
              Proposer une photo
            </a>
          </p>
        </section>

        <section className="wrap section section--ruled" id="articles">
          <div className="section-head">
            <h2>Prendre le temps de comprendre</h2>
            <p>
              Les premiers dossiers de la rédaction, sur le patrimoine, la
              culture et la société.
            </p>
          </div>
          <div className="stories">
            <ArticleCard article={lead} lead />
            <div className="stories-side">
              {others.map((article) => (
                <ArticleCard key={article.title} article={article} />
              ))}
            </div>
          </div>
        </section>

        <section className="news" id="actualites">
          <div className="wrap section news-grid">
            <div className="section-head">
              <h2>Les sujets que nous suivons</h2>
              <p>
                Des pistes éditoriales, pas un fil en temps réel. Un témoignage
                peut les faire avancer.
              </p>
              <a
                className="link"
                href={whatsapp("Bonjour, j’ai un témoignage à partager.")}
                target="_blank"
                rel="noreferrer"
              >
                Partager un témoignage
              </a>
            </div>
            <ul className="news-list">
              {news.map((item) => (
                <li key={item.title}>
                  <p className="topic">{item.topic}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about" id="a-propos">
          <div className="wrap about-grid">
            <h2>Notre pays a mille histoires. Nous leur donnons une voix.</h2>
            <div className="about-copy">
              <p>
                AR Communication est un média dédié à l’information, à la
                culture et à la valorisation du Niger. Nous racontons les
                réalités d’ici avec curiosité, rigueur et respect.
              </p>
              <p>
                Notre ambition&nbsp;: créer un espace où les mémoires se partagent,
                où les idées circulent et où les initiatives trouvent un écho.
              </p>
            </div>
            <dl className="mission">
              <div>
                <dt>Informer</dt>
                <dd>Des contenus clairs, utiles et vérifiés.</dd>
              </div>
              <div>
                <dt>Partager</dt>
                <dd>Des récits et des regards qui se rencontrent.</dd>
              </div>
              <div>
                <dt>Inspirer</dt>
                <dd>Mettre en lumière celles et ceux qui agissent.</dd>
              </div>
            </dl>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <h2>Une histoire à raconter&nbsp;? Appelez la rédaction.</h2>
            <a className="contact-phone" href={phone.href}>
              {phone.label}
            </a>
            <div className="contact-more">
              <p>
                Une question, une idée d’article, une photo à partager ou une
                envie de collaborer&nbsp;: écrivez-nous aussi sur WhatsApp, au même
                numéro.
              </p>
              <a
                className="button button--ink"
                href={whatsapp()}
                target="_blank"
                rel="noreferrer"
              >
                Écrire sur WhatsApp
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="wrap site-footer">
        <div className="footer-row">
          <a href="#accueil" aria-label="AR Communication, retour en haut">
            <Logo />
          </a>
          <nav aria-label="Navigation de pied de page">
            {navigation.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
        <details className="credits">
          <summary>Crédits photos</summary>
          <p>
            Photos issues de Wikimedia Commons, redimensionnées et recadrées
            pour ce site.
          </p>
          <ul>
            {Object.values(photos).map((photo) => (
              <li key={photo.id}>
                <a href={photo.source}>
                  {photo.title}, {photo.place}
                </a>{" "}
                par {photo.author}, <a href={photo.licenseUrl}>{photo.license}</a>
              </li>
            ))}
          </ul>
        </details>
        <p className="copyright">© AR Communication, Niger</p>
      </footer>
    </>
  );
}
