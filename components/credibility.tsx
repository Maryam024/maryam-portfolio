import Link from "next/link";

const items = [
  ["Experience", "ML Engineer Intern, Medcare MSO. Previously ML Researcher, NCAI.", "/experience"],
  ["Melanoma segmentation", "GAN-based SSL with 15 labels: 0.869 Dice vs. 0.870 supervised.", "/research"],
  ["MedInsight preprint", "Closed-question accuracy 43.0% to 47.8%; not statistically significant.", "/research"],
  ["Current project", "SafeSight: privacy-preserving elderly care monitoring prototype.", "/projects/safesight"],
];

export function Credibility() {
  return (
    <section className="shell my-8 grid gap-10 border-y border-line py-14 sm:grid-cols-2 lg:grid-cols-4">
      {items.map(([title, text, href]) => (
        <Link key={title} href={href} className="group">
          <h2 className="font-semibold text-ink group-hover:text-signal-soft">{title}</h2>
          <p className="mt-2 text-sm text-ink-dim">{text}</p>
        </Link>
      ))}
    </section>
  );
}
