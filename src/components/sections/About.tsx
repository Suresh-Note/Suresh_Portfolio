import { profile } from "@/data/profile";
import { Interests } from "./Interests";
import { Education } from "./Education";

export function About() {
  return (
    <section id="about" className="wrap block-section split">
      <div>
        <h2>About me<span>.</span></h2>
        <p className="lead">{profile.about}</p>
        <Interests />
      </div>
      <Education />
    </section>
  );
}
