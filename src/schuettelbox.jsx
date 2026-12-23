export default function Schuettelbox() {
  return (
    <>
      <main>
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">Die Schüttelbox</h1>
          <p>Einmal schütteln. Zwei Teile. Eine Zahl.</p>
        </section>

        <section
          className="workspace"
          aria-label="Zahlen mit der Schüttelbox zerlegen"
        >
          <div className="toolbar">
            <div className="quantity-control">
              <label htmlFor="quantity">Kugeln</label>
              <div className="stepper">
                <button
                  type="button"
                  id="decrease"
                  aria-label="Eine Kugel weniger"
                >
                  −
                </button>
                <input
                  type="number"
                  id="quantity"
                  min="2"
                  max="20"
                  defaultValue="10"
                  inputMode="numeric"
                  autoComplete="off"
                />
                <button
                  type="button"
                  id="increase"
                  aria-label="Eine Kugel mehr"
                >
                  +
                </button>
              </div>
              <div
                className="quantity-presets"
                role="group"
                aria-label="Kugelanzahl wählen"
              >
                <button type="button" data-quantity="5" aria-pressed="false">
                  5
                </button>
                <button type="button" data-quantity="10" aria-pressed="true">
                  10
                </button>
                <button type="button" data-quantity="20" aria-pressed="false">
                  20
                </button>
              </div>
            </div>
            <div className="mode-switch" role="group" aria-label="Lernmodus">
              <button type="button" id="discover" aria-pressed="true">
                Entdecken
              </button>
              <button type="button" id="practice" aria-pressed="false">
                <svg viewBox="0 0 20 20" aria-hidden="true">
                  <path
                    d="M3 4h14v12H3zM10 4v12"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                  />
                  <path d="M10 4h7v12h-7z" fill="currentColor" />
                </svg>
                Ergänzen
              </button>
            </div>
          </div>

          <label className="equation-setting">
            <input type="checkbox" id="hide-equation" />
            Plusaufgabe verdecken
          </label>

          <div className="box-stage">
            <div className="box-topline">
              <span id="box-instruction">Wie teilen sich die Kugeln auf?</span>
            </div>
            <div className="shake-box" id="shake-box">
              <div className="box-inner">
                <div className="chamber-labels">
                  <span>Ein Teil</span>
                  <span>Der andere Teil</span>
                </div>
                <canvas
                  id="balls"
                  width="800"
                  height="300"
                  aria-hidden="true"
                ></canvas>
                <button
                  type="button"
                  className="cover left-cover"
                  id="cover-left"
                  aria-expanded="true"
                  aria-label="Linkes Fach verdecken"
                >
                  <span className="cover-panel" aria-hidden="true">
                    <span className="cover-question">?</span>
                  </span>
                  <span className="cover-action">
                    <svg
                      className="eye-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                    </svg>
                    <span className="cover-label">Verdecken</span>
                  </span>
                </button>
                <button
                  type="button"
                  className="cover right-cover"
                  id="cover-right"
                  aria-expanded="true"
                  aria-label="Rechtes Fach verdecken"
                >
                  <span className="cover-panel" aria-hidden="true">
                    <span className="cover-question">?</span>
                  </span>
                  <span className="cover-action">
                    <svg
                      className="eye-icon"
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                      <circle
                        cx="12"
                        cy="12"
                        r="3"
                        stroke="currentColor"
                        strokeWidth="1.7"
                      />
                    </svg>
                    <span className="cover-label">Verdecken</span>
                  </span>
                </button>
              </div>
              <span className="box-screw screw-tl" aria-hidden="true"></span>
              <span className="box-screw screw-tr" aria-hidden="true"></span>
              <span className="box-screw screw-bl" aria-hidden="true"></span>
              <span className="box-screw screw-br" aria-hidden="true"></span>
              <div className="box-feet" aria-hidden="true">
                <span></span>
                <span></span>
              </div>
            </div>
          </div>

          <div className="learning-area">
            <div className="equation-panel">
              <div className="equation" aria-label="Zerlegung" id="equation">
                <span className="part-number left-number" id="left-number">
                  4
                </span>
                <span className="math-sign">+</span>
                <span className="part-number right-number" id="right-number">
                  6
                </span>
                <span className="math-sign">=</span>
                <span className="total-number" id="total-number">
                  10
                </span>
              </div>
              <button
                type="button"
                className="equation-cover"
                id="reveal-equation"
                aria-controls="equation"
                aria-expanded="false"
                hidden
              >
                <span aria-hidden="true">?</span>Plusaufgabe aufdecken
              </button>
            </div>
            <button type="button" className="shake-button" id="shake">
              <svg viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <rect
                  x="6"
                  y="6"
                  width="16"
                  height="16"
                  rx="4"
                  transform="rotate(-12 14 14)"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path
                  d="m3 7-1 4m22 6 2-4M8 1l4 1M16 26l4-1"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="11" cy="12" r="1.5" fill="currentColor" />
                <circle cx="17" cy="16" r="1.5" fill="currentColor" />
              </svg>
              <span id="shake-label">Schütteln!</span>
            </button>
            <p className="keyboard-hint">
              oder drücke die <kbd>Leertaste</kbd>
            </p>
          </div>
        </section>
        <p
          className="sr-only"
          id="announcement"
          role="status"
          aria-live="polite"
          aria-atomic="true"
        ></p>
      </main>
      <dialog id="help" aria-labelledby="help-title">
        <div className="dialog-heading">
          <h2 id="help-title">So geht die Schüttelbox</h2>
          <button
            type="button"
            className="dialog-close"
            id="help-close"
            aria-label="Anleitung schließen"
          >
            ×
          </button>
        </div>
        <p>
          Eine Zahl, aufgeteilt in zwei Fächer. Beim Schütteln verteilen sich
          die Kugeln neu. Zusammen bleiben es gleich viele.
        </p>
        <ol>
          <li>
            <strong>Wähle eine Zahl.</strong> Mit 2 bis 20 Kugeln kannst du
            kleine und große Zahlen zerlegen.
          </li>
          <li>
            <strong>Schüttle die Box.</strong> Zähle die Kugeln auf beiden
            Seiten. Welche Plusaufgabe entsteht?
          </li>
          <li>
            <strong>Verdecke ein Fach.</strong> Wie viele Kugeln fehlen zur
            ganzen Zahl? Tippe auf „Aufdecken“, um nachzusehen.
          </li>
        </ol>
        <p>
          Im Modus „Ergänzen“ bleibt das rechte Fach nach jedem Schütteln
          verdeckt. Die Leertaste schüttelt, mit Tab erreichst du die anderen
          Knöpfe.
        </p>
        <p>
          Mit „Plusaufgabe verdecken“ bleibt auch die Aufgabe unter der Box
          verborgen. Tippe auf „Plusaufgabe aufdecken“, um sie zu sehen. Beim
          nächsten Schütteln wird sie wieder verdeckt.
        </p>
        <div className="font-credit">
          Schrift: Grundschrift von Christian Urff, unverändert übernommen.{" "}
          <a
            href="https://creativecommons.org/licenses/by/3.0/"
            target="_blank"
            rel="noopener noreferrer"
          >
            CC BY 3.0
          </a>
          .
        </div>
        <button type="button" id="help-done" className="dialog-done">
          Los geht's
        </button>
      </dialog>
    </>
  );
}
