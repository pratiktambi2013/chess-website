import { PlayerColor } from "./chess";

export interface ClientToServerEvents {
  "move:make": (data: { gameId: string; move: string }) => void;
  "game:join": (data: { gameId: string }) => void;
  "game:spectate": (data: { gameId: string }) => void;
}

export interface ServerToClientEvents {
  "move:confirmed": (data: { gameId: string; move: string; fen: string }) => void;
  "move:rejected": (data: { gameId: string; reason: string }) => void;
  "game:started": (data: { gameId: string; players: { white: string; black: string } }) => void;
  "game:ended": (data: { gameId: string; winner: PlayerColor | "draw"; reason: string }) => void;
}

export interface InterServerEvents {
  ping: () => void;
}

export interface SocketData {
  userId: string;
}
