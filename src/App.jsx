import { Button } from "./components/Button/Button";
import { CardButton } from "./components/CardButton/CardButton";
import { JournalItem } from "./components/JournalItem/JournalItem";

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
    <>
      <div>Hello, world!</div>
      <Button />
      <CardButton>Новое воспоминание</CardButton>
      {data.map((item) => (
        <CardButton>
          <JournalItem title={item.title} date={item.date} text={item.text} />
        </CardButton>
      ))}
    </>
  );
}

export default App;
