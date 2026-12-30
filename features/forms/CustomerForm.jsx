import { ContactForm } from "./ContactForm";
import { AuthForm } from "./AuthForm";

const titles = {
  register: "Create account",
  reset: "Reset password",
  inbox: "Check your inbox",
};
export function CustomerForm({ page, section }) {
  const contact = page === "contact";
  const title = contact
    ? section
      ? "Message received"
      : "Contact us"
    : titles[section] || "Sign in";
  return (
    <main className="wrap narrow">
      <h1>{title}</h1>
      <p>Portfolio demo. Use fictional information only. No emails are sent.</p>
      {section === "inbox" ? (
        <p>Password reset preview.</p>
      ) : section === "received" ? (
        <p>Your demo support request has been submitted.</p>
      ) : contact ? (
        <ContactForm />
      ) : (
        <AuthForm {...{ section, title }} />
      )}
    </main>
  );
}
