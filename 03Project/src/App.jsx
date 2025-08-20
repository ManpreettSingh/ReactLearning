import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Card from "./prop/Card";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1 className="bg-green-500 text-black p-4 rounded-2xl">
        TailWind Classes
      </h1>
      <Card Channel="Manpreet" btntext="Athreya"/>

      <Card Channel="Arjanshu"/>
    </>
  );
}

export default App;
