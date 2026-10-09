import { Routes, Route } from "react-router-dom";
import { Enxoval } from "./pages/Enxoval";
import { Admin } from "./pages/Admin";
import "./style.css";

function App() {
  return (
    <Routes>
      <Route path="/admin" element={<Admin />} />
      <Route path="/:casal" element={<Enxoval />} />
    </Routes>
  );
}

export default App;   

