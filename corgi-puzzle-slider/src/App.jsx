import { useState } from "react";

const SOLVED = [1, 2, 3, 4, 5, 6, 7, 8, null];

export default function App() {
  const [tiles, setTiles] = useState(shuffle(SOLVED));

  function shuffle(array) {
    return [...array].sort(() => Math.random() - 0.5);
  }

  function moveTile(index) {
    const emptyIndex = tiles.indexOf(null);
    const validMoves = [
      emptyIndex - 1,
      emptyIndex + 1,
      emptyIndex - 3,
      emptyIndex + 3,
    ];

    if (!validMoves.includes(index)) return;

    const newTiles = [...tiles];
    [newTiles[index], newTiles[emptyIndex]] = [
      newTiles[emptyIndex],
      newTiles[index],
    ];

    setTiles(newTiles);
  }

  const isSolved = tiles.every((tile, i) => tile === SOLVED[i]);

  return (
    <div style={styles.container}>
      <h1>Corgi Puzzle Slider 🐶🧩</h1>

      <div style={styles.grid}>
        {tiles.map((tile, index) => (
          <div
            key={index}
            onClick={() => moveTile(index)}
            style={{
              ...styles.tile,
              backgroundColor: tile ? "#f4b6c2" : "#2a2a2a",
              cursor: tile ? "pointer" : "default",
              opacity: tile ? 1 : 0.3,
            }}
          >
            {tile}
          </div>
        ))}
      </div>

      {isSolved && <p style={{ marginTop: "15px" }}>🎉 Puzzle Solved!</p>}

      <button style={styles.button} onClick={() => setTiles(shuffle(SOLVED))}>
        Reset Puzzle
      </button>
    </div>
  );
}

const styles = {
  container: {
    backgroundColor: "#1e1e1e",
    padding: "30px",
    borderRadius: "16px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.4)",
    color: "#fff",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 90px)",
    gap: "10px",
    marginTop: "20px",
    justifyContent: "center",
  },
  tile: {
    width: "90px",
    height: "90px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px",
    fontWeight: "bold",
    borderRadius: "12px",
    transition: "transform 0.1s, background-color 0.2s",
  },
  button: {
    marginTop: "20px",
    padding: "10px 16px",
    borderRadius: "10px",
    border: "none",
    fontSize: "14px",
    cursor: "pointer",
  },
};
