export function FormField({
  label,
  name,
  type = "text",
  required,
  error,
  defaultValue,
  maxLength,
  placeholder,
  children,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  error?: string;
  defaultValue?: string | number;
  maxLength?: number;
  placeholder?: string;
  children?: React.ReactNode;
}) {
  const id = `field-${name}`;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {children || (
        <input
          id={id}
          name={name}
          type={type}
          required={required}
          defaultValue={defaultValue ?? ""}
          maxLength={maxLength}
          placeholder={placeholder}
          className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-1 sm:text-sm ${
            error
              ? "border-red-300 focus:border-red-500 focus:ring-red-500"
              : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
          }`}
        />
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

export function TextAreaField({
  label,
  name,
  required,
  error,
  defaultValue,
  maxLength,
  rows = 4,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  defaultValue?: string;
  maxLength?: number;
  rows?: number;
}) {
  const id = `field-${name}`;

  return (
    <div className="space-y-1">
      <label htmlFor={id} className="block text-sm font-medium text-gray-700">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <textarea
        id={id}
        name={name}
        required={required}
        defaultValue={defaultValue ?? ""}
        maxLength={maxLength}
        rows={rows}
        className={`block w-full rounded-md border px-3 py-2 shadow-sm focus:outline-none focus:ring-1 sm:text-sm ${
          error
            ? "border-red-300 focus:border-red-500 focus:ring-red-500"
            : "border-gray-300 focus:border-blue-500 focus:ring-blue-500"
        }`}
      />
      {maxLength && (
        <p className="text-xs text-gray-500">{maxLength} characters max</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}
