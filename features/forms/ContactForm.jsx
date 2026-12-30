"use client";
import { Field } from "@/components/ui/Field";
import { useRouter } from "next/navigation";
export function ContactForm() {
  const router = useRouter();
  function submit(event) {
    event.preventDefault();
    router.push("/contact/received");
  }
  return (
    <form onSubmit={submit}>
      <Field label="Email address" type="email" name="email" />
      <Field label="Order number (optional)" required={false} />
      <label className="field">
        How can we help?
        <textarea required rows="6" />
      </label>
      <button className="button full">Send message</button>
    </form>
  );
}
