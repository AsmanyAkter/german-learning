import { useEffect, useState } from "react";
import Reading from "./reading/Reading.jsx";
import Grammar from "./grammar/Grammar.jsx";
import Vocab from "./vocab/Vocab.jsx";

// Add a new section here and it appears in the navbar and on the home page.
const sections = {
  reading: { title: "Reading", about: "Short texts with word meanings.", page: Reading },
  grammar: { title: "Grammar", about: "Your notes and rules.", page: Grammar },
  vocab: { title: "Vocab", about: "Words you want to remember.", page: Vocab },
};

export default function App() {
  const [hash, setHash] = useState(location.hash);

  useEffect(() => {
    const update = () => setHash(location.hash);
    addEventListener("hashchange", update);
    return () => removeEventListener("hashchange", update);
  }, []);

  const current = hash.slice(1);
  const Page = sections[current]?.page;

  return (
    <>
      <nav>
        <a className="brand" href="#">Deutsch lernen</a>
        {Object.entries(sections).map(([id, s]) => (
          <a key={id} href={`#${id}`} aria-current={current === id ? "page" : undefined}>
            {s.title}
          </a>
        ))}
      </nav>
      <main>
        {Page ? (
          <Page />
        ) : (
          <>
            <h1>Was lernst du heute?</h1>
            <ul className="choices">
              {Object.entries(sections).map(([id, s]) => (
                <li key={id}>
                  <a href={`#${id}`}>
                    <strong>{s.title}</strong>
                    <span>{s.about}</span>
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </main>
    </>
  );
}
