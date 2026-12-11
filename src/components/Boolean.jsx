import { useCallback, useLayoutEffect, useRef } from "react";

// Reusable checkbox control, adapted from fracture's Boolean component. The
// tri-state (allowNull) and indeterminate behaviour are kept; the markup uses
// knotpad's `.number` / `.number-label` classes so it inherits the same styling
// as the other controls instead of fracture's own stylesheet.
export default function Boolean({ allowNull, name, label, value, onChange }) {
  const handleChange = useCallback(
    (e) => {
      const { checked } = e.target;
      let newValue;
      if (allowNull) {
        newValue = value === false ? true : value ? null : false;
      } else {
        newValue = checked;
      }
      onChange(name, newValue);
    },
    [allowNull, onChange, value],
  );

  const inputRef = useRef(null);

  useLayoutEffect(() => {
    if (allowNull && inputRef.current) {
      inputRef.current.indeterminate = value === null;
    }
  }, [value, allowNull]);

  return (
    <label className="boolean">
      <span className="boolean-label">{label}</span>
      <input
        type="checkbox"
        ref={inputRef}
        name={name}
        checked={value || false}
        onChange={handleChange}
      />
    </label>
  );
}
