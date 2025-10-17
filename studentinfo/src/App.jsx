import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Studentlist from './Studentlist';
import Info from './Info';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Studentlist />} />
        <Route path="/info" element={<Info />} />
      </Routes>
    </Router>
  );
}

export default App;
