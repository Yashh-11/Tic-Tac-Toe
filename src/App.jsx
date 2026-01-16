
import { useState } from "react"
import GameBoard from "./components/GameBoard.jsx"
import Player from "./components/Player.jsx"
import Log from "./components/Log.jsx";
import GameOver from "./components/GameOver.jsx";
import { WINNING_COMBINATIONS } from "./winning-combinations.js";

const intialgameboard = [
  [null, null, null],
  [null, null, null],
  [null, null, null],
];

function deriveActivePlayer(gameTurns) {
  let curPlayer = 'X';
  if (gameTurns.length > 0 && gameTurns[0].player === 'X') {
    curPlayer = 'O';
  }
  return curPlayer;
}

function App() {
  const [gameTurns, setGameTurns] = useState([]);
  const [players,setPlayers] = useState({
    'X' : 'Player 1',
    'O' : 'Player 2'
  })
  // const [activePlayer, setActivePlayer] = useState('X');
  // const [hasWinner,setHasWinner] = useState(false);

  const activePlayer = deriveActivePlayer(gameTurns)

  let gameBoard = [...intialgameboard.map(array => [...array])];

  for (const turn of gameTurns) {
    const { square, player } = turn;
    const { row, col } = square;

    gameBoard[row][col] = player;
  }

  let winner;
  
  for (const combination of WINNING_COMBINATIONS) {
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];

    if (firstSquareSymbol && firstSquareSymbol === secondSquareSymbol && firstSquareSymbol === thirdSquareSymbol) {
      winner = players[firstSquareSymbol];
    }
  }

  const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectSqaure(rowIndex, colIndex) {
    // setActivePlayer((curActivePlayer) => curActivePlayer === 'X' ? 'O' : 'X')
    setGameTurns((prevTurns) => {


      const curPlayer = deriveActivePlayer(prevTurns)
      const updatedTurns = [{ square: { row: rowIndex, col: colIndex }, player: curPlayer }, ...prevTurns];
      return updatedTurns;
    })
  }

  function handleRematch(){
    setGameTurns([]);
  }

  function handlePlayerName(symbol,newName){
    setPlayers(prevPlayers => {
      return {...prevPlayers,
        [symbol] : newName
      }
    })
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player intialName="Player 1" symbol="X" isActive={activePlayer === 'X'} onChangeName = {handlePlayerName}/>
          <Player intialName="Player 2" symbol="O" isActive={activePlayer === 'O'} onChangeName = {handlePlayerName} />
        </ol>
        {(winner || hasDraw) && <GameOver winner = {winner} onRematch={handleRematch}/> }
        <GameBoard onSelectSquare={handleSelectSqaure} board={gameBoard} />
      </div>
      <Log turns={gameTurns} />
    </main>
  )
}

export default App
