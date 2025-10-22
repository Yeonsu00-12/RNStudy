export function getDateDetail(dateString: Date | string) {
  const date = new Date(dateString);
  const year = date.getFullYear();
  const month = date.getMonth() + 1;
  const day = date.getDate();

  return {year, month, day};
}

export function getDateWithSeparator(
  dateString: Date | string,
  separator: string = '',
) {
  const {year, month, day} = getDateDetail(dateString);

  return [
    year,
    String(month).padStart(2, '0'),
    String(day).padStart(2, '0'),
  ].join(separator);
}

export type MonthYear = {
  month: number;
  year: number;
  startDate: Date;
  firstDayofWeek: number;
  lastDate: number;
};

export function getMonthYearDetails(initialDate: Date) {
  const month = initialDate.getMonth() + 1;
  const year = initialDate.getFullYear();
  const startDate = new Date(`${year}-${month}`);
  const firstDayofWeek = startDate.getDay(); // 0(일)~6(토)
  const lastDateString = String(
    new Date(
      initialDate.getFullYear(),
      initialDate.getMonth() + 1,
      0,
    ).getDate(),
  );
  const lastDate = Number(lastDateString);

  return {month, year, startDate, firstDayofWeek, lastDate};
}

export function getNewMonthYear(prevDate: MonthYear, increment: number) {
  const newMonthYear = new Date(
    prevDate.startDate.setMonth(prevDate.startDate.getMonth() + increment),
  );

  return getMonthYearDetails(newMonthYear);
}

export function isSameAsCurrent(year: number, month: number, date: number) {
  const currentDate = getDateWithSeparator(new Date());
  const inputDate = `${year}${String(month).padStart(2, '0')}${String(
    date,
  ).padStart(2, '0')}`;

  return currentDate === inputDate;
}
