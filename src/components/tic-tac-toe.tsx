"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { Award, RotateCw, Users } from "lucide-react";

const XIcon = ({ className }: { className?: string }) => (
  <svg
    className={cn("w-full h-full", className)}
    viewBox="0 0 100 100"
    stroke="currentColor"
    strokeWidth="10"
    strokeLinecap="round"
  >
    <line x1="20" y1="20" x2="80" y2="80" />
    <line x1="80" y1="20" x2="20" y2="80" />
  </svg>
);

const OIcon = ({ className }: { className?: string }) => (
  <svg
    className={cn("w-full h-full", className)}
    viewBox="0 0 100 100"
    stroke="currentColor"
    strokeWidth="10"
    fill="none"
  >
    <circle cx="50" cy="50" r="30" />
  </svg>
);

type Player = "X" | "O";
type SquareValue = Player | null;

function Square({
  value,
  onSquareClick,
  isWinning,
}: {
  value: SquareValue;
  onSquareClick: () => void;
  isWinning: boolean;
}) {
  return (
    <button
      onClick={onSquareClick}
      className={cn(
        "flex items-center justify-center w-24 h-24 rounded-lg shadow-sm transition-all duration-300 ease-in-out transform md:w-28 md:h-28",
        isWinning ? "bg-accent/30 scale-105" : "bg-primary/5 hover:bg-primary/10",
        value ? "cursor-not-allowed" : "cursor-pointer hover:scale-105"
      )}
      disabled={!!value}
      aria-label={`Square ${value ? `with value ${value}` : "empty"}`}
    >
      {value && (
        <div className="w-1/2 h-1/2 animate-in fade-in zoom-in-75 duration-300">
          {value === "X" ? (
            <XIcon className="text-primary" />
          ) : (
            <OIcon className="text-accent" />
          )}
        </div>
      )}
    </button>
  );
}

function calculateWinner(squares: SquareValue[]) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];
  for (let i = 0; i < lines.length; i++) {
    const [a, b, c] = lines[i];
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a] as Player, line: lines[i] };
    }
  }
  return null;
}

export default function TicTacToeGame() {
  const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");

  const winnerInfo = calculateWinner(board);
  const isDraw = !winnerInfo && board.every((square) => square !== null);

  const handleClick = (i: number) => {
    if (winnerInfo || board[i]) {
      return;
    }
    const nextBoard = board.slice();
    nextBoard[i] = currentPlayer;
    setBoard(nextBoard);
    setCurrentPlayer(currentPlayer === "X" ? "O" : "X");
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
  };

  const getStatusMessage = () => {
    if (winnerInfo) {
      return (
        <span className="flex items-center justify-center gap-2 text-primary">
          <Award className="text-yellow-400" /> Winner: Player {winnerInfo.winner}!
        </span>
      );
    }
    if (isDraw) {
      return "It's a draw!";
    }
    return (
      <span className="flex items-center justify-center gap-2">
        <Users /> Next Player: {currentPlayer}
      </span>
    );
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-background p-4 text-center font-body text-foreground">
      <div className="mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
        <h1 className="text-5xl font-bold text-primary font-headline md:text-6xl">
          Noughts and Crosses
        </h1>
        <p className="mt-2 text-muted-foreground">A classic game of strategy.</p>
      </div>

      <Card className="p-4 bg-card/50 backdrop-blur-sm border-primary/10 shadow-xl animate-in fade-in zoom-in-95 duration-1000 sm:p-6 lg:p-8">
        <CardContent className="p-0">
          <div className="mb-6 text-2xl font-semibold">{getStatusMessage()}</div>
          <div className="grid grid-cols-3 gap-3">
            {board.map((value, index) => (
              <Square
                key={index}
                value={value}
                onSquareClick={() => handleClick(index)}
                isWinning={winnerInfo?.line.includes(index) ?? false}
              />
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="mt-8">
        <Button
          onClick={handleReset}
          className="text-lg"
          size="lg"
          aria-label="Reset game"
        >
          <RotateCw className="mr-2 h-5 w-5" />
          Reset Game
        </Button>
      </div>
    </main>
  );
}
