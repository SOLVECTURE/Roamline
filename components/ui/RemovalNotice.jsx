export function RemovalNotice({ name, undo }) {
  return (
    <p role="status">
      {name} removed.{" "}
      <button className="text-button" onClick={undo}>
        Undo
      </button>
    </p>
  );
}
