import { useState, useRef, useLayoutEffect, useEffect } from "react";
const colors = { teal: "#247c79", red: "#c23e32", blue: "#315baa" };
const example =
  "Die kleine Katze spielt im Garten.\nHeute scheint die Sonne. Eine Familie macht einen Ausflug.";

function syllables(text) {
  const parts = [];
  let end = 0;
  for (const match of text.matchAll(/\p{L}[\p{L}\p{M}]*/gu)) {
    parts.push(text.slice(end, match.index));
    window.PapierstrolchSyllables.splitWord(match[0]).forEach((part, i) => {
      parts.push(
        <span
          key={parts.length}
          className={i % 2 ? "syllable is-colored" : "syllable"}
        >
          {part}
        </span>,
      );
    });
    end = match.index + match[0].length;
  }
  return [...parts, text.slice(end)];
}

export default function Silbenfarben({ dialog }) {
  const input = useRef(null),
    mirror = useRef(null);
  const [text, setText] = useState("");
  const [composing, setComposing] = useState(false);
  const [engine, setEngine] = useState("loading");
  const [message, announce] = useState("");
  const [settings, save] = useState({ size: "32", color: "red", bows: false });
  useEffect(() => {
    window.PapierstrolchSyllables.ready.then(
      () => setEngine("ready"),
      () => setEngine("failed"),
    );
  }, []);
  // Keep the native textarea in charge of selection, composition and undo.
  function sync() {
    const field = input.current,
      layer = mirror.current;
    layer.style.width = field.clientWidth + "px";
    layer.style.height = field.clientHeight + "px";
    layer.scrollTop = field.scrollTop;
    layer.scrollLeft = field.scrollLeft;
  }
  useLayoutEffect(sync);
  useLayoutEffect(() => {
    const observer = new ResizeObserver(sync);
    observer.observe(input.current);
    return () => observer.disconnect();
  }, []);
  function replace(value) {
    input.current.value = value;
    input.current.focus();
    input.current.setSelectionRange(value.length, value.length);
    input.current.scrollTop = 0;
    setText(value);
    announce(value ? "Beispieltext geladen." : "Text geleert.");
  }
  function apply(e) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    save({
      size: data.get("size"),
      color: data.get("color"),
      bows: data.has("bows"),
    });
    dialog.current.close();
    announce("Einstellungen übernommen.");
  }
  return (
    <>
      <main>
        <section className="intro" aria-labelledby="page-title">
          <h1 id="page-title">Silbenfarben</h1>
          <p>Schreibe deinen Text. Die Silben färben sich mit.</p>
        </section>
        <section
          className="writing-tool"
          style={{
            "--editor-size": settings.size + "px",
            "--syllable-color": colors[settings.color],
          }}
          aria-label="Silben markieren"
        >
          <div className="writing-frame">
            <div className="writing-toolbar">
              <label htmlFor="writing-input">Dein Text</label>
              <div className="writing-actions">
                <button
                  type="button"
                  id="load-example"
                  onClick={() => replace(example)}
                >
                  Beispieltext
                </button>
                <button
                  type="button"
                  id="clear-text"
                  disabled={!text}
                  onClick={() => replace("")}
                >
                  Text leeren
                </button>
              </div>
            </div>
            <div className="writing-window" id="writing-window">
              <div
                className="writing-highlight"
                id="writing-highlight"
                ref={mirror}
                aria-hidden="true"
              >
                <div
                  className={
                    settings.bows
                      ? "editor-surface show-bows"
                      : "editor-surface"
                  }
                  id="colored-text"
                >
                  {composing ? text : syllables(text)}
                  {"\u200b"}
                </div>
              </div>
              <textarea
                ref={input}
                onInput={(e) => setText(e.currentTarget.value)}
                onScroll={sync}
                onCompositionStart={() => setComposing(true)}
                onCompositionEnd={() => setComposing(false)}
                className="editor-surface writing-input"
                id="writing-input"
                placeholder="Schreibe hier deinen Text …"
                spellCheck="false"
                autoCapitalize="sentences"
                autoComplete="off"
                wrap="soft"
                aria-describedby="input-description"
              ></textarea>
            </div>
          </div>
          <p className="sr-only" id="input-description">
            Während du schreibst, wird nach jedem Buchstaben jede zweite Silbe
            farbig. Der Text bleibt unverändert.
          </p>
          <p
            className="engine-warning"
            id="engine-warning"
            role="status"
            hidden={engine !== "failed"}
          >
            Die automatische Silbentrennung konnte nicht starten. Bekannte
            Wörter werden weiterhin markiert. Lade die Seite neu, um es erneut
            zu versuchen.
          </p>
          <details className="syllable-about">
            <summary>Wie werden die Silben erkannt?</summary>
            <p>
              Bekannte Wörter verwenden dieselben Lesesilben wie der
              Silben-Bandit. Weitere Wörter werden automatisch zerlegt. Dabei
              können Fehler entstehen, etwa bei Namen oder Fremdwörtern. Prüfe
              die Markierung, bevor du den Text zum Üben verwendest.
            </p>
            <p>
              Dein Text bleibt auf deinem Gerät. Die Silbenmuster stammen aus{" "}
              <a
                href="https://github.com/mnater/Hyphenopoly"
                target="_blank"
                rel="noopener noreferrer"
              >
                Hyphenopoly
              </a>{" "}
              von Mathias Nater,{" "}
              <a href="assets/vendor/HYPHENOPOLY-LICENSE.txt">MIT-Lizenz</a>.
            </p>
          </details>
          <p
            className="sr-only"
            id="editor-announcement"
            role="status"
            aria-live="polite"
          >
            {message}
          </p>
        </section>
      </main>
      <dialog
        ref={dialog}
        onClose={(e) => e.currentTarget.querySelector("form").reset()}
        className="editor-settings"
        id="editor-settings"
        aria-labelledby="settings-title"
      >
        <form
          key={JSON.stringify(settings)}
          id="settings-form"
          onSubmit={apply}
        >
          <div className="editor-dialog-heading">
            <h2 id="settings-title">Einstellungen</h2>
            <button
              type="button"
              id="settings-close"
              onClick={() => dialog.current.close()}
              aria-label="Einstellungen schließen"
            >
              ×
            </button>
          </div>
          <fieldset>
            <legend>Schriftgröße</legend>
            <div className="setting-options size-options">
              <label>
                <input
                  type="radio"
                  name="size"
                  value="24"
                  defaultChecked={settings.size === "24"}
                />
                <span>Klein</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="32"
                  defaultChecked={settings.size === "32"}
                />
                <span>Mittel</span>
              </label>
              <label>
                <input
                  type="radio"
                  name="size"
                  value="40"
                  defaultChecked={settings.size === "40"}
                />
                <span>Groß</span>
              </label>
            </div>
          </fieldset>
          <fieldset>
            <legend>Markierungsfarbe</legend>
            <div className="setting-options color-options">
              <label>
                <input
                  type="radio"
                  name="color"
                  value="teal"
                  defaultChecked={settings.color === "teal"}
                />
                <span>
                  <i
                    className="color-swatch swatch-teal"
                    aria-hidden="true"
                  ></i>
                  Petrol
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="color"
                  value="red"
                  defaultChecked={settings.color === "red"}
                />
                <span>
                  <i className="color-swatch swatch-red" aria-hidden="true"></i>
                  Rot
                </span>
              </label>
              <label>
                <input
                  type="radio"
                  name="color"
                  value="blue"
                  defaultChecked={settings.color === "blue"}
                />
                <span>
                  <i
                    className="color-swatch swatch-blue"
                    aria-hidden="true"
                  ></i>
                  Blau
                </span>
              </label>
            </div>
          </fieldset>
          <label className="bow-setting">
            <input
              type="checkbox"
              name="bows"
              id="show-bows"
              defaultChecked={settings.bows}
            />
            Silbenbögen anzeigen
          </label>
          <div className="editor-dialog-actions">
            <button
              type="button"
              id="settings-cancel"
              onClick={() => dialog.current.close()}
            >
              Abbrechen
            </button>
            <button type="submit">Übernehmen</button>
          </div>
        </form>
      </dialog>
    </>
  );
}
