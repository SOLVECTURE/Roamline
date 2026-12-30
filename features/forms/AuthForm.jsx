"use client";
import Link from "next/link";

import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { useStore } from "@/features/store/StoreContext";

import { useRouter } from "next/navigation";
export function AuthForm({ section, title }) {
  const router = useRouter();
  const [message, setMessage] = useState(false);
  const {
    state: { profile },
    update,
  } = useStore();
  function submit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (section === "reset") {
      router.push("/auth/inbox");
      return;
    }
    if (section === "register") {
      update({ profile: { name: data.name, email: data.email } });
      router.push("/account");
      return;
    }
    if (profile.email === data.email) router.push("/account");
    else setMessage(true);
  }
  return (
    <form onSubmit={submit}>
      {section === "register" && <Field label="Full name" name="name" />}
      <Field label="Email address" type="email" name="email" />
      {section !== "reset" && (
        <Field
          label="Password (demo, 12+ characters)"
          name="Password"
          autoComplete={
            section === "register" ? "new-password" : "current-password"
          }
          type="password"
        />
      )}
      {!section && (
        <p>
          <Link href="/auth/reset">Forgot password?</Link>
        </p>
      )}
      <button className="button full">
        {section === "reset" ? "Send reset link" : title}
      </button>
      {message && <p role="status">Create a local demo profile first.</p>}
      <p>
        <Link href={section ? "/auth" : "/auth/register"}>
          {section ? "Return to sign in" : "Create account"}
        </Link>
      </p>
    </form>
  );
}
