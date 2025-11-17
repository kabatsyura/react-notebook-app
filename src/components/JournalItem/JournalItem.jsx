import "./JournalItem.css";

export function JournalItem({ title, date, text }) {
  const normalizedDate = new Intl.DateTimeFormat("en-US").format(date);

  return (
    <>
      <h2 className="journal-item__header">{title}</h2>
      <h2 className="journal-item__body">
        <div className="journal-item__date">{normalizedDate}</div>
        <div className="journal-item__text">{text}</div>
      </h2>
    </>
  );
}
