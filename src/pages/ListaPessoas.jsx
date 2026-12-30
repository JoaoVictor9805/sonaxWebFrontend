import { useState, useEffect } from 'react';
import { Link } from 'react-router';
import api from '../service/api';

function ListaPessoas() {
    const [dados, setDados] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState('');

    // --- FUNÇÕES DE API ---
    async function excluirPessoa(id) {
        setErro('');

        try {
            await api.delete(`/dados/${id}`);
            setDados(dados.filter((dado) => dado.id !== id));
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
                setDados(response.data);
            } catch (err) {
                console.error('Erro ao buscar:', err);
                setErro('Não foi possível carregar os dados. Verifique se o servidor está ligado.');
            } finally {
                setCarregando(false);
            }
        }

        buscarDados();
    }, []);

    // --- TELA ---
    return (
        <>
            <h1>Pessoas cadastradas</h1>

            <Link to="/nova">Nova pessoa</Link>

            {erro && <p style={{ color: 'red' }}>{erro}</p>}

            {carregando ? (
                <p>Carregando...</p>
            ) : dados.length === 0 ? (
                <p>Nenhuma pessoa cadastrada ainda.</p>
            ) : (
                <div>
                    {dados.map((dado) => (
                        <div key={dado.id}>
                            <p>Nome: {dado.nome}</p>
                            <p>CPF: {dado.cpf}</p>
                            <p>Data de nascimento: {dado.data_nascimento}</p>

                            <Link to={`/editar/${dado.id}`}>Editar</Link>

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

export default ListaPessoas;