import { CardButton } from "./components/CardButton/CardButton";
import { Header } from "./components/Header/Header";
import { JournalAddButton } from "./components/JournalAddButton/JournalAddButton";
import { JournalItem } from "./components/JournalItem/JournalItem";
import { JournalList } from "./components/JournalList/JournalList";
import { Body } from "./layouts/Body/Body";
import { LeftPanel } from "./layouts/LeftPanel/LeftPanel";
import "./App.css";
import { JournalForm } from "./components/JournalForm/JournalForm";

function App() {
  const data = [
    {
      title: "Подготовка к макету курсов",
      date: new Date(),
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptas minus officia, inventore harum, magni amet asperiores ipsum atque aliquam cupiditate enim quasi repellat facere sit neque quisquam? Hic, dicta?",
    },
    {
      title: "Подготовка к макету курсов",
      date: new Date(),
      text: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Maiores voluptas minus officia, inventore harum, magni amet asperiores ipsum atque aliquam cupiditate enim quasi repellat facere sit neque quisquam? Hic, dicta?",
    },
  ];

  return (
    <div className="app">
      <LeftPanel>
        <Header />
        <JournalAddButton />
        <JournalList>
          {data.map((item) => (
            <CardButton>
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
        <JournalForm />
      </Body>
    </div>
  );
}

export default App;
