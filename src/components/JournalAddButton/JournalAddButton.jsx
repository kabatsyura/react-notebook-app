import { CardButton } from "../CardButton/CardButton";
import "./JournalAddButton.css";

export function JournalAddButton() {
  return (
    <>
      <CardButton className="journal-add">
        <img src="/add-button.svg" alt="Добавить" />
        Новое воспоминание
      </CardButton>
    </>
  );
}
