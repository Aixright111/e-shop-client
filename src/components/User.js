import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './User.css';

function User() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchUserInfo = () => {
      const userInfo = localStorage.getItem('user');
      
      if (!userInfo) {
        navigate('/user/login');
        return;
      }

      try {
        const user = JSON.parse(userInfo);
        if (user && (user.name || user.email)) {
          setUser(user);
        } else {
          setError('用户信息无效');
        }
      } catch (err) {
        setError('用户信息解析失败');
      } finally {
        setLoading(false);
      }
    };

    fetchUserInfo();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/user/login');
  };

  if (loading) {
    return <div className="user-loading">加载中...</div>;
  }

  if (error) {
    return <div className="user-error">{error}</div>;
  }

  return (
    <div className="user-container">
      <div className="user-card">
        <div className="user-header">
          <h2>个人信息</h2>
        </div>

        <div className="user-info">
          <div className="info-item">
            <label>用户名</label>
            <span>{user.name || '未知'}</span>
          </div>

          <div className="info-item">
            <label>用户ID</label>
            <span>{user.id}</span>
          </div>

          <div className="info-item">
            <label>邮箱</label>
            <span>{user.email}</span>
          </div>

          <div className="info-item">
            <label>注册时间</label>
            <span>{user.createdAt || '未知'}</span>
          </div>
        </div>

        <div className="user-actions">
          <button className="logout-btn" onClick={handleLogout}>退出登录</button>
        </div>
      </div>
    </div>
  );
}

export default User;
