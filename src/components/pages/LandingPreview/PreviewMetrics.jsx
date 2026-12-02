import React, { useEffect, useRef } from "react";
import { FaCoins, FaUsers, FaShieldAlt } from "react-icons/fa";

const figures = [
  {
    label: "Loan amount disbursed",
    prefix: "₹",
    total: 7000,
    suffix: "+ Crores",
    caption: "Cumulative P2P credit facilitated",
    icon: FaCoins,
  },
  {
    label: "Borrowers",
    prefix: "",
    total: 300000,
    suffix: "+",
    caption: "Registered borrowers across India",
    icon: FaUsers,
  },
  {
    label: "Lenders",
    prefix: "",
    total: 50000,
    suffix: "+",
    caption: "Participating individual & HNI lenders",
    icon: FaShieldAlt,
  },
];

const format = new Intl.NumberFormat("en-IN");

export default function PreviewMetrics({ reducedMotion }) {
  const band = useRef(null);

  useEffect(() => {
    if (reducedMotion || !window.IntersectionObserver) return undefined;
    const values = band.current.querySelectorAll("[data-count]");
    let frame = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const start = performance.now();
        function count(now) {
          const elapsed = now - start;
          figures.forEach(({ total }, index) => {
            const t = Math.max(0, Math.min(1, (elapsed - index * 85) / 1050));
            values[index].textContent = format.format(Math.round(total * (1 - (1 - t) ** 3)));
          });
          if (elapsed < 1220) frame = requestAnimationFrame(count);
        }
        frame = requestAnimationFrame(count);
      },
      { threshold: 0.25 }
    );
    observer.observe(band.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      figures.forEach(({ total }, index) => {
        if (values[index]) values[index].textContent = format.format(total);
      });
    };
  }, [reducedMotion]);

  return (
    <section className="oxy-metrics-bar" ref={band} aria-label="OxyLoans platform figures">
      <dl className="oxy-preview-container oxy-metrics-grid">
        {figures.map(({ label, prefix, total, suffix, caption, icon: Icon }, index) => (
          <div
            key={label}
            className="oxy-metric-col"
            data-preview-reveal=""
            style={{ "--entry-delay": `${index * 70}ms` }}
          >
            <dt className="oxy-metric-label">
              <span className="oxy-metric-icon-badge" aria-hidden="true">
                <Icon />
              </span>
              <span>{label}</span>
            </dt>
            <dd className="oxy-metric-value">
              <span className="oxy-film-sr">
                {prefix}
                {format.format(total)}
                {suffix}
              </span>
              <span aria-hidden="true">
                {prefix}
                <span data-count="">{format.format(total)}</span>
                {suffix}
              </span>
            </dd>
            <dd className="oxy-metric-caption">{caption}</dd>
          </div>
        ))}
      </dl>
      <p className="oxy-preview-container oxy-metrics-note">
        Cumulative platform milestones published by OxyLoans (SRS Fintechlabs Pvt. Ltd.). Past scale does not guarantee future borrower funding or lender returns.
      </p>
    </section>
  );
}
