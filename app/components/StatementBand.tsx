type Props = {
  eyebrow: string;
  heading: string;
  body?: string;
};

export default function StatementBand({ eyebrow, heading, body }: Props) {
  return (
    <section className="theme-dark band">
      <div className="container band__grid">
        <span className="eyebrow eyebrow--muted">{eyebrow}</span>
        <div className="reveal">
          <h2 className="h-statement max-w-[24ch]">{heading}</h2>
          {body ? <p className="band__body">{body}</p> : null}
        </div>
      </div>
    </section>
  );
}
