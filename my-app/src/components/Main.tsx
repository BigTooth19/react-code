import { useEffect, useState } from "react";
import "./App.css";

function Main() {
  const [date, setDate] = useState<string>("");
  useEffect(() => {
    console.log(date);
    setDate("a");
  }, [date]);
  return <div className="Main"></div>;
}

export default Main;
