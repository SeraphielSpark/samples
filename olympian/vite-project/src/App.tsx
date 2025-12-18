import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import FrameStatus from "./components/FrameStatus";

function App() {
  return (
    <>
      <div>
        <h1>Return Function And List From FrameStatus</h1>
        <div>
          <FrameStatus />
        </div>
      </div>
    </>
  );
}

export default App;
