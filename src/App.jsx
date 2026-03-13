import ProductCard from "./components/productCard/ProductCard";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: "₹1999",
    category: "Electronics",
    image: "https://m.media-amazon.com/images/I/61CGHv6kmWL._SL1500_.jpg",
  },
  {
    id: 2,
    name: "Smart Watch",
    price: "₹2999",
    category: "Gadgets",
    image: "https://m.media-amazon.com/images/I/61ZjlBOp+rL._SL1500_.jpg",
  },
  {
    id: 3,
    name: "Running Shoes",
    price: "₹2499",
    category: "Fashion",
    image: "https://crepdogcrew.com/cdn/shop/products/Artboard1copy4_2.png?v=1755097233&width=2048",
  },
];
const App = () => {

  return (
    <div>
      <ProductCard product={products}/>
    </div>
  )
}

export default App
