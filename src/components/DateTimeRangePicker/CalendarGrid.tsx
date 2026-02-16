import { useEffect, useRef } from "react";

type CalendarGridProps = {
  year: number;
  month: number; // 0-based (JS Date style)
  selectedDate?: string; // YYYY-MM-DD (for focus)
  rangeStart?: string;
  rangeEnd?: string;
  onSelect: (date: string) => void;
};

export function CalendarGrid({
  year,
  month,
  selectedDate,
  rangeStart,
  rangeEnd,
  onSelect,
}: CalendarGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayOfWeek = new Date(year, month, 1).getDay(); // 0 = Sunday

  const cells: Array<{ date?: string }> = [];

  // Empty cells before the first day
  for (let i = 0; i < firstDayOfWeek; i++) {
    cells.push({});
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(
      day
    ).padStart(2, "0")}`;

    cells.push({ date });
  }

  // Focus selected cell when date changes
  useEffect(() => {
    const selectedButton = gridRef.current?.querySelector<HTMLButtonElement>(
      '[aria-selected="true"]'
    );
    selectedButton?.focus();
  }, [selectedDate]);

  function handleKeyDown(
    e: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    const buttons =
      gridRef.current?.querySelectorAll<HTMLButtonElement>(
        '[role="gridcell"]'
      );

    if (!buttons) return;

    let nextIndex = index;

    switch (e.key) {
      case "ArrowRight":
        nextIndex += 1;
        break;
      case "ArrowLeft":
        nextIndex -= 1;
        break;
      case "ArrowDown":
        nextIndex += 7;
        break;
      case "ArrowUp":
        nextIndex -= 7;
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        const date = buttons[index].dataset.date;
        if (date) {
            onSelect(date);
        }
    return;

    }

    e.preventDefault();
    buttons[nextIndex]?.focus();
  }

  return (
    <div
      ref={gridRef}
      role="grid"
      aria-label="Calendar"
      className="grid grid-cols-7 gap-1"
    >
      {cells.map((cell, index) => {
        if (!cell.date) {
          return <div key={index} />;
        }

        const isStart = cell.date === rangeStart;
        const isEnd = cell.date === rangeEnd;
        const isInRange =
          rangeStart &&
          rangeEnd &&
          cell.date > rangeStart &&
          cell.date < rangeEnd;

        const isSelected = isStart || isEnd;

        return (
          <button
            key={cell.date}
            role="gridcell"
            data-date={cell.date}
            aria-selected={isSelected}
            tabIndex={isSelected ? 0 : -1}
            onClick={() => onSelect(cell.date!)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`h-9 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500
              ${
                isStart || isEnd
                  ? "bg-blue-600 text-white"
                  : isInRange
                  ? "bg-blue-500/40 text-white"
                  : "bg-neutral-700 hover:bg-neutral-600"
              }
            `}
          >
            {Number(cell.date.split("-")[2])}
          </button>
        );
      })}
    </div>
  );
}
