import { HELOC_OPTIONS } from "./site";
import { Icon } from "./ui";

/**
 * "Other ways to get started": two online HELOC application links from
 * Andres's network of resources. The lead form stays the primary call to
 * action; these are outline buttons only. Both open third-party application
 * sites in a new tab.
 */
export function HelocOptions() {
  return (
    <section
      className="band band-sky heloc-options"
      id="heloc-options"
      aria-labelledby="heloc-options-title"
    >
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Our network of resources</p>
          <h2 id="heloc-options-title">Other ways to get started</h2>
          <p>
            Prefer to apply online? Start a HELOC application through one of our network
            resources.
          </p>
        </div>
        <ul className="heloc-option-grid">
          {HELOC_OPTIONS.map((o) => (
            <li key={o.href} className="heloc-option-card">
              <span className="use-icon heloc-option-icon" aria-hidden="true">
                <Icon name="doc" size={22} />
              </span>
              <h3>{o.name}</h3>
              <p>{o.text}</p>
              <a
                className="btn btn-outline btn-block"
                href={o.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                {o.cta}
                <Icon name="external" size={18} />
                <span className="sr-only">: {o.name} (opens a third-party site in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
        <p className="heloc-options-note">
          These links open third-party application sites in a{"\u00A0"}new{"\u00A0"}tab.
        </p>
      </div>
    </section>
  );
}
