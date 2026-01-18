export default function Leaderboard() {

  const scores = [
    { name: "Mohith", score: 10 },
    { name: "Rahul", score: 8 },
    { name: "Sneha", score: 6 },
    { name: "Amit", score: 4 }
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "white",
      padding: "40px",
      textAlign: "center",
      color: "black",
    }}>

      <h1>🏆 Leaderboard</h1>

      <table style={{
        margin: "auto",
        borderCollapse: "collapse",
        width: "50%"
      }}>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Name</th>
            <th>Score</th>
          </tr>
        </thead>

        <tbody>
          {scores.map((s, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{s.name}</td>
              <td>{s.score}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
