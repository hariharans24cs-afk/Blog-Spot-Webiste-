import { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';

const CreatePost = ({ editMode = false }) => {
    const { id } = useParams();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }

        if (editMode && id) {
            const fetchPost = async () => {
                try {
                    // Fetch post by id to get existing data.
                    // Instead of slug, for editing we need a way, but let's query the specific ID using a small list trick or modifying backend to accept ID? 
                    // Actually, backend routes GET /slug is used. Let's just use GET /api/v1/posts/:id in backend or fetch all and find. 
                    const token = localStorage.getItem('token');
                    const res = await axios.get(`http://localhost:5000/api/v1/posts`, {
                        headers: { Authorization: `Bearer ${token}` }
                    });
                    const post = res.data.data.find(p => p._id === id);
                    if (post) {
                        setTitle(post.title);
                        setContent(post.content);
                    }
                } catch (err) {
                    console.error(err);
                }
            };
            fetchPost();
        }
    }, [user, navigate, editMode, id]);

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const token = localStorage.getItem('token');
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            };

            if (editMode) {
                await axios.put(`http://localhost:5000/api/v1/posts/${id}`, { title, content }, config);
            } else {
                await axios.post('http://localhost:5000/api/v1/posts', { title, content }, config);
            }
            navigate('/');
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to save post');
            setLoading(false);
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px', padding: '4rem 1.5rem' }}>
            <div className="card">
                <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>{editMode ? 'Edit Post' : 'Create New Post'}</h2>
                {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

                <form onSubmit={onSubmit}>
                    <div className="form-group">
                        <label className="form-label">Post Title</label>
                        <input
                            type="text"
                            className="form-control"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="Enter a captivating title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label">Content</label>
                        <textarea
                            className="form-control"
                            rows="15"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            placeholder="Write your story here..."
                            required
                        ></textarea>
                    </div>

                    <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%', padding: '1rem' }}>
                        {loading ? 'Publishing...' : (editMode ? 'Update Post' : 'Publish Post')}
                    </button>
                    <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)} style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>
                        Cancel
                    </button>
                </form>
            </div>
        </div>
    );
};

export default CreatePost;
