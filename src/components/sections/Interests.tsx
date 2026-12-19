import { BookOpen, Cpu, Gamepad2, Globe, Music, Sparkles } from "lucide-react";
import { interests } from "@/data/interests";

const icons = { "book-open": BookOpen, cpu: Cpu, gamepad: Gamepad2, globe: Globe, music: Music, sparkles: Sparkles };

export function Interests() {
  return (
    <div id="interests" className="tags">
      {interests.map(({label, icon}) => {
        const Icon = icons[icon];
        return <span key={label}><Icon size={15} />{label}</span>;
      })}
    </div>
  );
}
