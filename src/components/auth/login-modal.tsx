"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/providers/auth-provider";

export function LoginModal() {
  const { isLoginOpen, setLoginOpen, login } = useAuth();
  const [email, setEmail] = useState("demo@slaiacademy.com");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!login(email, password)) {
      setError("Invalid credentials. Use demo@slaiacademy.com / learnai");
      return;
    }
    setError("");
  };

  return (
    <Dialog open={isLoginOpen} onOpenChange={setLoginOpen}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Welcome back</DialogTitle>
          <DialogDescription>
            Sign in to track your progress across SL AI Academy courses.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <Input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-medium">
              Password
            </label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="learnai"
              required
            />
          </div>
          {error && (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          )}
          <Button type="submit" className="w-full">
            Sign in
          </Button>
          <p className="text-center text-xs text-[var(--muted-foreground)]">
            Demo: <code className="rounded bg-[var(--muted)] px-1">demo@slaiacademy.com</code> /{" "}
            <code className="rounded bg-[var(--muted)] px-1">learnai</code>
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export function LoginButton({ className }: { className?: string }) {
  const { user, setLoginOpen, logout } = useAuth();

  if (user) {
    return (
      <Button variant="ghost" size="sm" className={className} onClick={logout}>
        Sign out ({user.name})
      </Button>
    );
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      className={className}
      onClick={() => setLoginOpen(true)}
    >
      Log in
    </Button>
  );
}