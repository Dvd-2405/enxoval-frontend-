import { Routes, Route } from "react-router-dom";
import { Enxoval } from "./pages/Enxoval";
import './style.css';
function App() {
  return (
    <Routes>
      <Route path="/:casal" element={<Enxoval />} />
    </Routes>
  );
}

export default App;