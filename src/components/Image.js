function Image({ product }) {
  return (
    <img
      src={product.image}
      alt={product.name}
      className="product-image"
      onError={(e) => {
        e.target.src =
          "https://via.placeholder.com/280x280/312e81/818cf8?text=" +
          encodeURIComponent(product.name);
      }}
    />
  );
}

export default Image;
