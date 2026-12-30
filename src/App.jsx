import { BrowserRouter, Routes, Route, Link } from "react-router";
import ListaPessoas from './pages/ListaPessoas';
import FormPessoa from './pages/FormPessoa';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListaPessoas />} />
        <Route path="/nova" element={<FormPessoa />} />
        <Route path="/editar/:id" element={<FormPessoa />} />
        <Route
          path="*"
          element={
            <div>
              <h1>Página não encontrada</h1>
              <Link to="/">Voltar para a lista</Link>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;