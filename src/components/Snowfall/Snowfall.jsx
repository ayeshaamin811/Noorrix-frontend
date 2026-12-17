import "./Snowfall.css";

const FLAKE_COUNT = 60;

// Seeded, not Math.random(): the server and the browser must render the same flakes.
function seededRandom(seed) {
  let state = seed;
  return () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647;
  };
}

function createFlakes(count) {
  const random = seededRandom(2512);

  return Array.from({ length: count }, (_, i) => {
    const depth = random(); // 0 = far away (small, slow, faint), 1 = close
    const fall = 10 - depth * 5 + random(); // seconds from top to bottom: lower = faster

    return {
      "--left": `${((i * 61.8 + random() * 6) % 100).toFixed(2)}%`,
      "--size": `${(4 + depth * 7).toFixed(1)}px`,
      "--opacity": (0.5 + depth * 0.42).toFixed(2),
      "--fall": `${fall.toFixed(2)}s`,
      // Negative, so the screen is already full of snow when the page opens
      "--delay": `${(-random() * fall).toFixed(2)}s`,
      "--sway": `${(8 + random() * 22).toFixed(0)}px`,
      "--sway-time": `${(2.8 + random() * 2.6).toFixed(2)}s`,
    };
  });
}

const flakes = createFlakes(FLAKE_COUNT);

/** Decorative snow falling over the whole screen, on every page. */
export default function Snowfall() {
  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((style, i) => (
        <span key={i} className="snowflake" style={style} />
      ))}
    </div>
  );
}
