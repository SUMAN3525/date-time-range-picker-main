type TimezoneSelectProps = {
  value: string;
  onChange: (tz: string) => void;
};

const TIMEZONES = [
  "Asia/Kolkata",
  "UTC",
  "America/New_York",
  "Europe/London",
  "Asia/Tokyo",
];

export function TimezoneSelect({
  value,
  onChange,
}: TimezoneSelectProps) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs text-neutral-300">
        Timezone
      </label>

      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="rounded bg-neutral-700 px-2 py-1 text-sm text-white
                   focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        {TIMEZONES.map((tz) => (
          <option key={tz} value={tz}>
            {tz}
          </option>
        ))}
      </select>
    </div>
  );
}
