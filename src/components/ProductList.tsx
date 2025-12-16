import React from 'react';
import { Card, Row, Col } from 'antd';

// 假设这里是从某个API获取的产品数据
const products = [
  {
    id: 1,
    name: 'Product 1',
    image: 'https://placehold.co/300x300?text=Product+1',
  },
  // 其他产品数据...
];

const ProductList: React.FC = () => {
  return (
    <div>
      <h2>New Products</h2>
      <Row gutter={[16, 16]}>
        {/* 遍历products数组，为每个产品创建一个Card */}
        {products.map((product) => (
          <Col key={product.id} span={6}>
            <Card
              cover={<img alt={product.name} src={product.image} />}
              title={product.name}
            />
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default ProductList;