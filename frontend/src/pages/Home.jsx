import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const categoryColors = {
    AGUA: 'rgba(56, 189, 248, 0.2)',
    ILUMINACAO: 'rgba(253, 224, 71, 0.2)',
    BURACOS_VIAS: 'rgba(251, 146, 60, 0.2)',
    SAUDE: 'rgba(248, 113, 113, 0.2)',
    OUTROS: 'rgba(156, 163, 175, 0.2)',
};

export default function Home() {
    const [demands, setDemands] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDemands = async () => {
            try {
                const { data } = await api.get('/demands');
                setDemands(data);
            } catch (error) {
                console.error('Erro ao buscar demandas', error);
            } finally {
                setLoading(false);
            }
        };
        fetchDemands();
    }, []);

    if (loading) return <div>Carregando demandas...</div>;

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h2>Demandas Recentes</h2>
                <Link to="/nova-demanda" className="btn">Criar Nova Demanda</Link>
            </div>

            {demands.length === 0 ? (
                <div className="glass-card" style={{ textAlign: 'center', padding: '3rem' }}>
                    <h3 style={{ color: 'var(--text-secondary)' }}>Nenhuma demanda registrada ainda</h3>
                </div>
            ) : (
                <div className="demand-list">
                    {demands.map(demand => (
                        <Link to={`/demanda/${demand.id}`} key={demand.id} className="glass-card demand-card">
                            <h3>{demand.title}</h3>
                            <p>{demand.description}</p>

                            <div className="demand-meta">
                                <span className="badge" style={{ backgroundColor: categoryColors[demand.category] || categoryColors.OUTROS }}>
                                    {demand.category}
                                </span>
                                <span>👤 Por: {demand.user?.name}</span>
                                <span>💬 {demand._count?.comments || 0} comentários</span>
                                <span>📅 {new Date(demand.createdAt).toLocaleDateString()}</span>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
