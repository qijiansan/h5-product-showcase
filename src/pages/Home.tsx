import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getRecommendedProducts } from '../api';
import type { Product } from '../types';
import './Home.css';

function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    try {
      setLoading(true);
      const result = await getRecommendedProducts(1, 20);
      if (result.code === 0) {
        setProducts(result.data.list);
      } else {
        setError(result.message || '加载失败');
      }
    } catch (err) {
      setError('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="home-loading">
        <div className="loading-spinner"></div>
        <p>加载中...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="home-error">
        <p>{error}</p>
        <button onClick={loadProducts}>重试</button>
      </div>
    );
  }

  return (
    <div className="home">
      <header className="home-header">
        <h1>精选推荐</h1>
        <p className="home-subtitle">发现好物，品质生活</p>
      </header>

      <div className="product-grid">
        {products.map((product) => (
          <Link
            key={product.id}
            to={`/product/${product.id}`}
            className="product-card"
          >
            <div className="product-image">
              <img src={product.image} alt={product.name} loading="lazy" />
            </div>
            <div className="product-info">
              <h3 className="product-name">{product.name}</h3>
              <p className="product-desc">{product.description}</p>
              <div className="product-price">
                <span className="price-current">¥{product.price.toFixed(2)}</span>
                {product.originalPrice && product.originalPrice > product.price && (
                  <span className="price-original">¥{product.originalPrice.toFixed(2)}</span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      {products.length === 0 && (
        <div className="empty-state">
          <p>暂无推荐商品</p>
        </div>
      )}
    </div>
  );
}

export default Home;
