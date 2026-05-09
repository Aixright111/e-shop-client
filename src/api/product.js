const BASE_URL = 'http://localhost:8080/products';

/**
 * 上架商品
 * @param {Object} productData - 商品数据 { name, price, imageUrl }
 * @param {string} token - 认证令牌
 * @returns {Promise} - 返回 { code, message, data } 格式的响应
 */
export async function addProductApi(productData, token) {
  const res = await fetch(`${BASE_URL}/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: productData.name,
      price: productData.price,
      imageUrl: productData.imageUrl,
    }),
  });
  return res.json();
}

/**
 * 获取商品详情
 * @param {number} id - 商品ID
 * @returns {Promise} - 返回 { code, message, data } 格式的响应
 */
export async function getProductDetailApi(id) {
  const res = await fetch(`${BASE_URL}/details/${id}`, {
    method: 'GET',
    headers: { 'Content-Type': 'application/json' },
  });
  return res.json();
}

/**
 * 分页获取商品列表
 * @param {number} page - 页码（从0开始）
 * @param {number} size - 每页数量
 * @returns {Promise} - 返回 { code, message, data } 格式的响应
 *   data 包含 { content, totalPages, totalElements, number, size }
 */
export async function getProductsApi(page = 0, size = 10) {
  const res = await fetch(`${BASE_URL}/list`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ pageNum: page + 1, pageSize: size }),
  });
  return res.json();
}
