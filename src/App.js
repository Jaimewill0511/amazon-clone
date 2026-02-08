import './App.css';

const categories = [
  {
    id: 1,
    title: 'Refresh your home office',
    description: 'Ergonomic chairs, dual monitors, and desk accessories.',
    cta: 'Shop office essentials',
  },
  {
    id: 2,
    title: 'Deals in electronics',
    description: 'Headphones, smart home devices, and more with fast delivery.',
    cta: 'See more electronics deals',
  },
  {
    id: 3,
    title: 'Fashion favorites',
    description: 'Seasonal looks for everyone in the family.',
    cta: 'Explore fashion',
  },
  {
    id: 4,
    title: 'Gaming spotlight',
    description: 'Consoles, accessories, and top new releases.',
    cta: 'Level up your setup',
  },
];

const products = [
  {
    id: 1,
    name: 'Echo Dot (5th Gen)',
    price: '$49.99',
    badge: 'Best Seller',
  },
  {
    id: 2,
    name: 'Kindle Paperwhite',
    price: '$129.99',
    badge: 'Limited time deal',
  },
  {
    id: 3,
    name: 'Fire TV Stick 4K',
    price: '$39.99',
    badge: 'Streaming favorite',
  },
  {
    id: 4,
    name: 'Instant Pot Duo 7-in-1',
    price: '$89.99',
    badge: 'Kitchen essential',
  },
  {
    id: 5,
    name: 'Noise Cancelling Headphones',
    price: '$199.99',
    badge: 'Top rated',
  },
  {
    id: 6,
    name: 'Apple Watch Series 9',
    price: '$329.00',
    badge: 'New arrival',
  },
];

function App() {
  return (
    <div className="app">
      <header className="top-bar">
        <div className="logo">amazon</div>
        <button className="deliver-to">
          <span className="deliver-label">Deliver to</span>
          <span className="deliver-location">Seattle 98101</span>
        </button>
        <div className="search">
          <select aria-label="Search department" defaultValue="all">
            <option value="all">All</option>
            <option value="electronics">Electronics</option>
            <option value="books">Books</option>
            <option value="fashion">Fashion</option>
            <option value="home">Home</option>
          </select>
          <input type="text" placeholder="Search Amazon" aria-label="Search Amazon" />
          <button className="search-button" type="button">
            Search
          </button>
        </div>
        <nav className="top-actions">
          <button type="button">
            <span className="action-top">Hello, sign in</span>
            <span className="action-bottom">Account & Lists</span>
          </button>
          <button type="button">
            <span className="action-top">Returns</span>
            <span className="action-bottom">& Orders</span>
          </button>
          <button type="button" className="cart">
            <span className="cart-count">2</span>
            <span className="action-bottom">Cart</span>
          </button>
        </nav>
      </header>

      <div className="sub-nav">
        <button type="button" className="menu">
          ☰ All
        </button>
        <a href="/">Today&apos;s Deals</a>
        <a href="/">Customer Service</a>
        <a href="/">Registry</a>
        <a href="/">Gift Cards</a>
        <a href="/">Sell</a>
      </div>

      <main>
        <section className="hero">
          <div className="hero-content">
            <p className="hero-eyebrow">New deals every day</p>
            <h1>Upgrade your everyday with Amazon Clone</h1>
            <p>
              Discover curated collections, lightning deals, and fast delivery for everything you
              need this week.
            </p>
            <div className="hero-actions">
              <button type="button" className="primary">
                Shop deals
              </button>
              <button type="button" className="secondary">
                View recommendations
              </button>
            </div>
          </div>
          <div className="hero-card">
            <p className="hero-card-title">Prime Picks</p>
            <p className="hero-card-text">Free delivery on millions of items with Prime.</p>
            <button type="button">Try Prime</button>
          </div>
        </section>

        <section className="category-grid">
          {categories.map((category) => (
            <article key={category.id} className="category-card">
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <button type="button">{category.cta}</button>
            </article>
          ))}
        </section>

        <section className="product-section">
          <div className="product-header">
            <h2>Trending picks for you</h2>
            <button type="button">See all</button>
          </div>
          <div className="product-grid">
            {products.map((product) => (
              <article key={product.id} className="product-card">
                <div className="product-image" aria-hidden="true">
                  <span>{product.badge}</span>
                </div>
                <div className="product-info">
                  <h4>{product.name}</h4>
                  <p>{product.price}</p>
                  <button type="button">Add to cart</button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <div>
          <h4>Get to Know Us</h4>
          <ul>
            <li>Careers</li>
            <li>Blog</li>
            <li>About Amazon Clone</li>
            <li>Investor Relations</li>
          </ul>
        </div>
        <div>
          <h4>Make Money with Us</h4>
          <ul>
            <li>Sell products</li>
            <li>Sell apps</li>
            <li>Become an Affiliate</li>
            <li>Advertise Your Products</li>
          </ul>
        </div>
        <div>
          <h4>Amazon Payment Products</h4>
          <ul>
            <li>Amazon Rewards Visa</li>
            <li>Amazon Store Card</li>
            <li>Amazon Business Card</li>
            <li>Shop with Points</li>
          </ul>
        </div>
      </footer>
    </div>
  );
}

export default App;
