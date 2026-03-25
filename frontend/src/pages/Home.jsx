import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { format } from 'date-fns';

const Home = () => {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchPosts = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/v1/posts');
                setPosts(res.data.data);
            } catch (err) {
                console.error(err);
            }
            setLoading(false);
        };
        fetchPosts();
    }, []);

    if (loading) return <div className="container" style={{ textAlign: 'center', padding: '4rem' }}>Loading posts...</div>;

    return (
        <div className="container">
            <h1 style={{ marginTop: '2rem', fontSize: '2rem', fontWeight: 800 }}>Explore Posts</h1>

            {posts.length === 0 ? (
                <div className="empty-state">
                    <h2>No posts found</h2>
                    <p>Be the first to create a post!</p>
                </div>
            ) : (
                <div className="blog-grid">
                    {posts.map(post => (
                        <Link to={`/post/${post.slug}`} key={post._id} className="card">
                            <h2 className="post-title">{post.title}</h2>
                            <div className="post-meta">
                                <span>By {post.author.name}</span>
                                <span>•</span>
                                <span>{format(new Date(post.createdAt), 'MMM d, yyyy')}</span>
                            </div>
                            <p className="post-content-preview">
                                {post.content}
                            </p>
                            <span className="badge">Read more</span>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Home;
