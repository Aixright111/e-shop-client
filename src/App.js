import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './components/Login';
import Register from './components/Register';
import User from './components/User';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import AddProduct from './components/AddProduct';
import MessagesBox from './components/MessagesBox';

function App() {
  return (
    <Router>
      <Routes>
        {/* 主页 */}
        <Route path="/" element={<Home />} />
        {/* 商品列表页 */}
        <Route path="/products" element={<Products />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        {/* 登录页 */}
        <Route path="/user/login" element={<Login />} />
        {/* 注册页 */}
        <Route path="/user/register" element={<Register />} />
        {/* 用户信息页 */}
        <Route path="/user" element={<User />} />
        {/* 上架商品页 */}
        <Route path="/product/add" element={<AddProduct />} />
        {/* 消息盒子 */}
        <Route path="/messages" element={<MessagesBox />} />
      </Routes>
    </Router>
  );
}

export default App;
