import { ArrowUpRight, FileText } from "lucide-react";
import { publications } from "@/data/publications";

export function Publications() {
  return (
    <section id="publications" className="wrap block-section">
      <h2>Research<span>.</span></h2>
      {publications.map(p => (
        <article key={p.title} className="paper panel">
          <div>
            <div className="mono">IEEE / IIPEM {p.year}</div>
            <h3>{p.title}</h3>
            <p>{p.abstract}</p>
            <p className="small">{p.authors.join(", ")}</p>
            <p className="small">{p.venue}</p>
            <div className="row">
              {p.links.map(link => <a className="btn" key={link.label} href={link.url} target="_blank" rel="noreferrer">
                {link.label === "PDF" ? <><FileText size={17} /> Read PDF</> : <>View on IEEE <ArrowUpRight size={17}/></>}
              </a>)}
            </div>
          </div>
          <div className="orbit" aria-hidden><i/><i/><i/><i/></div>
        </article>
      ))}
    </section>
  );
}
