import './FaqList.css';

/** Accessible FAQ built on native <details>/<summary>: works without JavaScript. */
export default function FaqList({ faqs }) {
  return (
    <div className="faq">
      {faqs.map((f) => (
        <details key={f.q} className="faq__item">
          <summary className="faq__q">
            <span>{f.q}</span>
            <span className="faq__icon" aria-hidden="true" />
          </summary>
          <p className="faq__a">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
