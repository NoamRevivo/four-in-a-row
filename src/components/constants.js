export const MIN_SIZE = 4;
export const MAX_SIZE = 10;
export const DEFAULT_ROWS = 6;
export const DEFAULT_COLS = 7;
export const WIN_COUNT = 4;
export const TURN_TIME = 10;

export const colorsList = [
    {name: "הפועל באר שבע - אדום", value: "#e63946", team: "hbs"},
    {name: "מכבי תל אביב - צהוב", value: "#ffd60a", team: "mta"},
    {name: "ברצלונה - כחול", value: "#3a86ff", team: "fcb"},
    {name: "ריאל מדריד - לבן", value: "#ffffff", team: "rma"},
    {name: "ירוק", value: "#2ec4b6", team: ""},
    {name: "סגול", value: "#9d4edd", team: ""},
    {name: "כתום", value: "#fb8500", team: ""},
    {name: "ורוד", value: "#ff70a6", team: ""}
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

export const getTeam = (colorValue) => {
    for (let i = 0; i < colorsList.length; i++) {
        if (colorsList[i].value === colorValue) {
            return colorsList[i].team;
        }
    }
    return "";
};