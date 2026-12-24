import { useEffect, useRef, useState } from "react";

const ORIGIN = "https://usa-calculators.com";

/**
 * <UsaCalculator path="/paycheck-calculator/texas/" title="Texas Paycheck Calculator" />
 * path: the calculator's address on usa-calculators.com; theme: "light", "dark" or nothing to follow the reader's device.
 */
export default function UsaCalculator({ path, title, theme, initialHeight = 1300 }) {
  const frame = useRef(null);
  const [height, setHeight] = useState(initialHeight);

  useEffect(() => {
    const onMessage = (e) => {
      if (e.origin !== ORIGIN || e.source !== frame.current?.contentWindow) return;
      if (e.data?.type !== "usacalc:height") return;
      setHeight(Math.min(6000, Math.max(300, Number(e.data.h) || 0)));
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  return (
    <>
      <iframe
        ref={frame}
        src={`${ORIGIN}/widget${path}?by=0${theme ? `&t=${theme}` : ""}`}
        title={title}
        loading="lazy"
        style={{ display: "block", margin: "0 auto", border: 0, width: "100%", maxWidth: 760, colorScheme: theme || "light dark", height }}
      />
      <p style={{ maxWidth: 760, margin: "4px auto 24px", textAlign: "center", font: "12px/1.5 system-ui, sans-serif", color: "#767676" }}>
        Calculated with <a href={`${ORIGIN}${path}`} style={{ color: "inherit", fontWeight: 600 }}>usa-calculators.com</a>
      </p>
    </>
  );
}
