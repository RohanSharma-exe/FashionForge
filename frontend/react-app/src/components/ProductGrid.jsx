export const ProductGrid = ({ products }) => (
  <section className="grid">
    {products.map((product) => (
      <article className="card" key={product.id}>
        <h3>{product.name}</h3>
        <p>{product.description}</p>
        <strong>
          {product.currency} {Number(product.price).toFixed(2)}
        </strong>
      </article>
    ))}
  </section>
);
