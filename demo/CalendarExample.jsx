import { useState } from "react";
import { convertBSToAD, getCurrentBSDate } from "@jeevandhl07/nepal-dev-kit/core";
import { NepaliCalendar } from "@jeevandhl07/nepal-dev-kit/react";

export default function CalendarExample() {
  const [date, setDate] = useState(getCurrentBSDate);
  const [devanagari, setDevanagari] = useState(true);
  const ad = convertBSToAD(date);

  return (
    <>
      <label className="language">
        <input
          type="checkbox"
          checked={devanagari}
          onChange={(event) => setDevanagari(event.target.checked)}
        />
        Nepali labels and digits
      </label>
      <NepaliCalendar
        value={date}
        devanagari={devanagari}
        onChange={(selectedDate) => setDate(selectedDate)}
      />
      <dl className="dates" aria-live="polite">
        <div>
          <dt>Bikram Sambat</dt>
          <dd>{date.year}/{date.month}/{date.day}</dd>
        </div>
        <div>
          <dt>Gregorian</dt>
          <dd>{ad.year}/{ad.month}/{ad.day}</dd>
        </div>
      </dl>
    </>
  );
}
