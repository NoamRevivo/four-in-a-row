import {getColor, getTeam} from "./constants";

function Board({board, player, winner, winningCells, lastMove, color1, color2, onColumnClick}) {

    const isWinningCell = (row, col) => {
        for (let i = 0; i < winningCells.length; i++) {
            if (winningCells[i][0] === row && winningCells[i][1] === col) {
                return true;
            }
        }
        return false;
    }

    const renderBoard = () => {
        const columns = [];
        for (let j = 0; j < board[0].length; j++) {
            const cells = [];
            for (let i = 0; i < board.length; i++) {
                let token = null;
                if (board[i][j] !== 0) {
                    let tokenClass = "token";
                    const team = getTeam(getColor(board[i][j], color1, color2));
                    if (team !== "") {
                        tokenClass += " " + team;
                    }
                    if (lastMove !== null && lastMove.row === i && lastMove.col === j) {
                        tokenClass += " drop";
                    }
                    if (isWinningCell(i, j)) {
                        tokenClass += " win";
                    }
                    token = <div className={tokenClass} style={{backgroundColor: getColor(board[i][j], color1, color2), "--fall": i + 1}}></div>;
                }
                cells.push(
                    <div key={i} className="cell">
                        <div className="hole">{token}</div>
                    </div>
                );
            }
            columns.push(
                <div key={j} className={winner === null ? "column" : "column locked"} onClick={() => onColumnClick(j)}>
                    <div className={"preview " + getTeam(getColor(player, color1, color2))} style={{backgroundColor: getColor(player, color1, color2)}}></div>
                    {cells}
                </div>
            );
        }
        return columns;
    }

    return (
        <div className="board">
            {renderBoard()}
        </div>
    );
}
export default Board;
