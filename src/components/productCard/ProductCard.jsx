import "./ProductCard.css";

const ProductCard = ({ product }) => {
  return (
    <div className="product-section">

      <h1 className="title">Our Products</h1>

      <div className="product-container">
        {product.map((product) => (
          <div className="card" key={product.id}>

            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />

            <h2>{product.name}</h2>

            <p className="category">{product.category}</p>

            <p className="price">{product.price}</p>

            <button className="cart-btn">Add To Cart</button>

          </div>
        ))}
      </div>

    </div>
  );
};

export default ProductCard;