import { useState, useEffect, useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../api/axios';
import { AuthContext } from '../AuthContext';

const categoryColors = {
    AGUA: 'rgba(56, 189, 248, 0.2)',
    ILUMINACAO: 'rgba(253, 224, 71, 0.2)',
    BURACOS_VIAS: 'rgba(251, 146, 60, 0.2)',
    SAUDE: 'rgba(248, 113, 113, 0.2)',
    OUTROS: 'rgba(156, 163, 175, 0.2)',
};

export default function DemandDetail() {
    const { id } = useParams();
    const [demand, setDemand] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [commentContent, setCommentContent] = useState('');
    const [commenting, setCommenting] = useState(false);
    const [commentError, setCommentError] = useState('');

    const { user } = useContext(AuthContext);

    useEffect(() => {
        const fetchDemand = async () => {
            try {
                const { data } = await api.get(`/demands/${id}`);
                setDemand(data);
            } catch (err) {
                setError('Erro ao carregar os detalhes da demanda');
            } finally {
                setLoading(false);
            }
        };
        fetchDemand();
    }, [id]);

    const handleAddComment = async (e) => {
        e.preventDefault();
        if (!commentContent.trim()) return;

        setCommentError('');
        setCommenting(true);
        try {
            const { data } = await api.post(`/demands/${id}/comments`, { content: commentContent });
            setDemand({ ...demand, comments: [...demand.comments, data] });
            setCommentContent('');
        } catch (err) {
            setCommentError(err.response?.data?.error || 'Erro ao enviar comentário');
        } finally {
            setCommenting(false);
        }
    };

    if (loading) return <div>Carregando demanda...</div>;
    if (error) return <div className="alert alert-error">{error}</div>;
    if (!demand) return <div>Demanda não encontrada</div>;

    return (
        <div style={{ maxWidth: '800px', margin: '0 auto' }}>
            <Link to="/" style={{ display: 'inline-block', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
                &larr; Voltar para a Home
            </Link>

            <div className="glass-card" style={{ marginBottom: '2rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <h2>{demand.title}</h2>
                    <span className="badge" style={{ backgroundColor: categoryColors[demand.category] || categoryColors.OUTROS }}>
                        {demand.category}
                    </span>
                </div>

                <p style={{ fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '1.5rem' }}>
                    {demand.description}
                </p>

                <div className="demand-meta" style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                    <span>📍 {demand.location || 'Sem localização'}</span>
                    <span>👤 {demand.user?.name}</span>
                    <span>📅 {new Date(demand.createdAt).toLocaleString()}</span>
                </div>
            </div>

            <h3>Comentários ({demand.comments?.length || 0})</h3>

            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {demand.comments?.map(comment => (
                    <div key={comment.id} className="glass-card" style={{ padding: '1.5rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                            <span style={{ fontWeight: '600' }}>{comment.user?.name}</span>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                                {new Date(comment.createdAt).toLocaleString()}
                            </span>
                        </div>
                        <p style={{ margin: 0, color: 'var(--text-primary)' }}>{comment.content}</p>
                    </div>
                ))}
                {(!demand.comments || demand.comments.length === 0) && (
                    <p style={{ color: 'var(--text-secondary)' }}>Nenhum comentário ainda. Seja o primeiro a comentar!</p>
                )}
            </div>

            <div className="glass-card" style={{ marginTop: '2rem', padding: '1.5rem' }}>
                {user ? (
                    <form onSubmit={handleAddComment}>
                        <h4 style={{ marginBottom: '1rem' }}>Adicionar Comentário</h4>
                        {commentError && <div className="alert alert-error">{commentError}</div>}
                        <div className="form-group" style={{ marginBottom: '1rem' }}>
                            <textarea
                                className="form-control"
                                placeholder="Escreva seu comentário (mínimo 3 caracteres)..."
                                value={commentContent}
                                onChange={e => setCommentContent(e.target.value)}
                                required
                                style={{ minHeight: '80px' }}
                            />
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button type="submit" className="btn" disabled={commenting || commentContent.length < 3}>
                                {commenting ? 'Enviando...' : 'Comentar'}
                            </button>
                        </div>
                    </form>
                ) : (
                    <div style={{ textAlign: 'center' }}>
                        <p>Faça login para adicionar um comentário na demanda.</p>
                        <Link to="/login" className="btn">Fazer Login</Link>
                    </div>
                )}
            </div>
        </div>
    );
}
