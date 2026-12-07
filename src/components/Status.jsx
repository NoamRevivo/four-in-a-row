import {colorsList, TURN_TIME, getPlayerName} from "./constants";

function Status({player, winner, timeLeft, message, name1, name2, color1, color2}) {

    const getColor = (p) => {
        if (p === 1) {
            return color1;
        }
        return color2;
    }


    const getColorName = (value) => {
        for (let i = 0; i < colorsList.length; i++) {
            if (colorsList[i].value === value) {
                return colorsList[i].name;
            }
        }
        return "";
    }

    return (
        <div className="status">
            {winner === null &&
                <>
                    <h2>
                        <span className="dot big" style={{backgroundColor: getColor(player)}}></span>
                        התור של {getPlayerName(player, name1, name2)} ({getColorName(getColor(player))})
                    </h2>
                    <div className="timer">
                        <div className="timer-bar"
                             style={{width: (timeLeft / TURN_TIME * 100) + "%", backgroundColor: getColor(player)}}></div>
                    </div>
                    <p className={timeLeft <= 3 ? "time-text hurry" : "time-text"}>נשארו {timeLeft} שניות</p>
                </>
            }
            {winner === "draw" && <h2>תיקו! הלוח התמלא ואין מנצח</h2>}
            {winner !== null && winner !== "draw" &&
                <h2 className="winner-text">
                    <span className="dot big" style={{backgroundColor: getColor(winner)}}></span>
                    {getPlayerName(winner, name1, name2)} ניצח!
                </h2>
            }
            {message !== "" && <p className="message">{message}</p>}
        </div>
    );
}
export default Status;