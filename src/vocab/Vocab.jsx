import { useEffect, useState } from "react";

const KEY = "my-words";

function loadOwn() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? [];
  } catch {
    return [];
  }
}

export default function Vocab() {
  const [shared, setShared] = useState([]);
  const [own, setOwn] = useState(loadOwn);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data/vocab/words.json`)
      .then((res) => res.json())
      .then(setShared);
  }, []);

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(own));
  }, [own]);

  function add(e) {
    e.preventDefault();
    const form = e.target;
    const de = form.de.value.trim();
    const en = form.en.value.trim();
    if (!de || !en) return;
    setOwn([...own, { de, en }]);
    form.reset();
  }

  return (
    <>
      <h1>Vocab</h1>
      <form onSubmit={add}>
        <input name="de" placeholder="German, e.g. der Tisch" required />
        <input name="en" placeholder="English, e.g. table" required />
        <button>Add word</button>
      </form>
      <ul className="words">
        {shared.map((w, i) => (
          <li key={`s${i}`}>
            <b lang="de">{w.de}</b> <span>{w.en}</span>
          </li>
        ))}
        {own.map((w, i) => (
          <li key={`o${i}`}>
            <b lang="de">{w.de}</b> <span>{w.en}</span>
            <button onClick={() => setOwn(own.filter((_, j) => j !== i))}>Remove</button>
          </li>
        ))}
      </ul>
      {own.length > 0 && (
        <details>
          <summary>Copy my added words into words.json</summary>
          <pre>{JSON.stringify(own, null, 2)}</pre>
        </details>
      )}
    </>
  );
}
