import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Team",
  description:
    "Oasis Investment Sales is a nationwide self-storage brokerage founded by Jon Fawley. Meet the team.",
};

const team = [
  {
    name: "Jon Fawley",
    title: "Founder and President",
    photo: "/team/jon-fawley.jpg",
    email: "jfawley@oasis-cre.com",
    bio: [
      "Jon is a seasoned commercial real estate professional and founder of Oasis Investment Sales.",
      "A graduate of The Ohio State University, Jon began his career at J.P. Morgan before moving into investment sales. At a large national brokerage firm, he closed hundreds of millions of dollars in self-storage transactions and earned company-wide sales awards.",
      "He launched Oasis to offer clients institutional-grade service with a more personal, relationship-focused approach. Under his leadership, the firm advises self-storage owners and investors.",
    ],
  },
  {
    name: "Storm Smitherman",
    title: "Senior Self-Storage Advisor",
    photo: "/team/storm-smitherman.jpg",
    email: "storm@oasis-cre.com",
    bio: [
      "Storm is a real estate professional with a foundation in financial analysis and investment strategy. He graduated from Miami University with a double major in Finance and Real Estate.",
      "At Strive Asset Management, Storm worked in market research and financial modeling. His interest in real estate began with an internship at Brownie Points, Inc.",
      "At Oasis, Storm helps clients work through self-storage acquisitions, dispositions, and advisory assignments.",
    ],
  },
  {
    name: "Keegan Kelly",
    title: "Self-Storage Advisor",
    photo: "/team/keegan-kelly.jpg",
    email: "keegan@oasis-cre.com",
    bio: [
      "Keegan brings a background in corporate finance and FP&A, including work in aftermarket automotive electronics and beverage alcohol distribution.",
      "At Oasis, Keegan advises self-storage owners and investors throughout the Midwest. He helps clients understand market conditions, evaluate opportunities, and prepare for a sale or acquisition.",
      "He is committed to clear communication and practical guidance for owners making investment decisions.",
    ],
  },
];

export default function TeamPage() {
  return (
    <>
      <section className="page-hero">
        <div className="wrap">
          <p className="eyebrow">Team</p>
          <h1>A nationwide self-storage brokerage, built to stay close to the client.</h1>
          <p className="lede">
            Oasis Investment Sales is a nationwide commercial real estate brokerage specializing in self-storage.
            The firm is lean, technology-first, and fully remote, with seller representation and buyer coverage across the country.
          </p>
        </div>
      </section>
      <section className="section-tight">
        <div className="wrap">
          <h2>How Oasis works</h2>
          <p>
            Whether you are buying, selling, or seeking advisory services, Oasis combines market knowledge
            with a process tailored to the property and the client. The team focuses on lasting relationships
            and careful execution for self-storage owners and investors.
          </p>
          <p>
            Fawley Enterprises LLC does business as Oasis Investment Sales. Florida brokerage license CQ1073960.
          </p>
        </div>
      </section>
      <section className="section section-alt">
        <div className="wrap">
          <div className="section-head">
            <p className="eyebrow">Team</p>
            <h2>The people on the assignment.</h2>
          </div>
          <div className="team-grid">
            {team.map((person) => (
              <article className="team-card" key={person.name}>
                <Image src={person.photo} alt={person.name} width={900} height={600} />
                <div className="listing-body">
                  <h3>{person.name}</h3>
                  <div className="meta">{person.title}</div>
                  {person.bio.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                  {person.email ? <a href={`mailto:${person.email}`}>{person.email}</a> : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
