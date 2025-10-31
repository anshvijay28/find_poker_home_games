"use client";
import React from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { GameCard, type Game as GameType } from "@/components/GameCard";

type Game = GameType;

const MOCK_GAMES: Game[] = [
    {
        id: "1",
        title: "Friday Night NLHE",
        location: "Square on Fifth",
        date: "Fri 7:00 PM",
        seatsWanted: 9,
        seatsOpen: 3,
        stakes: "1/2",
        level: "Medium",
    },
    {
        id: "2",
        title: "Deepstack Cash",
        location: "University House Midtown",
        date: "Sat 8:30 PM",
        seatsWanted: 8,
        seatsOpen: 2,
        stakes: "2/5",
        level: "Advanced",
    },
    {
        id: "3",
        title: "Casual Microstakes",
        location: "The Mark",
        date: "Thu 6:00 PM",
        seatsWanted: 6,
        seatsOpen: 4,
        stakes: ".05/.10",
        level: "Beginner",
    },
];

// GameCard moved to components

export default function HomeBrowse() {
    const [stakesFilter, setStakesFilter] = React.useState<string>("");
    const [levelFilter, setLevelFilter] = React.useState<string>("");
    const [availability, setAvailability] = React.useState<"all" | "open" | "full">("all");

    const filtered = MOCK_GAMES.filter((g) => {
        if (stakesFilter && g.stakes !== stakesFilter) return false;
        if (levelFilter && g.level !== levelFilter) return false;
        if (availability === "open" && g.seatsOpen <= 0) return false;
        if (availability === "full" && g.seatsOpen > 0) return false;
        return true;
    });
    return (
        <div className="min-h-screen bg-white">
            <Header />
            <div className="py-8 sm:py-12">
                <div className="mx-auto w-full max-w-5xl px-4 sm:px-6">
                    <div className="mb-4">
                        <h1 className="text-2xl font-semibold text-black">Find home games near you</h1>
                        <p className="mt-1 text-sm text-zinc-700">Browse games by table size, stakes, and skill level</p>
                    </div>
                    <div className="mb-6 rounded-2xl border border-felt/25 bg-white p-4 shadow-sm">
                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                            <div className="relative">
                                <label className="mb-1 block text-xs font-medium text-black">Stakes</label>
                                <select
                                    value={stakesFilter}
                                    onChange={(e) => setStakesFilter(e.target.value)}
                                    className="w-full appearance-none rounded-lg border border-zinc-200 bg-white px-3 py-2 pr-8 text-black outline-none ring-felt/30 focus:border-felt/50 focus:ring-2"
                                >
                                    <option value="">Any</option>
                                    {[".01/.03", ".05/.10", ".10/.20", ".25/.50", "1/1", "1/2", "1/3", "2/5", "5/10"].map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="text-zinc-500"><path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>
                            <div className="relative">
                                <label className="mb-1 block text-xs font-medium text-black">Level</label>
                                <select
                                    value={levelFilter}
                                    onChange={(e) => setLevelFilter(e.target.value)}
                                    className="w-full appearance-none rounded-lg border border-zinc-200 bg-white px-3 py-2 pr-8 text-black outline-none ring-felt/30 focus:border-felt/50 focus:ring-2"
                                >
                                    <option value="">Any</option>
                                    {["Doesn’t know the rules", "Beginner", "Medium", "Advanced"].map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                    ))}
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="text-zinc-500"><path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>
                            <div className="relative">
                                <label className="mb-1 block text-xs font-medium text-black">Availability</label>
                                <select
                                    value={availability}
                                    onChange={(e) => setAvailability(e.target.value as any)}
                                    className="w-full appearance-none rounded-lg border border-zinc-200 bg-white px-3 py-2 pr-8 text-black outline-none ring-felt/30 focus:border-felt/50 focus:ring-2"
                                >
                                    <option value="all">All</option>
                                    <option value="open">Only open seats</option>
                                    <option value="full">Full games</option>
                                </select>
                                <div className="pointer-events-none absolute inset-y-0 right-2 flex items-center">
                                    <svg width="14" height="14" viewBox="0 0 20 20" fill="none" className="text-zinc-500"><path d="M5 8l5 5 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {filtered.map((g) => (
                            <GameCard key={g.id} game={g} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}


