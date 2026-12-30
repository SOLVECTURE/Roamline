export function SizeGuide({ product }) {
  const shoe = product.category === "Footwear",
    pant = product.id === "junction-pant";
  const data = shoe
    ? ["25", "26", "27", "28", "29"]
    : pant
      ? ["66–71", "72–77", "78–83", "84–89", "90–96"]
      : ["81–86", "89–94", "97–102", "104–109", "112–117"];
  return (
    <div className="panel guide">
      <p>
        {shoe
          ? "Measure from heel to longest toe while standing. Use the longer foot."
          : pant
            ? "Measure around your natural waist."
            : "Measure around the widest part of your chest. Size up for layering."}
      </p>
      <table>
        <thead>
          <tr>
            <th scope="col">{shoe ? "US size" : "Size"}</th>
            <th scope="col">
              {shoe ? "Foot length" : pant ? "Waist" : "Chest"} (cm)
            </th>
          </tr>
        </thead>
        <tbody>
          {product.sizes.map((s, i) => (
            <tr key={s}>
              <th scope="row">{s}</th>
              <td>{data[i]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
