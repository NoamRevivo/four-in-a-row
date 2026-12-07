export const MIN_SIZE = 4;
export const MAX_SIZE = 10;
export const DEFAULT_ROWS = 6;
export const DEFAULT_COLS = 7;
export const WIN_COUNT = 4;
export const TURN_TIME = 10;

export const colorsList = [
    {name: "אדום", value: "#e63946"},
    {name: "צהוב", value: "#ffd60a"},
    {name: "ירוק", value: "#2ec4b6"},
    {name: "כחול", value: "#3a86ff"},
    {name: "סגול", value: "#9d4edd"},
    {name: "כתום", value: "#fb8500"},
    {name: "ורוד", value: "#ff70a6"}
];

export const getPlayerName = (player, name1, name2) => {
    if (player === 1) {
        if (name1.trim() !== "") {
            return name1.trim();
        }
        return "שחקן 1";
    }
    if (name2.trim() !== "") {
        return name2.trim();
    }
    return "שחקן 2";
};

export const getColor = (player, color1, color2) => {
    if (player === 1) {
        return color1;
    }
    return color2;
};

export const getColorName = (colorValue) => {
    for (let i = 0; i < colorsList.length; i++) {
        if (colorsList[i].value === colorValue) {
            return colorsList[i].name;
        }
    }
    return colorValue;
};