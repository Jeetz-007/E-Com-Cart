export default function Products({ products, addToCart }) {
  return (
    <section className="products">
      <h2>Products</h2>
      <div className="grid">
        {products.map(p => (
            <div key={p._id} className="card">
                <div className="card-body">
                <h3>{p.name}</h3>
                <p>₹{p.price.toFixed(0)}</p>
                <button onClick={() => addToCart(p._id, 1)}>Add to cart</button>
                </div>
            </div>
            ))}
      </div>
    </section>
  );
}
