import { useState } from "react";

export default function GameBoard({ onSelectSquare, board }) {
  // const [gameBoard,setGameBoard]=useState(initialBoard);
  // function handleBoard(rowIndex,colIndex){
  //     setGameBoard((prevoiusBoard)=>{
  //         const updateBoard =[...prevoiusBoard.map(innerBoard=>[...innerBoard])];
  //         updateBoard[rowIndex][colIndex]=currentActive;
  //         return updateBoard;
  //     });
  //     onSelectSquare();
  // }
  return (
    <ol id="game-board">
      {board.map((row, indexRow) => (
        <li key={indexRow}>
          <ol>
            {row.map((playerSymbol, indexCol) => (
              <li key={indexCol}>
                <button
                  onClick={() => onSelectSquare(indexRow, indexCol)}
                  disabled={playerSymbol !== null}
                >
                  {playerSymbol}
                </button>
              </li>
            ))}
          </ol>
        </li>
      ))}
    </ol>
  );
}
