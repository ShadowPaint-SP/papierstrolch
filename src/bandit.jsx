export default function Bandit() {
  return (
    <>
      <main>
        <div
          className="bandit-game"
          id="game"
          role="region"
          aria-labelledby="game-title"
        >
          <section className="intro">
            <h1 className="bandit-title" id="game-title">
              Der Silben-Bandit
            </h1>
            <p className="eyebrow" id="eyebrow">
              Drehe die Walzen. Welches Wort entsteht?
            </p>
          </section>
          <div className="empty" id="empty" role="status" hidden></div>
          <section className="machine" id="machine" aria-label="Silbenmaschine">
            <div className="reels" id="reels" aria-hidden="true"></div>
            <div className="machine-bottom">
              <div>
                <p className="instruction" id="instruction">
                  Lies das Wort Silbe für Silbe.
                </p>
                <p className="subinstruction" id="subinstruction">
                  Was steht auf den Walzen?
                </p>
              </div>
              <button className="spin-button" id="spin" type="button">
                <span id="spin-label">Walzen drehen</span>
              </button>
            </div>
          </section>
          <button
            className="math-result"
            id="math-reveal"
            type="button"
            aria-expanded="false"
            aria-controls="math-result"
            hidden
          >
            <span className="result-label" id="result-label">
              Ergebnis aufdecken
            </span>
            <strong id="math-result" hidden></strong>
          </button>
          <p className="filter-summary" id="filter-summary"></p>
          <p
            className="sr-only"
            id="announcement"
            role="status"
            aria-live="polite"
            aria-atomic="true"
          ></p>
        </div>
        <div className="bandit-notes">
          <footer className="bottom-note">
            <span id="bank-note"></span>
          </footer>
          <details>
            <summary id="about-title">
              Wie werden die Wörter ausgewählt?
            </summary>
            <div id="about-deutsch">
              <p>
                Die Maschine wählt ein vollständiges Wort mit hinterlegten
                Silben. Nach dem Drehen ergeben die Silben von links nach rechts
                ein echtes Wort. Bei zwei Silben steht ein Stern an einer
                zufälligen Stelle. Überspringe ihn beim Lesen. Drei Sterne sind
                ein Glückstreffer.
              </p>
              <p>
                Es erscheinen nur Wörter mit den ausgewählten Buchstaben und
                Lautverbindungen. Gibt es keinen Treffer, wartet die Maschine
                auf eine neue Auswahl. Die Silben sind als Lesesilben
                hinterlegt, zum Beispiel Son-ne, Kat-ze und E-sel.
              </p>
            </div>
            <div id="about-mathe" hidden>
              <p>
                Beide Zahlen werden aus den aktivierten Bereichen gewählt. Bei
                Minus steht die größere Zahl links, sodass das Ergebnis
                mindestens null ist. Die Zahlen auf den Walzen stammen aus den
                ausgewählten Bereichen. Das Ergebnis überschreitet die höchste
                ausgewählte Grenze nur, wenn du in den Einstellungen Ergebnisse
                außerhalb des Zahlenbereichs erlaubst. Tippe auf das
                Ergebnisfeld, um die Lösung aufzudecken oder wieder zu
                verdecken.
              </p>
              <p>
                Wenn Drei-Sterne-Treffer aktiviert sind, erscheinen mit einer
                Chance von 6 % drei Sterne statt einer Aufgabe. Spätestens beim
                zehnten Dreh nach dem letzten Treffer kommen drei Sterne. Mit
                Walzen drehen geht es danach weiter.
              </p>
            </div>
            <p>
              Eigenständige Umsetzung, inspiriert vom{" "}
              <a
                href="https://grundschul.tools/deutsch/silben-bandit.html"
                target="_blank"
                rel="noopener noreferrer"
              >
                Silben-Bandit auf grundschul.tools
              </a>
              . Schrift: Grundschrift von Christian Urff, unverändert
              eingebettet,{" "}
              <a
                href="https://creativecommons.org/licenses/by/3.0/"
                target="_blank"
                rel="noopener noreferrer"
              >
                CC BY 3.0
              </a>
              .
            </p>
          </details>
        </div>
      </main>
      <dialog
        id="settings"
        aria-labelledby="settings-title"
        aria-describedby="settings-description"
      >
        <form id="settings-form">
          <div className="dialog-top">
            <h2 id="settings-title">Einstellungen</h2>
            <button
              className="close"
              id="settings-close"
              type="button"
              aria-label="Einstellungen schließen"
            >
              ×
            </button>
          </div>
          <p className="description" id="settings-description">
            Wähle die Silbenanzahl und die bekannten Buchstaben und
            Lautverbindungen. Die Maschine zeigt nur passende Wörter.
          </p>
          <div id="deutsch-settings">
            <fieldset>
              <legend>Silbenanzahl</legend>
              <div className="segmented" role="group" aria-label="Silbenanzahl">
                <button type="button" data-length="all" aria-pressed="true">
                  Gemischt
                </button>
                <button type="button" data-length="2" aria-pressed="false">
                  2 Silben
                </button>
                <button type="button" data-length="3" aria-pressed="false">
                  3 Silben
                </button>
              </div>
            </fieldset>
            <div className="presets">
              <button type="button" id="preset-all">
                Alles auswählen
              </button>
              <button type="button" id="preset-first">
                Erste Wörter
              </button>
              <button type="button" id="preset-none">
                Auswahl leeren
              </button>
            </div>
            <fieldset>
              <legend>Vokale und Umlaute</legend>
              <div className="choices" id="vowels"></div>
            </fieldset>
            <fieldset>
              <legend>Konsonanten</legend>
              <div className="choices" id="consonants"></div>
            </fieldset>
            <fieldset>
              <legend>Lautverbindungen</legend>
              <div className="choices" id="connections"></div>
            </fieldset>
            <div className="jackpot-setting">
              <label>
                <input type="checkbox" id="jackpot-enabled" defaultChecked />
                Drei-Sterne-Treffer
              </label>
              <p>
                Zufällig möglich und spätestens beim zehnten Dreh nach dem
                letzten Treffer.
              </p>
            </div>
            <div
              className="preview-count"
              id="preview-count"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            ></div>
          </div>
          <div id="mathe-settings" hidden>
            <fieldset>
              <legend>Zahlenbereiche</legend>
              <div className="choices math-choices" id="math-ranges"></div>
            </fieldset>
            <fieldset>
              <legend>Rechenzeichen</legend>
              <div className="choices math-choices" id="math-operations"></div>
            </fieldset>
            <div className="jackpot-setting">
              <label>
                <input type="checkbox" id="math-allow-overflow" />
                Ergebnisse außerhalb des Zahlenbereichs erlauben
              </label>
            </div>
            <div className="jackpot-setting">
              <label>
                <input
                  type="checkbox"
                  id="math-jackpot-enabled"
                  defaultChecked
                />
                Drei-Sterne-Treffer
              </label>
              <p>
                Zufällig möglich und spätestens beim zehnten Dreh nach dem
                letzten Treffer.
              </p>
            </div>
            <div
              className="preview-count"
              id="math-preview"
              role="status"
              aria-live="polite"
              aria-atomic="true"
            ></div>
            <p
              className="settings-error"
              id="math-settings-error"
              role="alert"
              tabIndex="-1"
              hidden
            ></p>
          </div>
          <div className="dialog-actions">
            <button className="cancel" id="cancel" type="button">
              Abbrechen
            </button>
            <button className="apply" type="submit">
              Übernehmen
            </button>
          </div>
        </form>
      </dialog>
      <div className="party" id="party" aria-hidden="true" hidden></div>
    </>
  );
}
