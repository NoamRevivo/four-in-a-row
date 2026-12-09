import {TURN_TIME, getPlayerName, getColor, getColorName, getTeam} from "./constants";

function Status({player, winner, timeLeft, message, name1, name2, color1, color2}) {

    return (
        <div className="status">
            {winner === null &&
                <>
                    <h2>
                        <span className={"dot big " + getTeam(getColor(player, color1, color2))} style={{backgroundColor: getColor(player, color1, color2)}}></span>
                        התור של {getPlayerName(player, name1, name2)} ({getColorName(getColor(player, color1, color2))})
                    </h2>
                    <div className="timer">
                        <div className="timer-bar"
                             style={{width: (timeLeft / TURN_TIME * 100) + "%", backgroundColor: getColor(player, color1, color2)}}></div>
                    </div>
                    <p className={timeLeft <= 3 ? "time-text hurry" : "time-text"}>נשארו {timeLeft} שניות</p>
                </>
            }
            {winner === "draw" && <h2>תיקו! הלוח התמלא ואין מנצח</h2>}
            {winner !== null && winner !== "draw" &&
                <h2 className="winner-text">
                    <span className={"dot big " + getTeam(getColor(winner, color1, color2))} style={{backgroundColor: getColor(winner, color1, color2)}}></span>
                    המנצח/ת: {getPlayerName(winner, name1, name2)}
                </h2>
            }
            {message !== "" && <p className="message">{message}</p>}
        </div>
    );
}
export default Status;
