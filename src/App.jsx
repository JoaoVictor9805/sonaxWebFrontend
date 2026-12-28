import { useState } from "react";
import { useEffect } from "react";
import axios from 'axios';

function App() {

  const [dados, setDados] = useState(null);

  useEffect(() => {
    async function buscarDados() {
      try {
        const response = await axios.get('http://localhost:3000/dados');
        setDados(response.data)
      } catch (erro) {
        console.error('Erro ao buscar', erro);
      }
    }

    buscarDados();
  }, []);

  return (
    <div>
      <h1>Dado obtidos: </h1>
      {
        dados ? (
          <div>
            <p> Nome: {dados.nome}</p>
            <p> CPF: {dados.cpf}</p>
            <p> Data de nascimento: {dados.data_nascimento} </p>
          </div>
        ) : (
          <p> Carregando... </p>
        )
      }
    </div>
  );
}

export default App;