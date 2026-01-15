import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import ForHome from "./Pages/ForHome/ForHome";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forhome" element={<ForHome />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
