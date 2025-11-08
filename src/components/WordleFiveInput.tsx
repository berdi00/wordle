import { useEffect, useRef } from "react";
import WordleInput from "./WordleInput";

interface Props {
  onSubmit: () => void;
  values: string[];
  setValues: (index: number, values: string[]) => void;
  Index: number;
  activeIndex: number;
  guessWord: string;
}

function WordleFiveInput({
  onSubmit,
  values,
  Index,
  setValues,
  activeIndex,
  guessWord,
}: Props) {
  const inputRefs = useRef<HTMLInputElement[]>([]);

  useEffect(() => {
    if (activeIndex === Index) {
      inputRefs.current[0]?.focus();
    }
  }, [Index, activeIndex]);

  const handleChange = (index: number, value: string) => {
    // Only allow single letters
    const letter = value.slice(-1).toUpperCase();
    if (letter && !/^[A-Z]$/.test(letter)) return;

    const newValues = [...values];
    newValues[index] = letter;
    setValues(Index, newValues);

    // Auto-focus next input
    if (letter && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    // Handle backspace
    if (e.key === "Backspace") {
      if (!values[index] && index > 0) {
        // If current input is empty, go back and clear previous
        const newValues = [...values];
        newValues[index - 1] = "";
        setValues(Index, newValues);
        inputRefs.current[index - 1]?.focus();
      } else if (values[index]) {
        // Clear current input
        const newValues = [...values];
        newValues[index] = "";
        setValues(Index, newValues);
      }
      e.preventDefault();
    }

    // Handle arrow keys
    if (e.key === "ArrowLeft" && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
    if (e.key === "ArrowRight" && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }

    // Handle Enter
    if (e.key === "Enter") {
      onSubmit();
    }
  };
  return (
    <div className="flex gap-3">
      {values.map((item, index) => {
        return (
          <WordleInput
            key={index}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            value={item}
            index={index}
            inputRefs={inputRefs}
            guessLetter={guessWord[index]}
            guessWord={guessWord}
          />
        );
      })}
    </div>
  );
}

export default WordleFiveInput;
