export default function TextInput({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  error,
  placeholder,
  required = false,
  min,
  max,
}) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <fieldset className="flex flex-col gap-1 border-0 p-0 m-0">
      <label htmlFor={id} className="font-medium">
        {label}
        {required && <span aria-label="required"> *</span>}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        min={min}
        max={max}
        className="rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        required={required}
        aria-required={required}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={errorId}
        placeholder={placeholder}
      />
      {error && (
        <output id={errorId} className="text-sm text-red-600" role="alert" aria-live="assertive">
          {error}
        </output>
      )}
    </fieldset>
  );
}