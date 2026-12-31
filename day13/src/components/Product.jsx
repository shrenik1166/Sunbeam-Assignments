const Product = ({ id, name, price, children }) => (
  <article className="product-card">    
    <div className="product-heading">
      <h3>{name}</h3>
      <span className="product-id">ID: {id}</span>
    </div>
    <div className="product-details">
      <span className="product-price">Rs. {price.toLocaleString('en-IN')}/-</span>
      <div className="product-tags">{children}</div>
    </div>
  </article>
);

export default Product;
