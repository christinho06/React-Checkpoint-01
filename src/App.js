import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { Container, Badge, Row, Col } from "react-bootstrap";

import Name        from "./components/Name";
import Price       from "./components/Price";
import Description from "./components/Description";
import Image       from "./components/Image";
import products    from "./product";

const firstName = "Ondziel";

function App() {
  const [cart, setCart]       = useState([]);
  const [search, setSearch]   = useState("");
  const [cartOpen, setCartOpen] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const exists = prev.find((item) => item.id === product.id);
      if (exists) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app-bg">

      {/* ── NAVBAR ── */}
      <nav className="navbar-custom">
        <span className="navbar-brand-text">👟 SneakerShop</span>

        {/* Barre de recherche */}
        <div className="search-wrapper">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder="Rechercher un article..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {search && (
            <button className="search-clear" onClick={() => setSearch("")}>✕</button>
          )}
        </div>

        {/* Icône panier */}
        <button className="cart-btn" onClick={() => setCartOpen(!cartOpen)}>
          🛒
          {totalItems > 0 && (
            <span className="cart-count">{totalItems}</span>
          )}
        </button>
      </nav>

      {/* ── PANNEAU PANIER ── */}
      {cartOpen && (
        <div className="cart-panel">
          <div className="cart-header">
            <h5>Mon Panier</h5>
            <button className="cart-close" onClick={() => setCartOpen(false)}>✕</button>
          </div>

          {cart.length === 0 ? (
            <p className="cart-empty">Ton panier est vide.</p>
          ) : (
            <>
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img"
                    onError={(e) => { e.target.style.display = "none"; }} />
                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-price">
                      {(item.price * item.qty).toLocaleString("fr-FR")} FCFA
                      <span className="cart-item-qty"> x{item.qty}</span>
                    </p>
                  </div>
                  <button className="cart-item-remove" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              ))}

              <div className="cart-total">
                Total : <strong>{totalPrice.toLocaleString("fr-FR")} FCFA</strong>
              </div>
              <button className="btn-checkout">Passer la commande</button>
            </>
          )}
        </div>
      )}

      <Container className="py-5">

        {/* ── BIENVENUE ── */}
        <div className="greeting-box mb-5">
          {firstName ? (
            <>
              <img
                src={`https://api.dicebear.com/7.x/thumbs/svg?seed=${firstName}&backgroundColor=312e81`}
                alt="avatar"
                className="greeting-avatar"
              />
              <p className="greeting-text">
                Bonjour, <span className="greeting-name">{firstName}</span> !
              </p>
            </>
          ) : (
            <p className="greeting-text">Bonjour !</p>
          )}
        </div>

        {/* ── TITRE ── */}
        <h1 className="section-title">Nos Sneakers</h1>
        <p className="section-sub">
          {filtered.length} article{filtered.length > 1 ? "s" : ""} trouvé{filtered.length > 1 ? "s" : ""}
        </p>

        {/* ── GRILLE DE PRODUITS ── */}
        {filtered.length === 0 ? (
          <p className="no-result">Aucun article ne correspond à "{search}"</p>
        ) : (
          <Row className="g-4 justify-content-center">
            {filtered.map((product) => (
              <Col key={product.id} xs={12} sm={6} lg={4}>
                <div className="product-card">

                  <div className="image-wrapper">
                    <Badge className={`badge-tag badge-${product.badge.toLowerCase()}`}>
                      {product.badge}
                    </Badge>
                    <Image product={product} />
                  </div>

                  <div className="card-body-custom">
                    <Name        product={product} />
                    <Price       product={product} />
                    <hr className="divider" />
                    <Description product={product} />

                    <button
                      className="btn-add"
                      onClick={() => addToCart(product)}
                    >
                      🛒 Ajouter au panier
                    </button>
                  </div>

                </div>
              </Col>
            ))}
          </Row>
        )}
      </Container>
    </div>
  );
}

export default App;
