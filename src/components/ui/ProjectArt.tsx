import {
  CalendarCheck, Camera, ChartColumn, ChartNoAxesCombined, Database, Droplets,
  FileCheck2, FileText, ImageDown, Images, Languages, Pill, Sheet,
  ShieldCheck, ShoppingBag, ShoppingCart, Smartphone,
} from "lucide-react";
import type { Project } from "@/data/projects";

const illustrations = {
  spreadsheet: [Sheet, Database, ChartColumn],
  instagram: [ShoppingBag, Camera, CalendarCheck],
  translation: [Images, Languages, ImageDown],
  "shield-check": [FileText, ShieldCheck, FileCheck2],
  pill: [Pill, ChartNoAxesCombined, Database],
  store: [Droplets, ShoppingCart, Smartphone],
};

export function ProjectArt({ icon }: { icon: Project["icon"] }) {
  const [Left, Center, Right] = illustrations[icon];
  return (
    <div className="illustration" aria-hidden>
      <svg viewBox="0 0 540 205" fill="none" stroke="currentColor">
        {Array.from({length: 8}, (_,i) => (
          <ellipse key={i} cx="270" cy="133" rx={70+i*27} ry={22+i*10} opacity={0.4-i*0.044}/>
        ))}
        <path className="signal" d="M105 84 H196 L231 115 M435 84 H344 L309 115" strokeWidth="2"/>
        {[0,1,2].map(i =>
          <g key={i} transform={`translate(270 ${143 - i*15}) scale(1 .44) rotate(45)`}>
            <rect x="-55" y="-55" width="110" height="110" rx="12" fill="var(--surface)" strokeWidth="2"/>
            <rect x="-55" y="-55" width="110" height="110" rx="12" fill="currentColor" opacity={0.1+i*.12}/>
          </g>
        )}
        <g className="satellite"><rect x="76" y="55" width="58" height="58" rx="15" fill="var(--surface)"/><Left x="90" y="69" width="30" height="30" strokeWidth="1.5"/></g>
        <g className="satellite"><rect x="406" y="55" width="58" height="58" rx="15" fill="var(--surface)"/><Right x="420" y="69" width="30" height="30" strokeWidth="1.5"/></g>
        <Center className="floating-symbol" x="236" y="33" width="68" height="68" strokeWidth="1.4" fill="var(--surface)" />
      </svg>
    </div>
  );
}
