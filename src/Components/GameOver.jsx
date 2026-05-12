export default function GameOver({ handleRematch,winner }) {
  return (
    <div id="game-over">
      {winner && <h2>{winner} WON!</h2>}
      {!winner && <h2>It's a Draw</h2>}
      <p>
        <button onClick={handleRematch}>Rematch!</button>
      </p>
    </div>
  );
}
