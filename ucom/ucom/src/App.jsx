import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Pages/Home/Home";
import ForHome from "./Pages/ForHome/ForHome";
import PhoneConnection from "./Pages/PhoneConnection/PhoneConnection";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/forhome" element={<ForHome />} />
          <Route path="/phoneconnection" element={<PhoneConnection />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
