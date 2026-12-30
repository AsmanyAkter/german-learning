import { useEffect, useState } from "react";

export default function Reading() {
  const [texts, setTexts] = useState([]);
  const [index, setIndex] = useState(0);
  const [showEnglish, setShowEnglish] = useState(false);
  const [active, setActive] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/reading/b1.json`)
      .then((res) => res.json())
      .then(setTexts);
  }, []);

  const text = texts[index];
  if (!text) return <p>Loading…</p>;

  return (
    <>
      <select
        aria-label="Topic"
        value={index}
        onChange={(e) => {
          setIndex(Number(e.target.value));
          setShowEnglish(false);
          setActive(null);
        }}
      >
        {texts.map((t, i) => (
          <option key={t.id} value={i}>{t.topic}</option>
        ))}
      </select>
      <h1>{text.topic}</h1>
      <p className="text" lang="de">
        {text.tokens.map((token, i) => (
          <span key={i}>
            <span className="word" title={token.en} onClick={() => setActive(i)}>
              {token.de}
            </span>
            {active === i && <small lang="en"> ({token.en})</small>}
            {token.after}{" "}
          </span>
        ))}
      </p>
      <button onClick={() => setShowEnglish(!showEnglish)}>
        {showEnglish ? "Hide" : "Show"} translation
      </button>
      {showEnglish && <p>{text.translation}</p>}
    </>
  );
}
