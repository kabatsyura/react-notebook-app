import { useState } from "react";
import { Button } from "../Button/Button";
import styles from "./JournalForm.module.css";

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
      <input
        type="text"
        name="title"
        className={`${styles["input"]} ${
          formValidState.title ? "" : styles["invalid"]
        }`}
      />
      <input
        type="date"
        name="date"
        className={`${styles["input"]} ${
          formValidState.title ? "" : styles["invalid"]
        }`}
      />
      <textarea
        name="text"
        cols="30"
        rows="10"
        className={`${styles["input"]} ${
          formValidState.title ? "" : styles["invalid"]
        }`}
      ></textarea>
      <Button text={"Отправить"} />
    </form>
  );
}
