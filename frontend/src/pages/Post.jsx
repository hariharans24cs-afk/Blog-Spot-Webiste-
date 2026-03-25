import { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';
import { AuthContext } from '../context/AuthContext';
import { Edit, Trash2 } from 'lucide-react';

const Post = () => {
    const { slug } = useParams();
    const [post, setPost] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useContext(AuthContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchPost = async () => {
            try {
                const res = await axios.get(`http://localhost:5000/api/v1/posts/${slug}`);
                setPost(res.data.data);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchPost();
    }, [slug]);

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this post?')) {
            try {
                const token = localStorage.getItem('token');
                await axios.delete(`http://localhost:5000/api/v1/posts/${post._id}`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });
                navigate('/');
            } catch (err) {
                console.error(err);
                alert('Error deleting post');
            }
        }
    };

    if (loading) return <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>Loading post...</div>;
    if (!post) return <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>Post not found</div>;

    const canEdit = user && (user.id === post.author._id || user.role === 'admin');

    return (
        <div className="container">
            <header className="post-header">
                <span className="badge" style={{ marginBottom: '1rem' }}>Article</span>
                <h1 className="post-header-title">{post.title}</h1>
                <div className="post-meta" style={{ justifyContent: 'center' }}>
                    <span>By {post.author.name}</span>
                    <span>•</span>
                    <span>{format(new Date(post.createdAt), 'MMMM d, yyyy')}</span>
                </div>

                {canEdit && (
                    <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', marginTop: '2rem' }}>
                        <Link to={`/edit-post/${post._id}`} className="btn btn-primary">
                            <Edit size={16} /> Edit
                        </Link>
                        <button onClick={handleDelete} className="btn btn-danger">
                            <Trash2 size={16} /> Delete
                        </button>
                    </div>
                )}
            </header>

            <div className="post-body">
                {post.content}
            </div>
        </div>
    );
};

export default Post;
