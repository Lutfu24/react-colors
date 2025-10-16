import { useState } from "react";

function Colors() {
  const [input, setInput] = useState([]);
  return (
    <div className="flex flex-col gap-20 pt-30 items-center h-screen">
      <div>
        <input
          onChange={(e) => setInput([e.target.value, input[1], input[2]])}
          type="color"
          className="cursor-pointer w-30 h-10"
        />
        <input
          onChange={(e) => setInput([input[0], e.target.value, input[2]])}
          type="color"
          className="cursor-pointer w-30 h-10"
        />
        <input
          onChange={(e) => setInput([input[0], input[1], e.target.value])}
          type="color"
          className="cursor-pointer w-30 h-10"
        />
      </div>

      <div>
        {input.map((inp) => {
          return (
            <div className="w-120 h-20" style={{ backgroundColor: inp }}></div>
          );
        })}
      </div>
    </div>
  );
}

export default Colors;
