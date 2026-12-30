import Product from './components/Product';
import CounterV1 from './components/CounterV1';
import './App.css';

function App() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <h1>Hello, React!</h1>
        <p>This is my second react application.</p>
      </header>

      <div className="content-layout">
        <section className="products-section" aria-labelledby="products-heading">
          <div className="section-title">
            <h2 id="products-heading">Products</h2>
            <p>Some devices we have in stock.</p>
          </div>
          <div className="product-grid">
            <Product id={1} name="iPhone 17" price={120000}>
              <span className="tag tag-sale">Best Seller</span>
              <span className="tag">Sale</span>
            </Product>
            <Product id={2} name="Mac Book Pro" price={230000}>
              <span className="tag">Popular</span>
            </Product>
          </div>
        </section>
        <div className="counter-column">
          <CounterV1 />
        </div>
      </div>
    </main>
  );
}

export default App;
