import { Fragment } from "react";
import OrderProvider from "@/components/OrderProvider";
import OrderButton from "@/components/OrderButton";
import Gallery from "@/components/Gallery";
import FinishSelector from "@/components/FinishSelector";
import ProductImage from "@/components/ProductImage";
import VideoSlot from "@/components/VideoSlot";
import Icon from "@/components/Icon";
import Reveal from "@/components/Reveal";
import { UNIT_PRICE, OLD_PRICE, formatPrice } from "@/lib/config";

/* Données des sections (faciles à éditer) */

const HERO_BENEFITS = [
  "3 bracelets coordonnés : un jonc large, une maille gourmette et une chaîne fine",
  "Acier inoxydable 316L plaqué PVD — ne ternit pas, ne verdit pas la peau",
  "Waterproof : douche, mer et piscine sans souci",
  "Hypoallergénique, sans nickel — pensé pour les peaux sensibles",
];

const SPEC_ITEMS = [
  "Acier inoxydable 316L",
  "Placage PVD",
  "Sans nickel",
  "Waterproof",
  "Garantie 30 jours",
  "Paiement à la livraison",
];

const DETAIL_BENEFITS = [
  {
    tag: "Le trio",
    title: "Trois pièces pensées pour se superposer",
    text: "Un jonc large poli, une maille gourmette et une chaîne fine. Portez les trois ensemble pour un effet stack affirmé, ou séparément selon l'occasion — trois bijoux en un seul ensemble.",
    img: "/images/atout-1.jpg",
  },
  {
    tag: "Anti-ternissement",
    title: "L'éclat du premier jour, saison après saison",
    text: "Le placage PVD garde sa couleur sans noircir ni s'écailler. Pas de reflet vert sur la peau, pas de polissage régulier à prévoir : l'acier fait le travail tout seul.",
    img: "/images/atout-2.jpg",
  },
  {
    tag: "Waterproof",
    title: "Vivez avec, sans jamais les enlever",
    text: "Résistants à l'eau et à la transpiration : gardez-les sous la douche, à la salle de sport ou à la plage. Ils suivent votre quotidien sans qu'on y pense.",
    img: "/images/atout-3.jpg",
  },
  {
    tag: "Peau sensible",
    title: "Hypoallergénique, sans nickel",
    text: "Pensé pour les peaux réactives : aucune rougeur, aucune démangeaison, même porté en continu. La solidité de l'acier chirurgical, la finition d'un bijou soigné.",
    img: "/images/atout-4.jpg",
  },
];

const STYLING = [
  { icon: "layers", title: "Effet superposé", text: "Les 3 pièces ensemble pour un poignet affirmé et tendance." },
  { icon: "sparkle", title: "Look minimaliste", text: "La chaîne fine seule, discrète et élégante au quotidien." },
  { icon: "gift", title: "Cadeau tout prêt", text: "Un ensemble complet en écrin, prêt à offrir." },
  { icon: "clasp", title: "Fermoir réglable", text: "S'ajuste à la plupart des poignets, en un geste." },
];

const MATERIAL_FEATS = [
  { icon: "medal", title: "Acier inoxydable 316L", text: "L'acier chirurgical, robuste et inaltérable dans le temps." },
  { icon: "sparkle", title: "Placage PVD", text: "Un dépôt dense qui ne s'écaille pas, quelle que soit l'usure." },
];

const PAINS: [string, string?, string?][] = [
  ["Vos bijoux fantaisie ", "ternissent", " en quelques semaines ? On connaît."],
  ["La peau qui ", "verdit", " sous un bracelet bon marché ? Plus jamais."],
  ["Vous retirez tout avant la ", "douche ou le sport", " ? Ici, inutile."],
  ["Un fermoir qui casse au bout d'un mois ? Le nôtre est conçu pour durer."],
];

const VS_ROWS = [
  "Ne ternit pas / ne verdit pas la peau",
  "Résistant à l'eau (douche, mer, sport)",
  "Hypoallergénique, sans nickel",
  "Acier inoxydable 316L véritable",
  "Fermoir réglable et solide",
  "Ensemble de 3 bracelets coordonnés",
  "Disponible en or et en argent",
  "Livraison gratuite & paiement à la livraison",
];

