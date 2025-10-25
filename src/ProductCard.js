import { Card, Button } from 'react-bootstrap';

function ProductCard({ product, addToCart }) {
  return (
    <Card className="amazon-card shadow-sm w-100 h-100">
      <Card.Img 
        variant="top" 
        src={product.image}
        alt={product.name}
        style={{ objectFit: "contain", height: "180px", background: "#fff" }}
      />
      <Card.Body className="d-flex flex-column">
        <Card.Title className="text-center fw-bold">{product.name}</Card.Title>
        <Card.Text className="text-center text-primary fs-5">₹{product.price}</Card.Text>
        <Button
          variant="warning"
          className="mt-auto align-self-center w-100"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </Button>
      </Card.Body>
    </Card>
  );
}

export default ProductCard;
