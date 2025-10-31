"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { Select } from "@/components/ui/Select";

type StakesOption =
    | ".01/.03"
    | ".05/.10"
    | ".10/.20"
    | ".25/.50"
    | "1/1"
    | "1/2"
    | "1/3"
    | "2/5"
    | "5/10";

type SkillLevelOption = "Doesn’t know the rules" | "Beginner" | "Medium" | "Advanced";

export default function CreateGamePage() {
    const [title, setTitle] = useState("");
    const [location, setLocation] = useState("");
    const [dateTime, setDateTime] = useState("");
    const [stakes, setStakes] = useState<StakesOption | "">("");
    const [level, setLevel] = useState<SkillLevelOption | "">("");
    const [tableSize, setTableSize] = useState<number | "">("");
    const [allowWaitlist, setAllowWaitlist] = useState(false);
    const [notes, setNotes] = useState("");
    const [submitted, setSubmitted] = useState(false);

    const isValid = useMemo(() => {
        const titleOk = title.trim().length > 0;
        const locOk = location.trim().length > 0;
        const dtOk = dateTime.trim().length > 0;
        const stakesOk = Boolean(stakes);
        const levelOk = Boolean(level);
        const sizeOk = typeof tableSize === "number" && tableSize >= 2 && tableSize <= 10;
        return titleOk && locOk && dtOk && stakesOk && levelOk && sizeOk;
    }, [title, location, dateTime, stakes, level, tableSize]);

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!isValid) return;
        const payload = {
            title: title.trim(),
            location: location.trim(),
            dateTime,
            stakes,
            level,
            tableSize,
            allowWaitlist,
            notes: notes.trim() || undefined,
        };
        // eslint-disable-next-line no-console
        console.log("Create game submit", payload);
        setSubmitted(true);
    }

    return (
        <div className="min-h-screen bg-white py-8 sm:py-12">
            <div className="mx-auto w-full max-w-3xl px-4 sm:px-6">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h1 className="text-2xl font-semibold text-black">Create a home game</h1>
                        <p className="mt-1 text-sm text-zinc-700">Share details so players can request a seat</p>
                    </div>
                    <Link href="/home" className="text-sm text-felt hover:underline">Back to browse</Link>
                </div>

                <Card className="p-6">
                    <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
                        <div className="sm:col-span-2">
                            <Input id="title" label="Game title" value={title} onChange={(e) => setTitle(e.target.value)} required placeholder="Friday Night NLHE" />
                        </div>

                        <div className="sm:col-span-2">
                            <Input id="location" label="Location" value={location} onChange={(e) => setLocation(e.target.value)} required placeholder="Neighborhood, building, or area" />
                        </div>

                        <Input id="dateTime" label="Date & time" type="datetime-local" value={dateTime} onChange={(e) => setDateTime(e.target.value)} required />

                        <Select id="stakes" label="Stakes" value={stakes} onChange={(v) => setStakes(v as StakesOption)} required placeholder="Select stakes" options={([".01/.03", ".05/.10", ".10/.20", ".25/.50", "1/1", "1/2", "1/3", "2/5", "5/10"] as StakesOption[]).map((s) => ({ label: s, value: s }))} />

                        <Select id="level" label="Level of play" value={level} onChange={(v) => setLevel(v as SkillLevelOption)} required placeholder="Select level" options={(["Doesn’t know the rules", "Beginner", "Medium", "Advanced"] as SkillLevelOption[]).map((s) => ({ label: s, value: s }))} />

                        <Input id="tableSize" label="Desired table size" type="number" min={2} max={10} value={tableSize} onChange={(e) => setTableSize(e.target.value === "" ? "" : Number(e.target.value))} required placeholder="9" />

                        <div className="sm:col-span-2 flex items-center justify-between">
                            <Checkbox label="Allow waitlist" checked={allowWaitlist} onChange={(e) => setAllowWaitlist(e.target.checked)} />
                        </div>

                        <div className="sm:col-span-2">
                            <label htmlFor="notes" className="mb-1 block text-sm font-medium text-black">Notes (optional)</label>
                            <textarea
                                id="notes"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                rows={3}
                                className="w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-black outline-none ring-felt/30 focus:ring-2"
                                placeholder="Add any house rules or details players should know"
                            />
                        </div>

                        <div className="sm:col-span-2">
                            <Button type="submit" disabled={!isValid} className="mt-2" fullWidth>
                                Create game
                            </Button>
                        </div>
                    </form>

                    {submitted && (
                        <p className="mt-3 text-center text-sm text-felt">Thanks! Your game was logged in the console.</p>
                    )}
                </Card>
            </div>
        </div>
    );
}



