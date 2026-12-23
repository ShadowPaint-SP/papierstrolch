export default function Buchstabengeburtstag() {
  return (
    <>
      <main>
        <section className="intro planner-intro" aria-labelledby="page-title">
          <h1 id="page-title">Buchstabengeburtstag</h1>
          <p>Plane die Buchstaben. Entdecke, wann ein Name vollständig ist.</p>
        </section>
        <p
          id="storage-warning"
          className="planner-warning"
          role="alert"
          hidden
        ></p>
        <section className="letter-shelf" aria-labelledby="letters-title">
          <div className="shelf-heading">
            <h2 id="letters-title">Deine Buchstaben</h2>
            <span id="planned-count"></span>
          </div>
          <div
            id="letter-bank"
            className="letter-bank"
            aria-label="Buchstaben auswählen"
          ></div>
          <div className="selection-toolbar">
            <p id="selection-hint" role="status">
              Ziehe einen Buchstaben auf einen Tag. Oder klicke erst den
              Buchstaben, dann den Tag an.
            </p>
            <div className="selection-actions">
              <button type="button" id="remove-letter" hidden>
                Aus Planung nehmen
              </button>
              <button type="button" id="cancel-letter" hidden>
                Auswahl aufheben
              </button>
            </div>
          </div>
        </section>
        <div className="planner-layout">
          <section className="calendar" aria-labelledby="month-title">
            <div className="calendar-toolbar">
              <div className="month-navigation">
                <button
                  type="button"
                  id="previous-month"
                  aria-label="Vorheriger Monat"
                >
                  ‹
                </button>
                <h2 id="month-title" aria-live="polite"></h2>
                <button
                  type="button"
                  id="next-month"
                  aria-label="Nächster Monat"
                >
                  ›
                </button>
              </div>
              <button type="button" id="today-month">
                Heute
              </button>
            </div>
            <div className="weekday-row" aria-hidden="true">
              <span>Mo</span>
              <span>Di</span>
              <span>Mi</span>
              <span>Do</span>
              <span>Fr</span>
              <span>Sa</span>
              <span>So</span>
            </div>
            <div id="calendar-days" className="calendar-days"></div>
            <p className="calendar-key">
              <span aria-hidden="true">✦</span> Ein Name hat
              Buchstabengeburtstag, sobald alle seine Buchstaben eingeführt
              sind.
            </p>
          </section>
          <section className="class-names" aria-labelledby="names-title">
            <h2 id="names-title">Namen deiner Klasse</h2>
            <form id="names-form">
              <label htmlFor="names-input">Name eintragen</label>
              <input
                type="text"
                id="names-input"
                placeholder="Emma"
                maxLength="80"
                aria-describedby="names-hint"
                spellCheck="false"
                autoComplete="off"
                enterKeyHint="done"
              />
              <p id="names-hint">Mit Enter hinzufügen. Bis zu 80 Zeichen.</p>
              <button type="submit" className="add-names">
                Name hinzufügen
              </button>
              <p
                id="names-error"
                className="names-error"
                role="alert"
                hidden
              ></p>
            </form>
            <p id="empty-names" className="empty-names">
              Trage die Namen deiner Klasse ein. Sobald alle Buchstaben verplant
              sind, erscheint hier das Datum und im Kalender der Name.
            </p>
            <ul id="names-list" className="names-list"></ul>
          </section>
        </div>
        <details className="planner-about">
          <summary>Wie wird der Buchstabengeburtstag berechnet?</summary>
          <p>
            Der zuletzt eingeführte Buchstabe macht den Namen vollständig. Bei
            Emma sind das E, M und A. Jeder Buchstabe zählt einmal, unabhängig
            von Groß- und Kleinschreibung. Ä, Ö, Ü und ß haben eigene Plättchen.
            Andere Akzente zählen als Grundbuchstabe, zum Beispiel É als E.
            Leerzeichen und Bindestriche zählen nicht.
          </p>
          <p>
            Du kannst mehrere Buchstaben auf denselben Tag legen und bereits
            geplante Buchstaben verschieben. Ziehe einen geplanten Buchstaben
            aus dem Kalender heraus, um seinen Termin zu entfernen. Oder wähle
            ihn und dann „Aus Planung nehmen“. Die Geburtstage passen sich
            automatisch an. Nicht verfügbare Buchstaben werden beim Namen als
            offen angezeigt.
          </p>
        </details>
        <p
          id="planner-announcement"
          className="sr-only"
          role="status"
          aria-live="polite"
        ></p>
      </main>
      <dialog
        id="planner-settings"
        className="planner-settings"
        aria-labelledby="settings-title"
      >
        <div className="settings-heading">
          <h2 id="settings-title">Einstellungen</h2>
          <button
            type="button"
            id="settings-close"
            aria-label="Einstellungen schließen"
          >
            ×
          </button>
        </div>
        <h3>Gespeicherte Planerdaten</h3>
        <p>
          Namen und Buchstabentermine werden automatisch in diesem Browser auf
          deinem Gerät gespeichert. Sie bleiben nach dem Schließen erhalten.
        </p>
        <p>
          „Daten löschen“ entfernt alle Namen und Termine dieses Planers. Das
          lässt sich nicht rückgängig machen.
        </p>
        <button type="button" id="delete-data" className="danger-button">
          Daten löschen
        </button>
        <div id="delete-confirmation" hidden>
          <p>Alle Namen und Buchstabentermine endgültig löschen?</p>
          <div className="delete-actions">
            <button type="button" id="delete-cancel">
              Abbrechen
            </button>
            <button type="button" id="delete-confirm" className="danger-button">
              Alles endgültig löschen
            </button>
          </div>
        </div>
        <p id="delete-status" role="status"></p>
      </dialog>
    </>
  );
}
