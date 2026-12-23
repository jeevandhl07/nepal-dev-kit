import { createRoot } from "react-dom/client";
import CalendarExample from "./CalendarExample.jsx";
import exampleSource from "./CalendarExample.jsx?source";
import "./style.css";

function App() {
  return (
    <main>
      <header>
        <a href="https://www.npmjs.com/package/@jeevandhl07/nepal-dev-kit">Nepal Dev Kit</a>
        <h1>Nepali Calendar</h1>
        <p>Browse the Bikram Sambat calendar and select a day to see its Gregorian date.</p>
      </header>
      <div className="layout">
        <section className="panel" aria-labelledby="calendar-title">
          <h2 id="calendar-title">Try the calendar</h2>
          <CalendarExample />
        </section>
        <section className="panel" aria-labelledby="example-title">
          <h2 id="example-title">React example</h2>
          <pre className="install"><code>npm install @jeevandhl07/nepal-dev-kit</code></pre>
          <pre tabIndex={0} aria-label="React calendar source"><code>{exampleSource}</code></pre>
        </section>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
