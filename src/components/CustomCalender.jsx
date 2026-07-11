import { useState } from "react";

const DAY_LABELS = ["S", "M", "T", "W", "T", "F", "S"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const startOfDay = (d) => {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
};

const sameDay = (a, b) =>
  a &&
  b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const formatShort = (d) =>
  d
    ? `${d.getDate()} ${MONTH_NAMES[d.getMonth()].slice(0, 3)} ${d.getFullYear()}`
    : "";

function MonthGrid({
  year,
  month,
  checkIn,
  checkOut,
  hoverDate,
  onHover,
  onSelect,
  today,
}) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(new Date(year, month, d));

  const effectiveEnd = checkOut || hoverDate;

  return (
    <div className="flex-1">
      <div className="text-center font-semibold text-base mb-4">
        {MONTH_NAMES[month]} {year}
      </div>
      <div className="grid grid-cols-7 mb-2">
        {DAY_LABELS.map((d, i) => (
          <div
            key={i}
            className="text-center text-xs font-medium text-gray-500 h-8 flex items-center justify-center"
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((date, i) => {
          if (!date) return <div key={i} className="h-10" />;

          const disabled = startOfDay(date) < today;
          const isStart = sameDay(date, checkIn);
          const isEnd = sameDay(date, checkOut);
          const inRange =
            checkIn && effectiveEnd && date > checkIn && date < effectiveEnd;

          let cellClasses =
            "h-10 flex items-center justify-center text-sm cursor-pointer select-none";
          let innerClasses =
            "w-10 h-10 flex items-center justify-center rounded-full";

          if (disabled) {
            cellClasses += " text-gray-300 cursor-not-allowed";
          } else if (isStart || isEnd) {
            innerClasses += " bg-black text-white font-medium";
          } else if (inRange) {
            cellClasses += " bg-gray-100";
          } else {
            cellClasses += " text-gray-900 hover:bg-gray-100 rounded-full";
          }

          return (
            <div
              key={i}
              className={cellClasses}
              onMouseEnter={() => !disabled && onHover(date)}
              onClick={() => !disabled && onSelect(date)}
            >
              <div className={innerClasses}>{date.getDate()}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function CustomCalendar({
  checkIn,
  checkOut,
  setCheckIn,
  setCheckOut,
  location = "Candolim",
}) {
  const today = startOfDay(new Date());
  const base = checkIn || today;
  const [viewYear, setViewYear] = useState(base.getFullYear());
  const [viewMonth, setViewMonth] = useState(base.getMonth());
  const [hoverDate, setHoverDate] = useState(null);

  const nights =
    checkIn && checkOut
      ? Math.round((checkOut - checkIn) / (1000 * 60 * 60 * 24))
      : null;

  const handleSelect = (date) => {
    if (!checkIn || (checkIn && checkOut)) {
      setCheckIn(date);
      setCheckOut(null);
    } else if (date <= checkIn) {
      setCheckIn(date);
      setCheckOut(null);
    } else {
      setCheckOut(date);
    }
  };

  const goPrev = () => {
    const m = viewMonth === 0 ? 11 : viewMonth - 1;
    const y = viewMonth === 0 ? viewYear - 1 : viewYear;
    setViewMonth(m);
    setViewYear(y);
  };

  const goNext = () => {
    const m = viewMonth === 11 ? 0 : viewMonth + 1;
    const y = viewMonth === 11 ? viewYear + 1 : viewYear;
    setViewMonth(m);
    setViewYear(y);
  };

  const secondMonth = viewMonth === 11 ? 0 : viewMonth + 1;
  const secondYear = viewMonth === 11 ? viewYear + 1 : viewYear;

  return (
    <div className="flex flex-col max-w-3xl">
      <h2 className="text-2xl font-semibold mb-1">
        {nights ? `${nights} nights in ${location}` : "Select dates"}
      </h2>
      <p className="text-gray-500 mb-6">
        {checkIn ? formatShort(checkIn) : "Add date"}
        {" - "}
        {checkOut ? formatShort(checkOut) : "Add date"}
      </p>

      <div className="flex items-start gap-10 relative">
        <button
          onClick={goPrev}
          className="absolute -left-2 top-0 p-2 text-gray-700 hover:text-black"
          aria-label="Previous month"
        >
          &#8249;
        </button>

        <MonthGrid
          year={viewYear}
          month={viewMonth}
          checkIn={checkIn}
          checkOut={checkOut}
          hoverDate={hoverDate}
          onHover={setHoverDate}
          onSelect={handleSelect}
          today={today}
        />
        <MonthGrid
          year={secondYear}
          month={secondMonth}
          checkIn={checkIn}
          checkOut={checkOut}
          hoverDate={hoverDate}
          onHover={setHoverDate}
          onSelect={handleSelect}
          today={today}
        />

        <button
          onClick={goNext}
          className="absolute -right-2 top-0 p-2 text-gray-700 hover:text-black"
          aria-label="Next month"
        >
          &#8250;
        </button>
      </div>

      <div className="mt-6 flex justify-end items-center pt-6">
        <button
          onClick={() => {
            setCheckIn(null);
            setCheckOut(null);
          }}
          className="underline font-semibold text-sm text-gray-900"
        >
          Clear dates
        </button>
      </div>
    </div>
  );
}

export default function CustomCalendarDemo() {
  const [checkIn, setCheckIn] = useState(new Date(2026, 9, 18));
  const [checkOut, setCheckOut] = useState(new Date(2026, 9, 23));

  return (
    <div className="my-2 mt-4 bg-white">
      <CustomCalendar
        checkIn={checkIn}
        checkOut={checkOut}
        setCheckIn={setCheckIn}
        setCheckOut={setCheckOut}
      />
    </div>
  );
}
