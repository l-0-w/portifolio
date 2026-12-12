import { stack } from "@/content/portfolio";

export function StackStrip() {
  return (
    <section className="stack" aria-labelledby="stack-title">
      <h2 id="stack-title" className="stack-title">
        Tecnologias
      </h2>
      <dl className="stack-groups">
        {stack.map((group) => (
          <div
            key={group.label}
            className={group.label === "Explorando" ? "stack-group is-exploring" : "stack-group"}
          >
            <dt>{group.label}</dt>
            <dd>
              <ul>
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
