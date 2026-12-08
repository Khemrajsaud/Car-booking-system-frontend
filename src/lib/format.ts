/** Format a number as Rs. price string. */
export const formatPrice = (amount: number | string): string =>
  `Rs. ${Number(amount).toLocaleString()}`;

/** Format an ISO date string to a human-readable date. */
export const formatDate = (
  iso: string,
  opts?: Intl.DateTimeFormatOptions
): string =>
  new Date(iso).toLocaleDateString("en-US", {
    day: "numeric",
    month: "short",
    year: "numeric",
    ...opts,
  });

/** Return the number of days between two ISO date strings (ceil, min 0). */
export const formatDays = (start: string, end: string): number =>
  Math.max(
    0,
    Math.ceil(
      (new Date(end).getTime() - new Date(start).getTime()) /
        (1000 * 60 * 60 * 24)
    )
  );
