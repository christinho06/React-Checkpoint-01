function Price({ product }) {
  return (
    <p className="product-price">
      {product.price.toLocaleString("fr-FR")} <span className="currency">FCFA</span>
    </p>
  );
}

export default Price;
