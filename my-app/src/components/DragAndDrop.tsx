import React, { useState } from "react";

export function DragAndDrop() {
  const [listA, setListA] = useState(["A1", "A2", "A3"]);
  const [listB, setListB] = useState(["B1", "B2", "B3"]);

  const onDragStart = (e: React.DragEvent<HTMLDivElement>, item: string, source: string) => {
    e.dataTransfer.setData("item", item);
    e.dataTransfer.setData("source", source);
  };

  const onDrop = (e: React.DragEvent<HTMLDivElement>, target: string) => {
    const item = e.dataTransfer.getData("item");
    const source = e.dataTransfer.getData("source");
    if (source === target) return;

    if (target === "A") {
      setListB((prev) => prev.filter((i) => i !== item));
      setListA((prev) => [...prev, item]);
    } else {
      setListA((prev) => prev.filter((i) => i !== item));
      setListB((prev) => [...prev, item]);
    }
  };

  const allowDrop = (e: React.DragEvent<HTMLDivElement>) => e.preventDefault();

  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div
        onDragOver={allowDrop}
        onDrop={(e) => onDrop(e, "A")}
        style={{ border: "1px solid black", padding: "10px", width: "150px" }}
      >
        <h4>List A</h4>
        {listA.map((item) => (
          <div
            key={item}
            draggable
            onDragStart={(e) => onDragStart(e, item, "A")}
            style={{ padding: "5px", margin: "5px", border: "1px solid gray" }}
          >
            {item}
          </div>
        ))}
      </div>

      <div
        onDragOver={allowDrop}
        onDrop={(e) => onDrop(e, "B")}
        style={{ border: "1px solid black", padding: "10px", width: "150px" }}
      >
        <h4>List B</h4>
        {listB.map((item) => (
          <div
            key={item}
            draggable
            onDragStart={(e) => onDragStart(e, item, "B")}
            style={{ padding: "5px", margin: "5px", border: "1px solid gray" }}
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}
