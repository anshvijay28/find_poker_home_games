"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";
import { Select as CustomSelect } from "@/components/ui/Select";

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

type SkillLevelOption =
    | "Doesn’t know the rules"
    | "Beginner"
    | "Medium"
    | "Advanced";

// using shared CustomSelect component

export default function SignupPage() {
    const [firstName, setFirstName] = useState("");
    const [lastName, setLastName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [stakes, setStakes] = useState<StakesOption | "">("");
    const [skill, setSkill] = useState<SkillLevelOption | "">("");
    const [location, setLocation] = useState("");
    const [hostInterested, setHostInterested] = useState(false);
    const [submitted, setSubmitted] = useState(false);

    const emailValid = useMemo(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), [email]);
    const passwordValid = useMemo(() => password.length >= 6, [password]);
    const passwordsMatch = useMemo(() => password === confirmPassword && confirmPassword.length > 0, [password, confirmPassword]);

    const requiredFilled =
        firstName.trim() &&
        lastName.trim() &&
        emailValid &&
        passwordValid &&
        passwordsMatch &&
        stakes &&
        skill;

    const isValid = Boolean(requiredFilled);

    function onSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        if (!isValid) return;
        const payload = {
            firstName: firstName.trim(),
            lastName: lastName.trim(),
            email: email.trim().toLowerCase(),
            phone: phone.trim() || undefined,
            password,
            stakes,
            skill,
            preferredLocation: location.trim() || undefined,
            hostInterested,
        };
        // For now, just log. Replace with API call later.
        // eslint-disable-next-line no-console
        console.log("Signup submit", payload);
        setSubmitted(true);
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-white py-6 sm:py-12">
            <Card className="w-full max-w-2xl p-8">
                <div className="mb-8 text-center">
                    <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-felt/15 ring-1 ring-felt/30" />
                    <h1 className="text-2xl font-semibold text-black">Create your account</h1>
                    <p className="mt-1 text-sm text-zinc-700">Find players and build your home game</p>
                </div>

                <form className="grid grid-cols-1 gap-4 sm:grid-cols-2" onSubmit={onSubmit}>
                    <Input id="firstName" label="First Name" value={firstName} onChange={(e) => setFirstName(e.target.value)} required placeholder="Jane" />

                    <Input id="lastName" label="Last Name" value={lastName} onChange={(e) => setLastName(e.target.value)} required placeholder="Doe" />

                    <div className="sm:col-span-2">
                        <Input id="email" label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required aria-invalid={email.length > 0 && !emailValid} placeholder="you@example.com" />
                    </div>

                    <Input id="phone" label="Phone Number (optional)" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(555) 555-5555" />

                    <div>
                        <label htmlFor="stakes" className="mb-1 block text-sm font-medium text-black">
                            Stakes they like to play
                        </label>
                        <CustomSelect
                            id="stakes"
                            value={stakes}
                            onChange={(v) => setStakes(v as StakesOption)}
                            placeholder="Select stakes"
                            options={([".01/.03", ".05/.10", ".10/.20", ".25/.50", "1/1", "1/2", "1/3", "2/5", "5/10"] as StakesOption[]).map((o) => ({ label: o, value: o }))}
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="skill" className="mb-1 block text-sm font-medium text-black">
                            Skill Level
                        </label>
                        <CustomSelect
                            id="skill"
                            value={skill}
                            onChange={(v) => setSkill(v as SkillLevelOption)}
                            placeholder="Select skill level"
                            options={(["Doesn’t know the rules", "Beginner", "Medium", "Advanced"] as SkillLevelOption[]).map((o) => ({ label: o, value: o }))}
                            required
                        />
                    </div>

                    <div className="sm:col-span-2">
                        <Input id="location" label="Preferred playing location (optional)" value={location} onChange={(e) => setLocation(e.target.value)} placeholder="City, neighborhood, or area" />
                    </div>

                    <div className="sm:col-span-2 flex items-center justify-between">
                        <Checkbox label="I’m also interested in hosting games" checked={hostInterested} onChange={(e) => setHostInterested(e.target.checked)} />
                    </div>

                    <div className="sm:col-span-2">
                        <Input id="password" label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required aria-invalid={password.length > 0 && !passwordValid} placeholder="••••••••" />
                        <p className="mt-1 text-xs text-zinc-600">Use at least 6 characters.</p>
                    </div>

                    <div className="sm:col-span-2">
                        <Input id="confirmPassword" label="Confirm Password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required aria-invalid={confirmPassword.length > 0 && !passwordsMatch} placeholder="••••••••" />
                    </div>

                    <div className="sm:col-span-2">
                        <Button type="submit" disabled={!isValid} className="mt-2" fullWidth>
                            Create account
                        </Button>
                    </div>
                </form>

                <p className="mt-6 text-center text-sm text-zinc-700">
                    Already have an account?{" "}
                    <Link href="/login" className="font-medium text-felt hover:underline">
                        Log in
                    </Link>
                </p>

                {submitted && (
                    <p className="mt-2 text-center text-sm text-felt">Thanks! Your signup info was logged.</p>
                )}
            </Card>
        </div>
    );
}


