import { Row, Col } from 'react-bootstrap';
import ProductCard from './ProductCard';

function ProductGrid({ products, addToCart }) {
  return (
    <Row xs={1} sm={2} md={3} lg={4} className="g-4" id="products">
      {products.map(product => (
        <Col key={product.id} className="d-flex align-items-stretch">
          <ProductCard product={product} addToCart={addToCart} />
        </Col>
      ))}
    </Row>
  );
}

export default ProductGrid;
