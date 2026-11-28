
class DateUtils {

    // Format a Date as DD/MM/YYYY (the format Adactin expects)
    static format(date) {
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    }

    // Date that is N days from today, e.g. daysFromToday(12)
    static daysFromToday(days) {
        const date = new Date();
        date.setDate(date.getDate() + days);

        return DateUtils.format(date);
    }

    // Turn a test-data token into a real date:
    // "TODAY" -> today, "TODAY+12" -> 12 days ahead, "TODAY-1" -> yesterday.
    // Any other value (including "" for empty-field tests) is returned unchanged.
    static resolve(value) {
        const match = /^TODAY([+-]\d+)?$/.exec(value ?? '');

        if (!match) {
            return value;
        }

        return DateUtils.daysFromToday(Number(match[1] ?? 0));
    }
}

export default DateUtils;