const REVIEWS = [
  { title: "Ils ne ternissent vraiment pas", text: "Ça fait 4 mois que je les porte tous les jours, même sous la douche, et ils brillent comme au premier jour. Aucune trace verte sur le poignet. Je suis conquise.", name: "Grâce A.", city: "Cotonou", featured: true },
  { title: "L'effet superposé est magnifique", text: "Le trio se marie parfaitement, on dirait des bijoux de marque à trois fois le prix. Je les porte ensemble en journée et la chaîne fine seule le soir.", name: "Ines K.", city: "Abidjan" },
  { title: "Parfait pour ma peau sensible", text: "D'habitude tout me donne des rougeurs. Là, rien du tout, même après des semaines. La finition est superbe et le fermoir tient bien. J'en ai repris un argent.", name: "Laura M.", city: "Dakar" },
];

const FAQ = [
  ["Les bracelets ternissent-ils avec le temps ?", "Non. Grâce au placage PVD sur acier inoxydable 316L, la couleur reste intacte. Ils ne noircissent pas et ne laissent pas de marque verte sur la peau, même portés tous les jours."],
  ["Puis-je les garder sous la douche ou à la mer ?", "Oui ! Ils sont résistants à l'eau et à la transpiration. Douche, piscine, sport ou plage : vous pouvez les garder en permanence sans les abîmer."],
  ["Conviennent-ils aux peaux sensibles ?", "Absolument. L'acier inoxydable 316L est hypoallergénique et sans nickel : aucun risque de rougeur ou de démangeaison, même pour les peaux les plus réactives."],
  ["L'ensemble s'adapte-t-il à tous les poignets ?", "Oui. Le jonc est ajustable et les chaînes disposent d'une rallonge avec fermoir réglable, pour un maintien parfait sur la plupart des poignets."],
  ["Je reçois bien les 3 bracelets ?", "Oui, l'ensemble comprend les 3 pièces : le jonc large, la maille gourmette et la chaîne fine — dans la finition choisie (or ou argent)."],
  ["Comment se passe la livraison et le paiement ?", "La livraison est gratuite. Vous payez à la réception, après avoir vu votre commande : aucun paiement en ligne nécessaire."],
];

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="eyebrow">
      <span className="seal-mini" aria-hidden="true" />
      {children}
    </p>
  );
}

