import { useState } from "react";
import { useEffect } from "react";
import api from "./service/api";

function App() {

  const [nome, setNome] = useState('');
  const [cpf, setCPF] = useState('');
  const [data_nascimento, setData] = useState('');

  const [dados, setDados] = useState([]);

  const [editandoId, setEditandoId] = useState(null);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState('');

  // --- BLOCO 1: FUNÇÕES DE TELA (sem chamada de API) ---

  function iniciarEdicao(dado) {
    setEditandoId(dado.id);
    setNome(dado.nome);
    setCPF(dado.cpf);
    setData(dado.data_nascimento);
    setErro('');
  }

  function limparFormulario() {
    setEditandoId(null);
    setNome('');
    setCPF('');
    setData('');
    setErro('');
  }

  // --- BLOCO 2: FUNÇÕES DE API ---

  async function salvarPessoa(evento) {
    evento.preventDefault();
    setErro('');

    const pessoa = {
      nome: nome,
      cpf: cpf,
      data_nascimento: data_nascimento
    };

    try {
      if (editandoId === null) {
        // Modo criar (POST)
        const response = await api.post('/dados', pessoa);
        setDados([...dados, response.data]);
      } else {
        // Modo editar (PUT)
        const response = await api.put(`/dados/${editandoId}`, pessoa);
        setDados(
          dados.map((dado) => (dado.id === editandoId ? response.data : dado))
        );
      }

      limparFormulario();


    } catch (erro) {
      console.error('Erro ao salvar', erro);
      setErro('Não foi possível salvar. Confira os campos e se o servidor está ligado.');
    }
  }

  async function excluirPessoa(id) {
    setErro('');

    try {
      await api.delete(`/dados/${id}`);
      setDados(dados.filter((dado) => dado.id !== id));

      if (editandoId === id) {
        cancelarEdicao();
      }
    } catch (err) {
      console.error('Erro ao excluir:', err);
      setErro('Não foi possível excluir a pessoa.');
    }
  }

  useEffect(() => {
    async function buscarDados() {
      try {
        setErro('');
        setCarregando(true);
        const response = await api.get('/dados');
        setDados(response.data)
      } catch (erro) {
        console.error('Erro ao buscar', erro);
        setErro('Não foi possível carregar os dados. Verifique se o servidor está ligado.')
      } finally {
        setCarregando(false);
      }
    }

    buscarDados();
  }, []);

  return (
    <>
      <form onSubmit={salvarPessoa}>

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

        <button type="submit">
          {editandoId === null ? 'Adicionar' : 'Salvar alterações'}
        </button>

        {editandoId !== null && (
          <button type="button" onClick={limparFormulario}>
            Cancelar
          </button>
        )}

      </form>

      {erro && <p style={{ color: 'red' }}>{erro}</p>}

      {carregando ? (
        <p>Carregando...</p>
      ) : dados.length === 0 ? (
        <p>Nenhuma pessoa cadastrada ainda.</p>
      ) : (
        <div>
          <h1>Dados obtidos:</h1>
          {dados.map((dado) => (
            <div key={dado.id}>
              <p>Nome: {dado.nome}</p>
              <p>CPF: {dado.cpf}</p>
              <p>Data de nascimento: {dado.data_nascimento}</p>
              <button type="button" onClick={() => iniciarEdicao(dado)}>
                Editar
              </button>
              <button type="button" onClick={() => excluirPessoa(dado.id)}>
                Excluir
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
}

export default App;