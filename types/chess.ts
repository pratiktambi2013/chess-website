export enum GameMode {
  AI = "AI",
  LOCAL = "LOCAL",
  ONLINE = "ONLINE",
}

export enum GameStatus {
  PLAYING = "PLAYING",
  CHECK = "CHECK",
  CHECKMATE = "CHECKMATE",
  STALEMATE = "STALEMATE",
  DRAW = "DRAW",
}

export type PlayerColor = "white" | "black";
