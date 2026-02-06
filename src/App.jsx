import { Routes, Route } from 'react-router-dom';
import ChoosePage from './ChoosePage/ChoosePage.jsx';
import CarPage from './pages/CarPage/CarPage.jsx';
import SelectionPage from './SelectionPage/SelectionPage.jsx';

function App() {
  return (
    <div>
      <Routes>
        {/*When path is empty (root), show Home */}
        <Route path="/" element={<ChoosePage />} />
        <Route path="/Car" element={<CarPage />} />
        <Route path="/Select" element={<SelectionPage />} />
      </Routes>
    </div>
  )
}

export default App
