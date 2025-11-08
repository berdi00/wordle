import { useEffect, useState } from "react";
import WordleFiveInput from "./WordleFiveInput";

// const API_URL = "https://api.frontendexpert.io/api/fe/wordle-words";

function WordleIndex() {
  const [guessWord, setGuessWord] = useState("");
  const [show, setShow] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [values, setValues] = useState([
    ["", "", "", "", ""],
    ["", "", "", "", ""],
    ["", "", "", "", ""],
    ["", "", "", "", ""],
    ["", "", "", "", ""],
  ]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await fetch("/api/api/fe/wordle-words");
      const data: string[] = await res.json();
      setGuessWord(data[Math.floor(Math.random() * data.length)]);
    };

    fetchData();
  }, []);

  const handleSetValues = (inDex: number, singleItemValues: string[]) => {
    setValues(
      values.map((val, index) => {
        if (inDex === index) {
          return singleItemValues;
        }
        return val;
      })
    );
  };

  const handleSubmit = () => setActiveIndex((n) => n + 1);

  return (
    <div className="min-w-[50%] min-h-[50%] bg-amber-500 flex flex-col justify-center items-center m-auto p-2 gap-4">
      <div className="w-full flex gap-5 justify-between">
        <div className="flex items-center gap-2">
          <input
            type="checkbox"
            onChange={() => setShow((n) => !n)}
            checked={show}
            id=""
          />
          <label>{show ? "Visible" : "Hidden"}</label>
        </div>
        {show && <p className="text-5xl text-center w-full">{guessWord}</p>}
      </div>
      {values.map((item, index) => (
        <WordleFiveInput
          key={index}
          onSubmit={handleSubmit}
          setValues={handleSetValues}
          Index={index}
          values={item}
          activeIndex={activeIndex}
          guessWord={guessWord}
        />
      ))}
    </div>
  );
}

export default WordleIndex;
