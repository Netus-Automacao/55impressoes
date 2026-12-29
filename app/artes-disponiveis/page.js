import Foto from "@/components/Foto";
import Link from "next/link";
import { getSettings, getArtGalleries } from "@/lib/server";
import { cssVars } from "@/lib/data";
export const dynamic = "force-dynamic";
export const metadata = { title: "Artes disponíveis" };

// uma capa de cada galeria (até 4), para o cartão mostrar variedade
const galCovers = (gals) => gals.map((g) => g.covers?.[0]).filter(Boolean).slice(0, 4);
export default async function Page() {
  const s = await getSettings();
  // 55 Personalizados: artes (canecas e outras) e etiquetas escolares; sem a parte de encadernação
  const on = { capas: !!s.arts?.enabled, etq: !!s.etiquetas?.enabled };
  const [capas, etq] = await Promise.all([
    on.capas ? getArtGalleries() : [],
    on.etq ? getArtGalleries("etiquetas") : [],
  ]);
  const cards = [
    on.capas && { href: "/artes", title: s.arts?.title && s.arts.title !== "Artes disponíveis" ? s.arts.title : "Artes", covers: galCovers(capas), sub: `${capas.length} ${capas.length === 1 ? "galeria" : "galerias"}` },
    on.etq && { href: "/etiquetas", title: "Etiquetas escolares", covers: galCovers(etq), sub: `${etq.length} ${etq.length === 1 ? "categoria" : "categorias"}` },
  ].filter(Boolean);
  return (
    <main className="cat" style={cssVars(s.colors, s.fonts, s.shadow)}>
      <nav className="pbar"><Link href="/" className="nav-btn">Voltar</Link></nav>
      <section className="block arts">
        <h1 className="sec-title">Artes disponíveis</h1>
        <p className="arts-lead">Escolha o que você quer ver.</p>
        {cards.length === 0 ? <p className="empty">Em breve, novas artes por aqui.</p> : (
          <div className="art-gals hub-gals">
            {cards.map((c) => (
              <Link key={c.href} href={c.href} className="art-gal hub-gal">
                <div className={`art-gal-covers n${Math.min(c.covers.length, 4)}`}>
                  {c.covers.length ? c.covers.map((u, i) => <Foto key={i} src={u} alt="" loading="lazy" draggable={false} />) : <span className="ph">{c.title.charAt(0)}</span>}
                </div>
                <strong>{c.title}</strong>
                <span>{c.sub}</span>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
