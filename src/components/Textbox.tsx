import { useEffect, useState } from "react";

type TextboxProps = Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "className"
>;

function Textbox({ onChange, value, ...props }: TextboxProps) {
  const [inputValue, setInputValue] = useState("");

  useEffect(() => {
    if (value === undefined) return;
    setInputValue(value.toString());
  }, [value]);

  const onChangeInput = (evt: React.ChangeEvent<HTMLInputElement>) => {
    const val = evt.target.value;
    setInputValue(val);

    if (onChange) {
      onChange(evt);
    }
  };

  return (
    <input
      className="inset-ring-2 inset-ring-white/10 bg-white/10 text-lg w-96 shadow rounded px-4 py-1 inline-block placeholder:italic"
      onChange={onChangeInput}
      value={inputValue}
      {...props}
    />
  );
}

export default Textbox;
