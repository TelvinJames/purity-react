import Btn from "./component/BT"
import Trial from "./pages/trial"
import Frm from "./component/form"
import About from "./pages/about";
import { Routes, Route } from 'react-router-dom';

const App =() => {
return(
<>
    <Routes>
      <Route path="/" element={<Trial />} />
      <Route path="/btn" element={<Btn />} />
      <Route path="/frm" element={<Frm />} />
      <Route path="/About" element={<About />} />
    </Routes>
</>
)

}
export default App