export default function Home() {
  return (
    <OrderProvider>
      {/* BARRE ANNONCE */}
      <div className="announcebar">
        <div className="announce-track">
          {Array.from({ length: 2 }).map((_, i) => (
            <span key={i} style={{ display: "contents" }}>
              <span>Acier 316L — ne ternit pas</span>
              <span>Waterproof · hypoallergénique</span>
              <span>Livraison gratuite · paiement à la livraison</span>
              <span>−41% aujourd&apos;hui</span>
            </span>
          ))}
        </div>
      </div>

      {/* EN-TÊTE */}
      <header className="site-header">
        <div className="container header-inner">
          <a href="#top" className="brand">
            <span className="seal on-dark" style={{ "--sz": "30px" } as React.CSSProperties} aria-hidden="true">
              <span className="l1" style={{ fontSize: ".62em" }}>AU</span>
            </span>
            AUR<span className="acc">É</span>A
          </a>
          <nav className="main-nav">
            <a href="#atouts">L&apos;ensemble</a>
            <a href="#avis">Avis</a>
            <a href="#garantie">Garantie</a>
            <a href="#faq">FAQ</a>
          </nav>
          <OrderButton className="btn btn-solid btn-sm">Commander</OrderButton>
        </div>
      </header>

      <main id="top">
        {/* PRODUIT — HERO / FICHE PRODUIT */}
        <section id="produit" className="hero">
          <Reveal className="container hero-grid">
            <Gallery />
            <div className="product-info">
              <div className="pill-row">
                <span className="pill dark">Acier 316L</span>
                <span className="pill">Or &amp; Argent</span>
                <span className="pill">Waterproof</span>
              </div>
              <h1>L&apos;Ensemble Trio de Bracelets AURÉA</h1>
              <div className="rating">
                <span className="stars" aria-label="Noté 4,9 sur 5">★★★★★</span>
                <span className="rating-text">4,9/5 · plus de 2 130 avis</span>
              </div>
              <p className="lede">
                Trois bracelets à superposer — un jonc poli, une maille gourmette et une chaîne
                fine — en acier inoxydable 316L plaqué PVD. Le poinçon d&apos;un acier qui ne
                ternit jamais.
              </p>
              <div className="price-row">
                <span className="price-now">{formatPrice(UNIT_PRICE)}</span>
                <span className="price-old">{formatPrice(OLD_PRICE)}</span>
                <span className="price-tag">−41%</span>
              </div>

              <FinishSelector />

              <p className="eyebrow" style={{ marginBottom: "var(--space-2)" }}>Pourquoi on l&apos;adore</p>
              <ul className="quick-benefits">
                {HERO_BENEFITS.map((b) => <li key={b}>{b}</li>)}
              </ul>

              <OrderButton className="btn btn-solid btn-block btn-lg">Commander maintenant</OrderButton>

              <div className="badges-row">
                <div className="badge-item"><Icon name="notarnish" /><span><strong>Ne ternit pas</strong> Éclat garanti dans le temps</span></div>
                <div className="badge-item"><Icon name="shield" /><span><strong>Garantie 30 jours</strong> Satisfait ou remboursé</span></div>
                <div className="badge-item"><Icon name="truck" /><span><strong>Livraison gratuite</strong> Paiement à la livraison</span></div>
              </div>
            </div>
          </Reveal>
        </section>

        {/* BANDEAU MATIÈRE (faits vérifiables, pas de fausse presse) */}
        <div className="specbar">
          <div className="container specbar-inner">
            {SPEC_ITEMS.map((s) => <span key={s}>{s}</span>)}
          </div>
        </div>

        {/* BÉNÉFICES DÉTAILLÉS — éditorial, rangées alternées */}
        <section id="atouts" className="detail-benefits">
          <div className="container">
            <Eyebrow>Le détail qui compte</Eyebrow>
            <h2>Un ensemble pensé dans le moindre détail</h2>
            <div className="rule3"><span></span><span></span><span></span></div>

            {DETAIL_BENEFITS.map((f, i) => (
              <Reveal key={f.title} className={`db-row${i % 2 === 1 ? " rev" : ""}`}>
                <div className="db-media">
                  <span className="seal" aria-hidden="true"><span className="l1">AU</span><span className="l2">316L</span></span>
                  <ProductImage src={f.img} alt={f.title} tone={i % 2 === 0 ? "gold" : "silver"} caption={f.tag} />
                </div>
                <div className="db-text">
                  <span className="db-tag">{f.tag}</span>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </Reveal>
            ))}

            <div className="center" style={{ marginTop: "var(--space-8)" }}>
              <OrderButton className="btn btn-solid">Je commande mon ensemble</OrderButton>
            </div>
          </div>
        </section>

        {/* MATIÈRE & FABRICATION */}
        <section className="wheels-hero">
          <Reveal className="container wh-grid">
            <div className="wh-text">
              <Eyebrow>Matière &amp; fabrication</Eyebrow>
              <h2><span className="wh-hl">De l&apos;acier inoxydable 316L, plaqué PVD — l&apos;éclat du luxe, sans l&apos;entretien.</span></h2>
              <p>
                Chaque bracelet est façonné en acier chirurgical 316L, puis plaqué par procédé
                PVD (dépôt physique en phase vapeur) : un revêtement dense et durable qui ne
                s&apos;écaille pas, ne noircit pas et ne verdit pas la peau. Un bijou pensé pour
                vous suivre partout, tous les jours, sans entretien particulier.
              </p>
              <OrderButton className="btn btn-solid btn-lg">Commander mon ensemble</OrderButton>
              <ul className="wh-trust">
                <li><Icon name="truck" className="svg-ic" /> Livraison rapide</li>
                <li><span className="sep" /></li>
                <li><Icon name="shield" className="svg-ic" /> Garantie 30 jours satisfait ou remboursé</li>
              </ul>
            </div>
            <div className="wheel-panel">
              <div className="wheel-feats">
                {MATERIAL_FEATS.map((f) => (
                  <div key={f.title} className="wheel-feat">
                    <Icon name={f.icon} className="svg-ic" />
                    <h4>{f.title}</h4>
                    <p>{f.text}</p>
                  </div>
                ))}
              </div>
              <div className="wheel-img">
                <span className="seal" aria-hidden="true"><span className="l1">AU</span><span className="l2">316L</span></span>
                <ProductImage src="/images/materiau.jpg" alt="Détail de la finition polie" tone="gold" caption="Finition polie" />
              </div>
            </div>
          </Reveal>
        </section>

        {/* FAÇONS DE PORTER */}
        <section className="smart-pack">
          <Reveal className="container sp-grid-wrap">
            <div className="sp-video">
              <VideoSlot src="/videos/bracelets.mp4" poster="/images/video-poster.jpg" />
            </div>
            <div className="sp-content">
              <Eyebrow>Façons de porter</Eyebrow>
              <h2>Un ensemble, plusieurs façons de le porter</h2>
              <p>
                Superposez les trois pièces pour un poignet affirmé, ou portez-les séparément
                pour un style plus discret. AURÉA s&apos;adapte à toutes vos tenues, du quotidien
                aux grandes occasions.
              </p>
              <div className="sp-items">
                {STYLING.map((c) => (
                  <div key={c.title} className="sp-item">
                    <Icon name={c.icon} className="svg-ic" />
                    <div>
                      <h4>{c.title}</h4>
                      <p>{c.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              <OrderButton className="btn btn-solid">Choisir ma finition</OrderButton>
              <ul className="sp-trust">
                <li><Icon name="truck" className="svg-ic" /> Livraison gratuite</li>
                <li><Icon name="shield" className="svg-ic" /> Garantie 30 jours</li>
              </ul>
            </div>
          </Reveal>
        </section>

        {/* PROBLÈME (agitation, avant comparatif) */}
        <section className="problem">
          <Reveal className="container">
            <Eyebrow>Marre du bijou fantaisie ?</Eyebrow>
            <h2>Ternit, irrite ou casse — ce ne sera pas cet ensemble.</h2>
            <div className="pain-grid">
              {PAINS.map((p, i) => (
                <div key={i} className="pain-item">
                  <span className="pain-badge"><Icon name="cross" className="svg-ic" /></span>
                  <p>{p[0]}{p[1] && <b>{p[1]}</b>}{p[2]}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </section>

        {/* COMPARATIF NOUS CONTRE EUX */}
        <section id="comparatif" className="vs-comp">
          <div className="container">
            <Eyebrow>Pas un simple bijou fantaisie</Eyebrow>
            <h2>Un cran au-dessus, point par point</h2>
            <Reveal className="vs-card">
              <p className="vsc-title">Nous contre eux</p>
              <div className="vsc-grid">
                <div className="vsc-h feat"></div>
                <div className="vsc-h luxe">AURÉA</div>
                <div className="vsc-h other">Bijoux fantaisie</div>
                {VS_ROWS.map((feat, i) => (
                  <Fragment key={feat}>
                    <div className="vsc-feat">{feat}</div>
                    <div className={`vsc-c luxe${i === VS_ROWS.length - 1 ? " last" : ""}`}>
                      <span className="vsc-badge"><Icon name="check" className="svg-ic" /></span>
                    </div>
                    <div className="vsc-c other">
                      <span className="vsc-badge"><Icon name="cross" className="svg-ic" /></span>
                    </div>
                  </Fragment>
                ))}
              </div>
            </Reveal>
            <div className="vsc-foot">
              <OrderButton className="btn btn-solid">Choisir ma finition</OrderButton>
              <ul className="vsc-trust">
                <li><Icon name="users" className="svg-ic" /> Plus de 2 130 clientes ravies</li>
                <li><Icon name="shield" className="svg-ic" /> Garantie 30 jours satisfait ou remboursé</li>
              </ul>
            </div>
          </div>
        </section>

        {/* TÉMOIGNAGES */}
        <section id="avis" className="reviews2">
          <div className="container">
            <Eyebrow>Avis clientes</Eyebrow>
            <h2 className="section-title">Elles ne quittent plus leur ensemble AURÉA</h2>
            <p className="section-sub">Noté 4,9/5 sur plus de 2 130 avis</p>
            <Reveal className="review2-grid">
              {REVIEWS.filter((r) => r.featured).map((r) => (
                <div key={r.name} className="review2-card featured">
                  <span className="stars">★★★★★</span>
                  <h4>{r.title}</h4>
                  <p>{r.text}</p>
                  <div className="review2-meta">
                    <span className="name">{r.name}</span> · <span className="city">{r.city}</span>
                    <br /><span className="verified">Achat vérifié</span>
                  </div>
                </div>
              ))}
              <div className="review2-side">
                {REVIEWS.filter((r) => !r.featured).map((r) => (
                  <div key={r.name} className="review2-card">
                    <span className="stars">★★★★★</span>
                    <h4>{r.title}</h4>
                    <p>{r.text}</p>
                    <div className="review2-meta">
                      <span className="name">{r.name}</span> · <span className="city">{r.city}</span>
                      <br /><span className="verified">Achat vérifié</span>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        {/* GARANTIE */}
        <section id="garantie" className="guarantee">
          <Reveal className="container guarantee-inner">
            <span className="seal" aria-hidden="true"><span className="l1">30 J</span><span className="l2">GARANTIE</span></span>
            <div>
              <h2>Satisfait ou remboursé pendant 30 jours</h2>
              <p>
                Essayez votre ensemble AURÉA sans risque. S&apos;il ne vous convient pas,
                on vous rembourse — simplement. Et vous ne payez qu&apos;à la livraison :
                vous voyez vos bracelets avant de régler.
              </p>
              <OrderButton className="btn btn-solid">Commander sans risque</OrderButton>
            </div>
          </Reveal>
        </section>

        {/* FAQ */}
        <section id="faq" className="faq">
          <div className="container">
            <Eyebrow>Questions fréquentes</Eyebrow>
            <h2 className="section-title">Vos questions, nos réponses</h2>
            <Reveal className="faq-list">
              {FAQ.map(([q, a]) => (
                <details key={q}>
                  <summary>{q}</summary>
                  <p>{a}</p>
                </details>
              ))}
            </Reveal>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="final-cta">
          <div className="container">
            <h2>Offrez à votre poignet l&apos;éclat qui ne bouge pas.</h2>
            <p>Rejoignez plus de 2 130 clientes qui ne portent plus que leur ensemble AURÉA.</p>
            <OrderButton className="btn btn-solid btn-lg">Commander mon ensemble</OrderButton>
            <p className="cta-note">Livraison gratuite · Paiement à la livraison · Garantie 30 jours</p>
          </div>
        </section>
      </main>

      {/* PIED DE PAGE */}
      <footer className="site-footer">
        <span className="seal ghost" aria-hidden="true"><span className="l1">AU</span><span className="l2">316L</span></span>
        <div className="container footer-inner">
          <div className="footer-brand">
            <span className="brand">AUR<span className="acc">É</span>A</span>
            <p>Des bijoux en acier inoxydable 316L, poinçonnés pour durer et briller chaque jour.</p>
          </div>
          <div className="footer-links">
            <a href="#atouts">L&apos;ensemble</a>
            <a href="#avis">Avis</a>
            <a href="#garantie">Garantie</a>
            <a href="#faq">FAQ</a>
          </div>
        </div>
        <p className="footer-copy">© 2026 AURÉA. Tous droits réservés.</p>
      </footer>
    </OrderProvider>
  );
}
