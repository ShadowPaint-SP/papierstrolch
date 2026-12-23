import { useState } from "react";
import { subjects } from "./tools";
const [reading, colors, planner, math, box] = subjects.flatMap((s) => s.tools);
function Picture({ tool }) {
  return (
    <svg
      viewBox="0 0 110 78"
      width="110"
      height="78"
      aria-hidden="true"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinejoin="round"
      fill="white"
    >
      {tool === colors ? (
        <g transform="rotate(-7 55 39)">
          <path d="M17 11h76v56H17z" />
          <text x="24" y="46" stroke="none" fill="currentColor">
            Ha<tspan fill="#d53b31">se</tspan>
          </text>
          <path d="M23 51q14 18 29 0m3 0q14 18 30 0" fill="none" />
        </g>
      ) : tool === planner ? (
        <g transform="rotate(6 55 39)">
          <rect x="22" y="11" width="66" height="57" rx="8" />
          <path fill="#ff8974" d="M22 28V18q0-7 7-7h52q7 0 7 7v10Z" />
          <path strokeLinecap="round" d="M37 5v12M73 5v12" />
          <text x="44" y="59" stroke="none" fill="currentColor">
            A
          </text>
        </g>
      ) : tool === math ? (
        <g transform="rotate(5 55 39)">
          <rect x="6" y="12" width="98" height="56" rx="12" fill="#ffdf63" />
          {["3", "+", "5"].map((v, i) => (
            <g key={v} transform={"translate(" + (14 + i * 29) + " 0)"}>
              <rect y="21" width="24" height="38" rx="5" />
              <text
                x="12"
                y="50"
                textAnchor="middle"
                fill="currentColor"
                stroke="none"
              >
                {v}
              </text>
            </g>
          ))}
        </g>
      ) : (
        <g transform="rotate(-6 55 39)">
          <rect x="6" y="13" width="98" height="54" rx="10" fill="#9ce0c7" />
          <rect x="13" y="20" width="84" height="40" rx="5" />
          <path d="M55 20v40" />
          {[
            [24, 49],
            [43, 49],
            [34, 33],
            [68, 49],
            [86, 49],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="7"
              fill={x < 55 ? "#ff8974" : "#ffdf63"}
            />
          ))}
        </g>
      )}
    </svg>
  );
}
export default function Home() {
  const [words] = useState(() =>
    WORD_SOURCE.trim()
      .split(/\s+/)
      .filter((w) => /^[^-]{1,3}-[^-]{1,3}-[^-]{1,3}$/.test(w)),
  );
  const [word, setWord] = useState("To-ma-te");
  function spin() {
    setWord(
      words[
        (words.indexOf(word) +
          1 +
          Math.floor(Math.random() * (words.length - 1))) %
          words.length
      ],
    );
  }
  return (
    <main>
      <section className="stage">
        <div>
          <h1>Was liest du?</h1>
          <p>Dreh die Walzen und lies laut vor.</p>
          <a href={reading.href}>Zum Silben-Bandit</a>
        </div>
        <div className="machine">
          <output
            id="word"
            className="reels"
            aria-label="Lesewort"
            aria-atomic="true"
          >
            {word.split("-").map((part, i) => (
              <span
                className={word === "To-ma-te" ? "" : "spinning"}
                key={word + i}
              >
                {part}
              </span>
            ))}
          </output>
          <button aria-controls="word" onClick={spin}>
            Walzen drehen
          </button>
        </div>
      </section>
      <nav className="tools" aria-label="Weitere Lernwerkzeuge">
        {[colors, math, box, planner].map((tool) => (
          <a key={tool.id} href={tool.href}>
            <Picture tool={tool} />
            {tool.name}
          </a>
        ))}
      </nav>
    </main>
  );
}
