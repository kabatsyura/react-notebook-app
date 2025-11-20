import { CardButton } from "./components/CardButton/CardButton";
import { Header } from "./components/Header/Header";
import { JournalAddButton } from "./components/JournalAddButton/JournalAddButton";
import { JournalItem } from "./components/JournalItem/JournalItem";
import { JournalList } from "./components/JournalList/JournalList";
import { Body } from "./layouts/Body/Body";
import { LeftPanel } from "./layouts/LeftPanel/LeftPanel";
import "./App.css";
import { JournalForm } from "./components/JournalForm/JournalForm";
import { useState } from "react";

const INITIAL_DATA = [
  // {
  //   id: 1,
  //   title: "Подготовка к макету курсов",
  //   date: new Date(),
  //   text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptas minus officia, inventore harum, magni amet asperiores ipsum atque aliquam cupiditate enim quasi repellat facere sit neque quisquam? Hic, dicta?",
  // },
  // {
  //   id: 2,
  //   title: "Подготовка к макету курсов",
  //   date: new Date(),
  //   text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptas minus officia, inventore harum, magni amet asperiores ipsum atque aliquam cupiditate enim quasi repellat facere sit neque quisquam? Hic, dicta?",
  // },
];

function App() {
  const [items, setItem] = useState(INITIAL_DATA);
  const addItem = (item) => {
    setItem([
      ...items,
      {
        id: items.length > 0 ? Math.max(...items.map((i) => i.id)) + 1 : 1,
        title: item.title,
        date: new Date(item.date),
        text: item.text,
      },
    ]);
  };

  const sortItems = (a, b) => {
    if (a.date < b.date) {
      return 1;
    } else {
      return -1;
    }
  };

  return (
    <div className="app">
      <LeftPanel>
        <Header />
        <JournalAddButton />
        <JournalList>
          {items.length === 0 && <p>Записей eще нет. Добавьте первую</p>}
          {items.length > 0 &&
            items.sort(sortItems).map((item) => (
              <CardButton key={item.id}>
                <JournalItem
                  title={item.title}
                  date={item.date}
                  text={item.text}
                />
              </CardButton>
            ))}
        </JournalList>
      </LeftPanel>
      <Body>
        <JournalForm onSubmit={addItem} />
      </Body>
    </div>
  );
}

export default App;
