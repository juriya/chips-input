import { useState } from "react";

export default function ChipsInput() {
  const [inputText, setInputText] = useState("");
  const [chips, setChips] = useState([]);

  function handleKeyDown(e) {
    if (e.key === "Enter" && inputText.trim()) {
      setChips((prevState) => [...prevState, inputText]);
      setInputText("");
    }
  }

  function handleDeleteChip(index) {
    const copyChips = [...chips];
    copyChips.splice(index, 1);

    setChips(copyChips);
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        margin: "40px 0",
      }}
    >
      <h2>Chips Input</h2>
      <input
        type="text"
        placeholder="Type a chip and press tag"
        style={{ padding: "8px", width: "200px" }}
        value={inputText}
        onChange={(e) => setInputText(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e)}
      />
      <div className="chips-container">
        {chips.map((chip, index) => (
          <div className="chip">
            {chip}
            <button onClick={() => handleDeleteChip(index)}>X</button>
          </div>
        ))}
      </div>
    </div>
  );
}
