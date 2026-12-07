import {useState, useEffect} from "react";
import "./FourInRow.css";
import Features from "./Features";
import Stats from "./Stats";
import Settings from "./Settings";
import Status from "./Status";
import Board from "./Board";
import {colorsList, TURN_TIME, MIN_SIZE, MAX_SIZE, DEFAULT_ROWS, DEFAULT_COLS, WIN_COUNT, getPlayerName} from "./constants";

function FourInRow() {

    const createBoard = (rowsCount, colsCount) => {
        const tempBoard = [];
        for (let i = 0; i < rowsCount; i++) {
            const row = [];
            for (let j = 0; j < colsCount; j++) {
                row.push(0);
            }
            tempBoard.push(row);
        }
        return tempBoard;
    }
    const [gameNumber, setGameNumber] = useState(0);
    const [gameStarted, setGameStarted] = useState(false);
    const [rows, setRows] = useState(DEFAULT_ROWS);
    const [cols, setCols] = useState(DEFAULT_COLS);
    const [name1, setName1] = useState("");
    const [name2, setName2] = useState("");
    const [color1, setColor1] = useState(colorsList[0].value);
    const [color2, setColor2] = useState(colorsList[1].value);

    const [board, setBoard] = useState(() => createBoard(DEFAULT_ROWS, DEFAULT_COLS));
    const [player, setPlayer] = useState(1);
    const [winner, setWinner] = useState(null);
    const [winningCells, setWinningCells] = useState([]);
    const [lastMove, setLastMove] = useState(null);
    const [timeLeft, setTimeLeft] = useState(TURN_TIME);
    const [message, setMessage] = useState("");

    const [score1, setScore1] = useState(0);
    const [score2, setScore2] = useState(0);
    const [wins1, setWins1] = useState(0);
    const [wins2, setWins2] = useState(0);
    const [gamesPlayed, setGamesPlayed] = useState(0);

    useEffect(() => {
        if (!gameStarted || winner !== null) {
            return;
        }
        const timer = setTimeout(() => {
            if (timeLeft === 1) {
                setMessage("נגמר הזמן של " + getPlayerName(player, name1, name2) + ", עכשיו התור של " + getPlayerName(player === 1 ? 2 : 1, name1, name2));
                setPlayer(player === 1 ? 2 : 1);
                setTimeLeft(TURN_TIME);
            } else {
                setTimeLeft(timeLeft - 1);
            }
        }, 1000);
        return () => clearTimeout(timer);
    }, [timeLeft, player, gameStarted, winner, name1, name2, gameNumber]);

    const clearGame = (newBoard) => {
        setBoard(newBoard);
        setPlayer(1);
        setWinner(null);
        setWinningCells([]);
        setLastMove(null);
        setTimeLeft(TURN_TIME);
        setMessage("");
        setGameNumber(gameNumber + 1);
    }

    const startGame = () => {
        if (rows < MIN_SIZE || rows > MAX_SIZE || cols < MIN_SIZE || cols > MAX_SIZE
            || !Number.isInteger(rows) || !Number.isInteger(cols)) {
            alert("גודל הלוח צריך להיות מספר שלם בין " + MIN_SIZE + " ל-" + MAX_SIZE);
            return;
        }
        if (color1 === color2) {
            alert("שני השחקנים לא יכולים לבחור אותו צבע");
            return;
        }
        clearGame(createBoard(rows, cols));
        setGameStarted(true);
    }

    const newGame = () => {
        clearGame(createBoard(board.length, board[0].length));
    }

    const backToSettings = () => {
        setGameStarted(false);
    }

    const checkWin = (b, p) => {
        const directions = [[0, 1], [1, 0], [1, 1], [1, -1]];

        for (let r = 0; r < b.length; r++) {
            for (let c = 0; c < b[0].length; c++) {
                if (b[r][c] === p) {
                    for (let d = 0; d < directions.length; d++) {
                        const dRow = directions[d][0];
                        const dCol = directions[d][1];
                        const cells = [];

                        for (let step = 0; step < WIN_COUNT; step++) {
                            const currRow = r + dRow * step;
                            const currCol = c + dCol * step;
                            if (currRow >= 0 && currRow < b.length && currCol >= 0 && currCol < b[0].length && b[currRow][currCol] === p) {
                                cells.push([currRow, currCol]);
                            } else {
                                break;
                            }
                        }

                        if (cells.length === WIN_COUNT) {
                            return cells;
                        }
                    }
                }
            }
        }
        return null;
    }

    const isFull = (b) => {
        for (let j = 0; j < b[0].length; j++) {
            if (b[0][j] === 0) {
                return false;
            }
        }
        return true;
    }

    const addPoints = (b, result) => {
        let count1 = 0;
        let count2 = 0;
        for (let i = 0; i < b.length; i++) {
            for (let j = 0; j < b[0].length; j++) {
                if (b[i][j] === 1) {
                    count1++;
                } else if (b[i][j] === 2) {
                    count2++;
                }
            }
        }
        setScore1(score1 + count1);
        setScore2(score2 + count2);
        if (result === 1) {
            setWins1(wins1 + 1);
        } else if (result === 2) {
            setWins2(wins2 + 1);
        }
        setGamesPlayed(gamesPlayed + 1);
        setMessage("נקודות: " + getPlayerName(1, name1, name2) + " " + count1 + ", " + getPlayerName(2, name1, name2) + " " + count2);
    }

    const handleColumnClick = (col) => {
        if (winner !== null) {
            return;
        }

        let row = -1;
        for (let i = board.length - 1; i >= 0; i--) {
            if (board[i][col] === 0) {
                row = i;
                break;
            }
        }
        if (row === -1) {
            setMessage("העמודה הזאת מלאה, בחר עמודה אחרת");
            return;
        }

        const newBoard = [];
        for (let i = 0; i < board.length; i++) {
            const newRow = [];
            for (let j = 0; j < board[0].length; j++) {
                newRow.push(board[i][j]);
            }
            newBoard.push(newRow);
        }
        newBoard[row][col] = player;

        setBoard(newBoard);
        setLastMove({row: row, col: col});
        setMessage("");

        const cells = checkWin(newBoard, player);
        if (cells !== null) {
            setWinner(player);
            setWinningCells(cells);
            addPoints(newBoard, player);
        } else if (isFull(newBoard)) {
            setWinner("draw");
            addPoints(newBoard, "draw");
        } else {
            setPlayer(player === 1 ? 2 : 1);
            setTimeLeft(TURN_TIME);
        }
    }

    if (!gameStarted) {
        return (
            <main className="game">
                <h1>4 בשורה</h1>
                <Features/>

                <Settings rows={rows} cols={cols} name1={name1} name2={name2} color1={color1} color2={color2}
                          setRows={setRows} setCols={setCols} setName1={setName1} setName2={setName2}
                          setColor1={setColor1} setColor2={setColor2} onStart={startGame}/>

                {gamesPlayed > 0 &&
                    <Stats gamesPlayed={gamesPlayed} wins1={wins1} wins2={wins2}
                           score1={score1} score2={score2} name1={name1} name2={name2}
                           color1={color1} color2={color2}/>
                }
            </main>
        );
    }

    return (
        <main className="game">
            <h1>4 בשורה</h1>
            <Features/>

            <Status player={player} winner={winner} timeLeft={timeLeft}
                    message={message} name1={name1} name2={name2} color1={color1} color2={color2}/>

            <Board board={board} player={player} winner={winner}
                   winningCells={winningCells} lastMove={lastMove}
                   color1={color1} color2={color2} onColumnClick={handleColumnClick}/>

            <div className="buttons">
                <button className="main-button" onClick={newGame}>משחק חדש</button>
                <button className="second-button" onClick={backToSettings}>חזרה להגדרות</button>
            </div>

            <Stats gamesPlayed={gamesPlayed} wins1={wins1} wins2={wins2}
                   score1={score1} score2={score2} name1={name1} name2={name2}
                   color1={color1} color2={color2}/>
        </main>
    );
}
export default FourInRow;