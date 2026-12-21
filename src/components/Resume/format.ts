const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/** "2018-10" -> "Oct 2018", "2008-07-01" -> "Jul 2008", "2020" -> "2020". */
export function formatDate(value?: string): string {
    if (!value) return '';
    const [year, month] = value.split('-');
    const m = Number(month);
    return m >= 1 && m <= 12 ? `${MONTHS[m - 1]} ${year}` : year;
}

/** Date range; a missing end date reads as "Present". */
export function formatRange(start?: string, end?: string): string {
    if (!start && !end) return '';
    return `${formatDate(start) || ''} – ${end ? formatDate(end) : 'Present'}`.trim();
}

export function formatLocation(loc?: {city?: string; region?: string; countryCode?: string}): string {
    if (!loc) return '';
    return [loc.city, loc.region].filter(Boolean).join(', ');
}
