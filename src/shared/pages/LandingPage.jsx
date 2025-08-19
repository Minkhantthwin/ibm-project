export default function LandingPage() {
  return (
    <div className="landing">
      <section className="hero" style={{backgroundImage:'url(https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=1600&auto=format&fit=crop)', backgroundSize:'cover', backgroundPosition:'center'}}>
        <div className="container hero-inner" style={{backdropFilter:'blur(2px)'}}>
          <div className="hero-copy" style={{background:'rgba(255,255,255,.8)', padding:24, borderRadius:12}}>
            <h1>Paradise Nursery Shopping</h1>
            <p>
              Paradise Nursery brings nature to your home with healthy houseplants and easy care guides.
              Explore our curated selection and enjoy fast, careful delivery.
            </p>
            <div className="cta-group">
              <a href="/products" className="btn btn-primary">Get Started</a>
              <a href="#about" className="btn btn-secondary">Learn More</a>
            </div>
          </div>
          <div className="hero-art" aria-hidden>
            <div className="leaf leaf-a"></div>
            <div className="leaf leaf-b"></div>
            <div className="leaf leaf-c"></div>
          </div>
        </div>
      </section>

      <section id="products" className="section products">
        <div className="container">
          <h2>Best Sellers</h2>
          <div className="grid">
            {[
              { id: 1, name: 'Monstera Deliciosa', price: 39.99 },
              { id: 2, name: 'Snake Plant', price: 24.99 },
              { id: 3, name: 'Fiddle Leaf Fig', price: 49.99 },
              { id: 4, name: 'ZZ Plant', price: 29.99 },
              { id: 5, name: 'Aloe Vera', price: 14.99 },
              { id: 6, name: 'Pothos Marble Queen', price: 19.99 },
            ].map((p) => (
              <div key={p.id} className="card product-card">
                <div className="product-thumb" />
                <h3>{p.name}</h3>
                <p className="price">${p.price.toFixed(2)}</p>
                <a className="btn btn-outline" href="/products">View product</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="section about">
        <div className="container">
          <h2>About Paradise Nursery</h2>
          <p>
            We source plants directly from trusted growers to ensure quality and longevity. 
            Our team provides simple, science-backed care tips to keep your plants thriving.
          </p>
        </div>
      </section>

      <section id="contact" className="section contact">
        <div className="container">
          <h2>Get in Touch</h2>
          <p>Email: hello@paradisenursery.com</p>
        </div>
      </section>
    </div>
  )
}
