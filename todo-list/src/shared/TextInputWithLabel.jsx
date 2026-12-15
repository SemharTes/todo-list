function TextInputWithLabel({
  elementId,
  labelText,
  onChange,
  ref,
  value,
  maxLength,
}) {
  return (
    <>
      <label htmlFor={elementId} className="label">
        {labelText}
      </label>
      <input
        className="input"
        type="text"
        id={elementId}
        ref={ref}
        value={value}
        onChange={onChange}
        maxLength={maxLength}
      />
    </>
  );
}

export default TextInputWithLabel;
