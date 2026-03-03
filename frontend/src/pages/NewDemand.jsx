import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../api/axios';

export default function NewDemand() {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [category, setCategory] = useState('OUTROS');
    const [location, setLocation] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            await api.post('/demands', { title, description, category, location });
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Erro ao criar demanda');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="glass-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ marginBottom: '2rem' }}>Registrar Nova Demanda</h2>
            {error && <div className="alert alert-error">{error}</div>}

            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label>Título do problema (mínimo 5 caracteres)</label>
                    <input
                        type="text"
                        className="form-control"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        required
                    />
                </div>

                <div className="form-group">
                    <label>Categoria</label>
                    <select className="form-control" value={category} onChange={e => setCategory(e.target.value)}>
                        <option value="AGUA">Água / Saneamento</option>
                        <option value="ILUMINACAO">Iluminação Pública</option>
                        <option value="BURACOS_VIAS">Buracos / Vias</option>
                        <option value="SAUDE">Saúde</option>
                        <option value="OUTROS">Outros</option>
                    </select>
                </div>

                <div className="form-group">
                    <label>Localização (opcional)</label>
                    <input
                        type="text"
                        className="form-control"
                        value={location}
                        onChange={e => setLocation(e.target.value)}
                        placeholder="Ex: Rua das Flores, 123 - Centro"
                    />
                </div>

                <div className="form-group">
                    <label>Descrição detalhada (mínimo 20 caracteres)</label>
                    <textarea
                        className="form-control"
                        value={description}
                        onChange={e => setDescription(e.target.value)}
                        required
                    />
                </div>

                <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '2rem' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => navigate('/')}>Cancelar</button>
                    <button type="submit" className="btn" disabled={loading}>
                        {loading ? 'Aguarde...' : 'Publicar Demanda'}
                    </button>
                </div>
            </form>
        </div>
    );
}
