export type DateValue = {
  /** YYYY-MM-DD (calendar date, no timezone conversion) */
  date: string;

  /** HH:mm (24-hour time) */
  time: string;

  /** IANA timezone, e.g. "Asia/Kolkata" */
  timezone: string;
};

export type DateTimeRange = {
  start?: DateValue;
  end?: DateValue;
};
