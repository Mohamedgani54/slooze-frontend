import products from "../data/products";
import Navbar from "../components/Navbar";

function Products() {
  return (
    <>
      <Navbar />
      <div className="container">
        <h1>Products</h1>
        <ul>
          {products.map((p) => (
            <li key={p.id}>
              {p.name} - ₹{p.price}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default Products;
