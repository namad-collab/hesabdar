export function now() {

    const date = new Date();

    const formatter = new Intl.DateTimeFormat(
        "fa-IR-u-ca-persian",
        {
            year: "numeric",
            month: "2-digit",
            day: "2-digit"
        }
    );

    const parts = formatter.formatToParts(date);

    const year = Number(parts.find(p => p.type === "year").value);
    const month = Number(parts.find(p => p.type === "month").value);
    const day = Number(parts.find(p => p.type === "day").value);

    return {

        gregorian: date.toISOString(),

        shamsi:
            `${year}/${String(month).padStart(2,"0")}/${String(day).padStart(2,"0")}`,

        sh_year: year,
        sh_month: month,
        sh_day: day

    };

}