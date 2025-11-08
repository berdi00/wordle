import { type RefObject, type KeyboardEvent } from "react";

interface Props {
  onKeyDown: (index: number, e: KeyboardEvent<HTMLInputElement>) => void;
  onChange: (index: number, value: string) => void;
  value: string;
  index: number;
  inputRefs: RefObject<(HTMLInputElement | null)[]>;
  guessLetter: string;
  guessWord: string;
}

function WordleInput({
  onKeyDown,
  index,
  inputRefs,
  value,
  onChange,
  guessLetter,
  guessWord,
}: Props) {
  const has = value ? guessWord.includes(value) : false;
  return (
    <input
      key={index}
      ref={(el) => {
        if (inputRefs.current) {
          inputRefs.current[index] = el;
        }
      }}
      type="text"
      value={value}
      onChange={(e) => onChange(index, e.target.value)}
      onKeyDown={(e) => onKeyDown(index, e)}
      maxLength={1}
      className={`w-16 h-16 text-3xl font-bold text-center uppercase border-2 text-white rounded focus:border-amber-800 focus:outline-none transition-colors ${
        guessLetter === value
          ? "bg-blue-600 border-blue-500"
          : has
          ? "bg-amber-500 border-amber-400"
          : "bg-gray-800 border-gray-600"
      }`}
    />
  );
}

export default WordleInput;
