import { WEEKDAYS, weeksOfMonth } from "./month";

export function App() {
  const today = new Date();
  const month = today.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  const date = today.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  return (
    <main>
      <h1>Hello, world</h1>
      <p>It’s {date}.</p>
      <table>
        <caption>{month}</caption>
        <thead>
          <tr>
            {WEEKDAYS.map((day) => (
              <th key={day} scope="col" aria-label={day}>
                {day.slice(0, 3)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeksOfMonth(today).map((week, i) => (
            <tr key={i}>
              {week.map((day, j) => (
                <td key={j} aria-current={day === today.getDate() ? "date" : undefined}>
                  {day}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
