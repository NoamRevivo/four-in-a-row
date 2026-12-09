import {colorsList, MIN_SIZE, MAX_SIZE, getTeam} from "./constants";

function Settings({rows, cols, name1, name2, color1, color2, setRows, setCols, setName1, setName2, setColor1, setColor2, onStart}) {

    const renderColorOptions = (otherColor) => {
        const options = [];
        for (let i = 0; i < colorsList.length; i++) {
            options.push(
                <option key={i} value={colorsList[i].value} disabled={colorsList[i].value === otherColor}>
                    {colorsList[i].name}
                </option>
            );
        }
        return options;
    }

    return (
        <section className="settings">
            <h2>הגדרות משחק</h2>

            <div className="settings-row">
                <label>
                    שם שחקן 1:
                    <input type="text" placeholder="שחקן 1" maxLength={12} value={name1}
                           onChange={(e) => setName1(e.target.value)}/>
                </label>
                <label>
                    שם שחקן 2:
                    <input type="text" placeholder="שחקן 2" maxLength={12} value={name2}
                           onChange={(e) => setName2(e.target.value)}/>
                </label>
            </div>

            <div className="settings-row">
                <label>
                    מספר שורות:
                    <input type="number" min={MIN_SIZE} max={MAX_SIZE} value={rows}
                           onChange={(e) => setRows(Number(e.target.value))}/>
                </label>
                <label>
                    מספר עמודות:
                    <input type="number" min={MIN_SIZE} max={MAX_SIZE} value={cols}
                           onChange={(e) => setCols(Number(e.target.value))}/>
                </label>
            </div>

            <div className="settings-row">
                <label>
                    <span className={"dot " + getTeam(color1)} style={{backgroundColor: color1}}></span>
                    צבע שחקן 1:
                    <select value={color1} onChange={(e) => setColor1(e.target.value)}>
                        {renderColorOptions(color2)}
                    </select>
                </label>
                <label>
                    <span className={"dot " + getTeam(color2)} style={{backgroundColor: color2}}></span>
                    צבע שחקן 2:
                    <select value={color2} onChange={(e) => setColor2(e.target.value)}>
                        {renderColorOptions(color1)}
                    </select>
                </label>
            </div>

            <button className="main-button" onClick={onStart}>התחל משחק</button>
        </section>
    );
}
export default Settings;