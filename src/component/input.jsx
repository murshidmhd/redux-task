import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { textMove } from "./textSlice";

function Input() {
    const dispatch = useDispatch();
  const [text, setText] = useState();
  return (
    <div>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      ></input>

      <button onClick={() => dispatch(textMove(text))}>show</button>
    </div>
  );
}

export default Input;
