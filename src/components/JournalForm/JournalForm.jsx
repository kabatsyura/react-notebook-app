import { useState } from "react";
import { Button } from "../Button/Button";
import styles from "./JournalForm.module.css";
import cn from "classnames";

export function JournalForm({ onSubmit }) {
  const [formValidState, setFormValidState] = useState({
    title: true,
    date: true,
    text: true,
  });

  const addJournalItem = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const formProps = Object.fromEntries(formData);
    let isValid = true;

    if (!formProps.title?.trim().length) {
      setFormValidState((prevState) => ({ ...prevState, title: false }));
      isValid = false;
    } else {
      setFormValidState((prevState) => ({ ...prevState, title: true }));
    }

    if (!formProps.date) {
      setFormValidState((prevState) => ({ ...prevState, date: false }));
      isValid = false;
    } else {
      setFormValidState((prevState) => ({ ...prevState, date: true }));
    }

    if (!formProps.text?.trim().length) {
      setFormValidState((prevState) => ({ ...prevState, text: false }));
      isValid = false;
    } else {
      setFormValidState((prevState) => ({ ...prevState, text: true }));
    }

    if (!isValid) {
      return;
    }

    onSubmit(formProps);
  };

  return (
    <form className={styles["journal-form"]} onSubmit={addJournalItem}>
      <div>
        <input
          type="text"
          name="title"
          className={cn(styles["input-title"], {
            [styles["invalid"]]: !formValidState.title,
          })}
        />
      </div>
      <div className={styles["form-row"]}>
        <label htmlFor="date" className={styles["form-label"]}>
          <img src="/calendar.svg" alt="Иконка календаря" />
          <span>Дата</span>
        </label>
        <input
          type="date"
          name="date"
          id="date"
          className={cn(styles["input"], {
            [styles["invalid"]]: !formValidState.date,
          })}
        />
      </div>
      <div className={styles["form-row"]}>
        <label htmlFor="tag" className={styles["form-label"]}>
          <img src="/folder.svg" alt="Иконка папки" />
          <span>Метки</span>
        </label>
        <input type="text" id="tag" name="tag" className={styles["input"]} />
      </div>

      <textarea
        name="text"
        id=""
        cols="30"
        rows="10"
        className={cn(styles["input"], {
          [styles["invalid"]]: !formValidState.text,
        })}
      ></textarea>
      <Button text={"Отправить"} />
    </form>
  );
}
