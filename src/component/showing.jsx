import React from "react";
import { useSelector } from "react-redux";

function Showing() {
  const textshow = useSelector((state) => state.textMove.value);
  return <div>{textshow}</div>;
}

export default Showing;
