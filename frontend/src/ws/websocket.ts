import ReconnectingWebSocket from "reconnecting-websocket";

export const ws = new ReconnectingWebSocket("ws://localhost:8000/ws");

export const subscribeToCSVUpdates = (callback: () => void) => {
    ws.onmessage = (event) => {
        if (event.data === "csv_list_updated") {
            callback();
        }
    };
};
