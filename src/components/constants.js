export const colorsList = [
    {name: "אדום", value: "#e63946"},
    {name: "צהוב", value: "#ffd60a"},
    {name: "ירוק", value: "#2ec4b6"},
    {name: "כחול", value: "#3a86ff"},
    {name: "סגול", value: "#9d4edd"},
    {name: "כתום", value: "#fb8500"},
    {name: "ורוד", value: "#ff70a6"}
];

export const TURN_TIME = 10;
export const MIN_SIZE = 4;
export const MAX_SIZE = 10;

export const getColor = (p, color1, color2) => {
    if (p === 1) {
        return color1;
    }
    return color2;
}

// אם לא הוקלד שם (או רק רווחים) מציגים "שחקן 1" / "שחקן 2"
export const getPlayerName = (p, name1, name2) => {
    if (p === 1) {
        if (name1.trim() !== "") {
            return name1.trim();
        }
        return "שחקן 1";
    }
    if (name2.trim() !== "") {
        return name2.trim();
    }
    return "שחקן 2";
}
