import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router';
import api from '../service/api';

function FormPessoa() {
    const { id } = useParams();
    const navigate = useNavigate();
    const modoEdicao = Boolean(id);

    const [nome, setNome] = useState('');
    const [cpf, setCPF] = useState('');
    const [data_nascimento, setData] = useState('');

    const [carregando, setCarregando] = useState(modoEdicao);
    const [erroCarregamento, setErroCarregamento] = useState('');
    const [erro, setErro] = useState('');

    // --- FUNÇÕES DE API ---
    useEffect(() => {
        if (!modoEdicao) {
            setNome('');
            setCPF('');
            setData('');
            setErro('');
            setErroCarregamento('');
            setCarregando(false);
            return;
        }

        async function buscarPessoa() {
            try {
                setErro('');
                setErroCarregamento('');
                setCarregando(true);
                const response = await api.get(`/dados/${id}`);
                setNome(response.data.nome);
                setCPF(response.data.cpf);
                setData(response.data.data_nascimento);
            } catch (err) {
                console.error('Erro ao buscar pessoa:', err);
                setErroCarregamento('Pessoa não encontrada ou erro ao conectar no servidor.');
            } finally {
                setCarregando(false);
            }
        }

        buscarPessoa();
    }, [id, modoEdicao]);

    async function salvarPessoa(evento) {
        evento.preventDefault();
        setErro('');

        const pessoa = {
            nome: nome,
            cpf: cpf,
            data_nascimento: data_nascimento
        };

        try {
            if (modoEdicao) {
                await api.put(`/dados/${id}`, pessoa);
            } else {
                await api.post('/dados', pessoa);
            }

            navigate('/');
        } catch (err) {
            console.error('Erro ao salvar:', err);
            setErro('Não foi possível salvar. Confira os campos e se o servidor está ligado.');
        }
    }

    // --- TELA ---
    if (carregando) {
        return <p>Carregando dados da pessoa...</p>;
    }

    if (erroCarregamento) {
        return (
            <>
                <p style={{ color: 'red' }}>{erroCarregamento}</p>
                <Link to="/">Voltar para a lista</Link>
            </>
        );
    }

    return (
        <>
            <h1>{modoEdicao ? 'Editar pessoa' : 'Nova pessoa'}</h1>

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
                    {modoEdicao ? 'Salvar alterações' : 'Adicionar'}
                </button>

                <button type="button" onClick={() => navigate('/')}>
                    Cancelar
                </button>
            </form>

            {erro && <p style={{ color: 'red' }}>{erro}</p>}
        </>
    );
}

export default FormPessoa;