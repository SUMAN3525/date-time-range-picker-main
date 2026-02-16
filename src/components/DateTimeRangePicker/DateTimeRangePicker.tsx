import { useState } from "react";
import type { DateTimeRange } from "./types";
import { CalendarGrid } from "./CalendarGrid";
import { TimeInput } from "./TimeInput";
import { TimezoneSelect } from "./TimezoneSelect";
// import { isValidTime } from "./utils";

export function DateTimeRangePicker() {
  const [range, setRange] = useState<DateTimeRange>({});
  const [timeErrors, setTimeErrors] = useState<{
    start?: string;
    end?: string;
  }>({});

  const today = new Date();

  const timezone =
    range.start?.timezone ||
    range.end?.timezone ||
    "Asia/Kolkata";

  /* ---------------- Date Selection ---------------- */

  function handleDateSelect(date: string) {
    setRange((prev) => {
      // Start new range
      if (!prev.start || prev.end) {
        return {
          start: {
            date,
            time: "00:00",
            timezone,
          },
          end: undefined,
        };
      }

      // Restart if earlier date selected
      if (date < prev.start.date) {
        return {
          start: {
            date,
            time: "00:00",
            timezone,
          },
        };
      }

      // Set end date
      return {
        ...prev,
        end: {
          date,
          time: "00:00",
          timezone,
        },
      };
    });
  }

  /* ---------------- Time Handling ---------------- */

  function handleStartTimeChange(value: string) {
    if (!isValidTime(value)) {
      setTimeErrors((e) => ({
        ...e,
        start: "Invalid time format",
      }));
      return;
    }

    setTimeErrors((e) => ({ ...e, start: undefined }));

    setRange((prev) =>
      prev.start
        ? {
            ...prev,
            start: { ...prev.start, time: value },
          }
        : prev
    );
  }

  function handleEndTimeChange(value: string) {
    if (!isValidTime(value)) {
      setTimeErrors((e) => ({
        ...e,
        end: "Invalid time format",
      }));
      return;
    }

    setTimeErrors((e) => ({ ...e, end: undefined }));

    setRange((prev) =>
      prev.end
        ? {
            ...prev,
            end: { ...prev.end, time: value },
          }
        : prev
    );
  }

  /* ---------------- Timezone ---------------- */

  function handleTimezoneChange(tz: string) {
    setRange((prev) => ({
      start: prev.start
        ? { ...prev.start, timezone: tz }
        : undefined,
      end: prev.end
        ? { ...prev.end, timezone: tz }
        : undefined,
    }));
  }

  /* ---------------- Render ---------------- */

  return (
    <section
      aria-label="Date and time range picker"
      className="w-[360px] rounded-lg border border-neutral-700 bg-neutral-800 p-4 text-white"
    >
      <h2 className="text-sm font-medium mb-3">
        Date & Time Range
      </h2>

      <CalendarGrid
        year={today.getFullYear()}
        month={today.getMonth()}
        selectedDate={range.start?.date}
        rangeStart={range.start?.date}
        rangeEnd={range.end?.date}
        onSelect={handleDateSelect}
      />

      <div className="mt-4 grid grid-cols-2 gap-3">
        <TimeInput
          label="Start Time"
          value={range.start?.time}
          onChange={handleStartTimeChange}
          error={timeErrors.start}
        />

        <TimeInput
          label="End Time"
          value={range.end?.time}
          onChange={handleEndTimeChange}
          error={timeErrors.end}
        />
      </div>

      <div className="mt-3">
        <TimezoneSelect
          value={timezone}
          onChange={handleTimezoneChange}
        />
      </div>

      {/* Debug / Demo output */}
      <pre className="mt-4 text-xs text-neutral-400">
        {JSON.stringify(range, null, 2)}
      </pre>
    </section>
  );
}

