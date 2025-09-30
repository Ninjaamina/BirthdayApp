import React, { useState, useEffect, type JSX } from "react";

// Define Plant type
type Plant = {
  id: number;
  name: string;
  emoji: string;
  watered: boolean;
};

// Compliments array
const COMPLIMENTS: string[] = [
  "you glow like morning sunlight 𓂃 ࣪˖ ִֶָ𐀔 ",
  "you make everything blossom ⋆˚✿˖° ",
  "your smile grows warm gardens 𐔌՞. .՞𐦯 ",
  "you are soft, kind, and brilliant ⋆౨ৎ˚🍃˖ ࣪",
  "you are loved more than you know ⋆˚꩜｡  ",
  "your laugh is my favorite sound ⋆✴︎˚｡⋆ "
];

export default function BirthdayPlant(): JSX.Element {
  // State
  const [page, setPage] = useState<"start" | "grow" | "reward">("start");
  const [plants, setPlants] = useState<Plant[]>([
    { id: 1, name: "𝗦𝗨𝗡𝗡𝗬", emoji: "🌻", watered: false },
    { id: 2, name: "𝗙𝗢𝗨𝗥 𝗟𝗘𝗔𝗙", emoji: "🍀", watered: false },
    { id: 3, name: "𝗠𝗨𝗦𝗛𝗬", emoji: "🍄", watered: false }
  ]);
  const [compliment, setCompliment] = useState<string>("");
  const [envelopeOpen, setEnvelopeOpen] = useState<boolean>(false);
  const [rainActive, setRainActive] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(true);

  const allWatered: boolean = plants.every(p => p.watered);

  // Play click sound
  function playClickSound(): void {
    if (!soundEnabled) return;
    try {
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sine";
      o.frequency.value = 880;
      g.gain.setValueAtTime(0, ctx.currentTime);
      g.gain.linearRampToValueAtTime(0.12, ctx.currentTime + 0.001);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.18);
      o.connect(g);
      g.connect(ctx.destination);
      o.start();
      o.stop(ctx.currentTime + 0.2);
      setTimeout(() => {
        try {
          ctx.close();
        } catch {}
      }, 300);
    } catch {}
  }

  // Water a plant
  function waterPlant(id: number): void {
    playClickSound();
    setPlants(prev =>
      prev.map(p => (p.id === id ? { ...p, watered: true } : p))
    );
    setCompliment(COMPLIMENTS[Math.floor(Math.random() * COMPLIMENTS.length)]);
    setRainActive(true);
    setTimeout(() => setRainActive(false), 1200);
  }

  // Reset all
  function resetAll(): void {
    setPage("start");
    setPlants(p => p.map(x => ({ ...x, watered: false })));
    setCompliment("");
    setEnvelopeOpen(false);
    setRainActive(false);
  }

  // Open envelope
  function openEnvelope(): void {
    playClickSound();
    setEnvelopeOpen(true);
  }

  // Effect for grow page
  useEffect(() => {
    if (page === "grow") {
      setCompliment(" ( ꩜ ᯅ ꩜;)⁭ ⁭ oh no ! the plants are thirsty !! ");
    }
  }, [page]);

  // JSX
  return (
    <div className="plant-app-root">
      {rainActive && (
        <div className="overlay-rain">
          {Array.from({ length: 25 }).map((_, i) => (
            <div
              key={i}
              className="rain-drop"
              style={{
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 0.6}s`
              }}
            >
              💧
            </div>
          ))}
        </div>
      )}

      <div className="app-container">
        {page === "start" && (
          <div className="card hero-card">
            <h1 className="hero-title bounce">
              𝐇𝐀𝐏𝐏𝐘 𝐁𝐈𝐑𝐓𝐇𝐃𝐀𝐘 𝐃𝐄𝐒! ୧ ‧₊˚ 🌿
            </h1>
            <div className="center">
              <button
                className="btn primary large bounce"
                onClick={() => {
                  playClickSound();
                  setPage("grow");
                }}
              >
                🍃 ⋆ 𝐒𝐓𝐀𝐑𝐓 !
              </button>
              <div className="row" style={{ marginTop: 12 }}>
                <span className="muted-xs">click sounds</span>
                <button
                  className="btn small ghost"
                  onClick={() => setSoundEnabled(s => !s)}
                >
                  {soundEnabled ? "On" : "Off"}
                </button>
              </div>
            </div>
          </div>
        )}

        {page === "grow" && (
          <div className="stack">
            <div className="card">
              <div className="plants-grid">
                {plants.map(p => (
                  <div
                    key={p.id}
                    className={`plant-card ${p.watered ? "watered" : ""}`}
                  >
                    <div className="plant-emoji">{p.emoji}</div>
                    <div className="plant-name">{p.name}</div>
                    <button
                      className={`btn ${p.watered ? "primary" : "ghost"}`}
                      onClick={() => waterPlant(p.id)}
                      disabled={p.watered}
                    >
                      {p.watered ? "Watered" : "✦ click me to water"}
                    </button>
                  </div>
                ))}
              </div>
              <div className="compliment-box">
                {compliment && <div className="compliment">{compliment}</div>}
              </div>
            </div>
            {allWatered && (
              <button
                className="btn primary large"
                style={{ alignSelf: "center" }}
                onClick={() => setPage("reward")}
              >
                ٩(ˊᗜˋ*)و ♡ you finished! click here !
              </button>
            )}
          </div>
        )}

        {page === "reward" && (
          <div className="stack center">
            <div className="card" style={{ textAlign: "center" }}>
              <h2>⋆｡‧˚ʚ HAPPY BIRTHDAY DES ! OPEN THE LETTER ! ɞ˚‧｡⋆</h2>
              {!envelopeOpen && (
                <button
                  className="btn primary large bounce"
                  onClick={openEnvelope}
                >
                  Open Letter ✉️
                </button>
              )}
              {envelopeOpen && (
                <div className="modal">
                  <div
                    className="modal-bg"
                    onClick={() => setEnvelopeOpen(false)}
                  ></div>
                  <div className="modal-card">
                    <div className="modal-header">
                      <h3>Letter</h3>
                      <button onClick={() => setEnvelopeOpen(false)}>✖️</button>
                    </div>
                    <div className="modal-body">
                       Happy Birthday !!! to my absolute favorite processor! You were always the sweetest, most lovable, and most adorable coworker, and even though I don’t work there anymore, you’ve always checked in on me, and it honestly means so much !! Your thoughtfulness and warmth never go unnoticed, and the office (and my life) hasn’t been the same without your sunshine and smiles. 
May your year bloom with laughter, sprout endless happiness, and root you in all the love and joy you deserve. I hope every day brings little moments that leaf you smiling, friends who stick by you like moss on a tree, and successes that grow taller than the tallest sunflower. You deserve all the things that make your heart blossom, to wild, fun adventures ~ 
Your care and energy make everything brighter, and I hope this year returns all the warmth and happiness you give out. May your days overflow with growth, fun, and all the little things that make life delightful like sunshine after rain and new shoots sprouting in spring. I miss you tons and am sending you the biggest, squishiest virtual hug !! 
You deserve all the cake, all the sunshine, and all the happy vibes today and always.
                    </div>
                    <div className="modal-actions">
                      <button className="btn primary" onClick={resetAll}>
                        Restart 🌱
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}