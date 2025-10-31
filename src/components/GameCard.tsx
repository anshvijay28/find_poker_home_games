import React from "react";

export type Game = {
  id: string;
  title: string;
  location: string;
  date: string;
  seatsWanted: number;
  seatsOpen: number;
  stakes: string;
  level: "Doesn’t know the rules" | "Beginner" | "Medium" | "Advanced";
};

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col">
      <span className="text-xs text-zinc-600">{label}</span>
      <span className="font-medium text-black">{value}</span>
    </div>
  );
}

export function GameCard({ game }: { game: Game }) {
  const filled = game.seatsWanted - game.seatsOpen;
  const fillPct = Math.min(100, Math.max(0, Math.round((filled / game.seatsWanted) * 100)));
  return (
    <div className="rounded-2xl border border-felt/25 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-black">{game.title}</h3>
          <p className="mt-0.5 text-sm text-zinc-700">{game.location} • {game.date}</p>
        </div>
        <span className="inline-flex items-center rounded-full bg-felt/15 px-2.5 py-1 text-xs font-medium text-felt ring-1 ring-inset ring-felt/30">
          {game.level}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <Stat label="Stakes" value={game.stakes} />
        <Stat label="Table size" value={`${game.seatsWanted} players`} />
        <Stat label="Open seats" value={`${game.seatsOpen}`} />
      </div>

      <div className="mt-4">
        <div className="h-2 w-full overflow-hidden rounded-full bg-zinc-100">
          <div className="h-full bg-felt" style={{ width: `${fillPct}%` }} />
        </div>
        <p className="mt-1 text-xs text-zinc-600">{filled}/{game.seatsWanted} seats filled</p>
      </div>

      <div className="mt-5 flex items-center justify-end gap-3">
        <button className="rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm font-medium text-black hover:bg-zinc-50 focus:outline-none focus:ring-2 focus:ring-felt/40">
          Details
        </button>
        <button className="rounded-lg bg-felt px-3 py-2 text-sm font-medium text-white shadow-sm transition hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-felt/40">
          Request seat
        </button>
      </div>
    </div>
  );
}


