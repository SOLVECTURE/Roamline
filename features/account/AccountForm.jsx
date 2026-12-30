import { useState } from "react";
import { Field } from "@/components/ui/Field";
import { useStore } from "@/features/store/StoreContext";

const profileFields = [
  ["Full name", "name"],
  ["Email address", "email"],
];
const addressFields = [
  ["Full name", "name"],
  ["Street address", "street"],
  ["City", "city"],
  ["State", "state"],
  ["ZIP code", "zip"],
];

export function AccountForm({ profile }) {
  const [status, setStatus] = useState("");
  const { state, update } = useStore();
  const key = profile ? "profile" : "address";
  function save(event) {
    event.preventDefault();
    update({ [key]: Object.fromEntries(new FormData(event.currentTarget)) });
    setStatus("Saved.");
  }
  return (
    <form className="narrow" onSubmit={save}>
      {(profile ? profileFields : addressFields).map(([label, name]) => (
        <Field
          key={name}
          {...{ label, name }}
          type={name === "email" ? "email" : "text"}
          defaultValue={state[key][name]}
        />
      ))}
      <button className="button">Save changes</button>
      {status && <p role="status">{status}</p>}
    </form>
  );
}
