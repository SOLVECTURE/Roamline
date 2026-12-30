const autocomplete = {
  email: "email",
  name: "name",
  street: "street-address",
  state: "address-level1",
  city: "address-level2",
  zip: "postal-code",
  Password: "current-password",
};
export function Field({
  label,
  type = "text",
  required = true,
  defaultValue,
  name = label,
  autoComplete = autocomplete[name],
}) {
  return (
    <label className="field">
      {label}
      <input
        {...{ name, type, required, defaultValue, autoComplete }}
        inputMode={name === "zip" ? "numeric" : undefined}
        pattern={
          name === "zip"
            ? "[0-9]{5}(-[0-9]{4})?"
            : type === "text" && required
              ? ".*\\S.*"
              : undefined
        }
        title={name === "zip" ? "Enter a US ZIP code" : undefined}
        minLength={type === "password" ? 12 : undefined}
      />
    </label>
  );
}
