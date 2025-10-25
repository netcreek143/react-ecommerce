import { ListGroup, Button, Badge } from 'react-bootstrap';

function Cart({ cart, addToCart, removeFromCart }) {
  const total = cart.reduce((a, c) => a + c.price * c.qty, 0);

  return (
    <div className="mt-5" id="cart">
      <h3>Shopping Cart</h3>
      {cart.length === 0 && <p>Your cart is empty</p>}
      <ListGroup>
        {cart.map(item => (
          <ListGroup.Item key={item.id} className="d-flex justify-content-between align-items-center">
            <div>
              <span className="fw-bold">{item.name}</span> <Badge bg="secondary">x{item.qty}</Badge>
              <div>₹{item.price} each</div>
            </div>
            <div>
              <Button variant="outline-success" size="sm" onClick={() => addToCart(item)}>+</Button>{' '}
              <Button variant="outline-danger" size="sm" onClick={() => removeFromCart(item)}>-</Button>
            </div>
          </ListGroup.Item>
        ))}
      </ListGroup>
      {cart.length > 0 && (
        <h5 className="mt-3">Total: ₹{total.toFixed(2)}</h5>
      )}
    </div>
  );
}

export default Cart;
