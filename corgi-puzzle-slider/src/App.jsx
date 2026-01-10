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
              backgroundColor: tile ? "#f4b6c2" : "transparent",
              cursor: tile ? "pointer" : "default",
            }}
          >
            {tile}
          </div>
        ))}
      </div>

      {isSolved && <p>🎉 Puzzle Solved!</p>}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    textAlign: "center",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 80px)",
    gap: "8px",
    marginTop: "20px",
  },
  tile: {
    width: "80px",
    height: "80px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "24px",
    fontWeight: "bold",
    borderRadius: "8px",
  },
};
