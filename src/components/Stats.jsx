import {getPlayerName, getTeam} from "./constants";

function Stats({gamesPlayed, wins1, wins2, score1, score2, name1, name2, color1, color2}) {

    return (
        <section className="stats">
            <h3>סטטיסטיקה ({gamesPlayed} משחקים)</h3>
            <table>
                <thead>
                <tr>
                    <th>שחקן</th>
                    <th>ניצחונות</th>
                    <th>נקודות</th>
                </tr>
                </thead>
                <tbody>
                <tr>
                    <td><span className={"dot " + getTeam(color1)} style={{backgroundColor: color1}}></span> {getPlayerName(1, name1, name2)}</td>
                    <td>{wins1}</td>
                    <td>{score1}</td>
                </tr>
                <tr>
                    <td><span className={"dot " + getTeam(color2)} style={{backgroundColor: color2}}></span> {getPlayerName(2, name1, name2)}</td>
                    <td>{wins2}</td>
                    <td>{score2}</td>
                </tr>
                </tbody>
            </table>
        </section>
    );
}
export default Stats;
