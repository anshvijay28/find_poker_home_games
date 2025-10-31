import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { Checkbox } from "@/components/ui/Checkbox";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-white">
            <Card className="w-full max-w-md p-8">
                <div className="mb-8 text-center">
                    <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-felt/15 ring-1 ring-felt/30" />
                    <h1 className="text-2xl font-semibold text-black">Welcome back</h1>
                    <p className="mt-1 text-sm text-zinc-700">Sign in to start playing poker</p>
                </div>

                <form className="space-y-4">
                    <Input id="email" label="Email" type="email" autoComplete="email" required placeholder="you@example.com" />

                    <Input id="password" label="Password" type="password" autoComplete="current-password" required placeholder="••••••••" />

                    <div className="flex items-center justify-between">
                        <Checkbox label="Remember me" />
                        <Link href="#" className="text-sm font-medium text-felt hover:underline">
                            Forgot password?
                        </Link>
                    </div>

                    <Button type="submit" className="mt-2" fullWidth>
                        Sign in
                    </Button>
                </form>

                <p className="mt-6 text-center text-sm text-zinc-700">
                    New here?{" "}
                    <Link href="/signup" className="font-medium text-felt hover:underline">
                        Create an account
                    </Link>
                </p>
            </Card>
        </div>
    );
}


