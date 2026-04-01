import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { getProductDetail } from '../api';
import type { Product } from '../types';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      loadProduct(parseInt(id));
    }
  }, [id]);

  const loadProduct = async (productId: number) => {
    try {
      setLoading(true);
      const result = await getProductDetail(productId);
      if (result.code === 0) {
        setProduct(result.data);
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
      <div className="detail-loading">
        <div className="loading-spinner"></div>
        <p>加载中...</p>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="detail-error">
        <p>{error || '商品不存在'}</p>
        <button onClick={() => navigate('/')}>返回首页</button>
      </div>
    );
  }

  return (
    <div className="product-detail">
      {/* 返回按钮 */}
      <Link to="/" className="back-button">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </Link>

      {/* 商品图片 */}
      <div className="detail-image">
        <img src={product.image} alt={product.name} />
      </div>

      {/* 商品信息 */}
      <div className="detail-info">
        <h1 className="detail-name">{product.name}</h1>
        
        <div className="detail-price">
          <span className="price-current">¥{product.price.toFixed(2)}</span>
          {product.originalPrice && product.originalPrice > product.price && (
            <span className="price-original">¥{product.originalPrice.toFixed(2)}</span>
          )}
        </div>

        {product.description && (
          <div className="detail-description">
            <h3>商品介绍</h3>
            <p>{product.description}</p>
          </div>
        )}

        {product.specs && product.specs.length > 0 && (
          <div className="detail-specs">
            <h3>规格参数</h3>
            <table>
              <tbody>
                {product.specs.map((spec, index) => (
                  <tr key={index}>
                    <td className="spec-key">{spec.key}</td>
                    <td className="spec-value">{spec.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {product.brand && (
          <div className="detail-brand">
            <span>品牌</span>
            <strong>{product.brand}</strong>
          </div>
        )}
      </div>

      {/* 底部操作栏 */}
      <div className="detail-actions">
        <a 
          href={`https://api.3tree.top/api/products/${product.id}/buy`}
          className="buy-button"
        >
          立即购买
        </a>
      </div>
    </div>
  );
}

export default ProductDetail;
