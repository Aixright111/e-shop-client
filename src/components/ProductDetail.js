import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import { getProductDetailApi } from '../api/product';
import './ProductDetail.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDetail();
  }, [id]);

  const fetchDetail = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await getProductDetailApi(id);
      if (res.code === 0 && res.data) {
        setProduct(res.data);
      } else {
        setError(res.message || '获取商品详情失败');
      }
    } catch (err) {
      setError('网络错误，请稍后重试');
    } finally {
      setLoading(false);
    }
  };

  const addToCart = () => {
    alert(`已添加 "${product.name}" 到购物车！`);
  };

  return (
    <div className="detail-container">
      <Navbar />
      <div className="detail-banner">
        <div className="detail-banner-inner">
          <h1>商品详情</h1>
        </div>
      </div>
      <div className="detail-content">
        <button className="detail-back" onClick={() => navigate('/products')}>
          ← 返回商品列表
        </button>

        {loading && (
          <div className="detail-loading">
            <div className="loading-spinner" />
            加载中...
          </div>
        )}

        {error && (
          <div className="detail-error">{error}</div>
        )}

        {!loading && !error && product && (
          <div className="detail-card">
            <div className="detail-image-wrapper">
              <img
                src={product.image || product.imageUrl}
                alt={product.name}
                className="detail-image"
              />
            </div>
            <div className="detail-info">
              <h2 className="detail-name">{product.name}</h2>
              <p className="detail-desc">{product.description}</p>

              <div className="detail-seller">
                <span className="seller-label">卖家信息</span>
                <div className="seller-info">
                  <img
                    src={product.userVO?.avatarUrl || `https://api.dicebear.com/7.x/adventurer/svg?seed=${product.userVO?.username || 'user'}`}
                    alt="卖家头像"
                    className="seller-avatar"
                  />
                  <span className="seller-name">{product.userVO?.username || product.userName || '未知'}</span>
                </div>
              </div>

              <div className="detail-price">¥{product.price}</div>
              <div className="detail-actions">
                <button className="detail-cart-btn" onClick={addToCart}>
                  加入购物车
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default ProductDetail;
