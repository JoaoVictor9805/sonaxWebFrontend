import { useState } from "react";
import { useEffect } from "react";
import axios from 'axios';

function App() {

  const [nome, setNome] = useState('');
  const [cpf, setCPF] = useState('');
  const [data_nascimento, setData] = useState('');

  const [dados, setDados] = useState([]);

  async function adicionarPessoa(evento) {
    evento.preventDefault();

    try {
      const response = await axios.post(
        import.meta.env.VITE_API_URL,
        {
          nome: nome,
          cpf: cpf,
          data_nascimento: data_nascimento
        }
      );

      setDados([...dados, response.data])
      setNome('');
      setCPF('');
      setData('');

    } catch (erro) {
      console.error('Erro ao cadastrar', erro);
    }
  }

  useEffect(() => {
    async function buscarDados() {
      try {
        const response = await axios.get(import.meta.env.VITE_API_URL);
        setDados(response.data)
      } catch (erro) {
        console.error('Erro ao buscar', erro);
      }
    }

    buscarDados();
  }, []);

  return (
    <>
      <form onSubmit={adicionarPessoa}>

        <div>
          <label htmlFor="nome">Nome: </label>
          <input
            id="nome"
            name="nome"
            type="text"
            value={nome}
            onChange={(event) => setNome(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="cpf">CPF: </label>
          <input
            id="cpf"
            name="cpf"
            type="text"
            value={cpf}
            onChange={(event) => setCPF(event.target.value)}
          />
        </div>

        <div>
          <label htmlFor="data_nascimento">Data de Nascimento: </label>
          <input
            id="data_nascimento"
            name="data_nascimento"
            type="text"
            value={data_nascimento}
            onChange={(event) => setData(event.target.value)}
          />
        </div>

        <button type="submit"> Adicionar </button>

      </form>

      {
        dados.length !== 0 ? (
          <div>
            <h1>Dados obtidos: </h1>
            {dados.map((dado) => (
              <div key={dado.id}>
                <p>Nome: {dado.nome}</p>
                <p>CPF: {dado.cpf}</p>
                <p>Data de nascimento: {dado.data_nascimento}</p>
              </div>
            ))}
          </div>
        ) : (
          <p> Carregando... </p>
        )
      }
    </>

  )

}

export default App;