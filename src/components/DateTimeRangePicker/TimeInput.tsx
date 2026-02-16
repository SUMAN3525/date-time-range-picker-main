type TimeInputProps = {
  label: string;
  value?: string; // HH:mm
  onChange: (value: string) => void;
  error?: string;
};

export function TimeInput({
  label,
  value,
  onChange,
  error,
}: TimeInputProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    onChange(e.target.value);
  }

  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-neutral-300">
        {label}
      </label>

      <input
        type="time"
        value={value ?? ""}
        onChange={handleChange}
        className={`rounded bg-neutral-700 px-2 py-1 text-sm text-white
          focus:outline-none focus:ring-2
          ${error ? "focus:ring-red-500" : "focus:ring-blue-500"}
        `}
      />

      {error && (
        <span className="text-xs text-red-400">
          {error}
        </span>
      )}
    </div>
  );
}
