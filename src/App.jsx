import React, { useEffect, useState } from 'react'
import ScoreBoard from './components/ScoreBoard';
import GameBoard from './components/GameBoard';
import { getAiMoveFromOpenRouter } from './utils/aiOpenRouter';
import { checkWinner } from './utils/winner';

const App = () => {

//state for the 3x3 board (9 cells)
const [board, setBoard] = useState(Array(9).fill(null));

//is it player turn?
const [isPlayerTurn, setIsPlayerTurn] = useState(true);

// who won? ("X", "O" or "Draw")
const [winner, setWinner] = useState(null);

//score tracking
const [score, setScore] = useState({X:0, O:0});

//when a player click a square
const handleClick = (i) => {

  if(!isPlayerTurn || board[i] || winner) return;

  const newBoard = [...board];
  newBoard[i] = "X";
  setBoard(newBoard);
  setIsPlayerTurn(false);
  
}

useEffect(() => {

  if(winner) return //prevent double scoring

  //check if someone has won
  const result = checkWinner(board);

  if(result?.winner){
    setWinner(result.winner);
    if(result?.winner === "X" || result.winner === "O"){
      setScore((prev) => ({
        ...prev,
        [result.winner]:prev[result.winner] + 1
      }))
      return;
    }
  }

  //if its AI's turn and game not over
  if(!isPlayerTurn && !winner) {
    const aiTurn = async () => {
      const move = await getAiMoveFromOpenRouter(board);
      
      if(move !== null && board[move] === null) {
        const newBoard = [...board];
        newBoard[move] = "O";
        setBoard(newBoard);
        setIsPlayerTurn(true);
      }
    }
    const timeOut = setTimeout(aiTurn, 600);
    return () => clearTimeout(timeOut);
    
  }
},[board, isPlayerTurn, winner])

const restartGame = () => {
  setBoard(Array(9).fill(null));
  setIsPlayerTurn(true);
  setWinner(null);
}


  return (
    <div className='min-h-screen bg-[#0F172A] text-cyan-300 flex flex-col items-center justify-center'>
      <h1 className='text-3xl font-bold mb-4'>TIC TAC TOE - AI</h1>

      <ScoreBoard score={score} />

      <GameBoard board={board} handleClick={handleClick} />

      {winner && (
        <div className='mt-4 text-2xl text-center font-bold'>
          {winner === "Draw" ? "Its a Draw" : `${winner} wins!`}
          <div className='mt-4 text-2xl'>
          <button onClick={restartGame} className='ml-4 px-4 py-2 font-medium text-blue-200 rounded hover:bg-[#334b55]'>
            Play Again!
          </button>
          </div>
        </div>
      )}

    </div>
  )
}

export default App
