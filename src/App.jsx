import './App.css';

// Product data — a simple JavaScript array of objects
const products = [
  {
    id: 1,
    name: 'Wireless Headphones',
    price: 59.99,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1567928513899-997d98489fbd?w=400&h=300&fit=crop&auto=format&q=80',
  },
  {
    id: 2,
    name: 'Running Shoes',
    price: 79.99,
    category: 'Footwear',
    image:
      'https://images.unsplash.com/photo-1562183241-b937e95585b6?w=400&h=300&fit=crop&auto=format&q=80',
  },
  {
    id: 3,
    name: 'Coffee Maker',
    price: 45.5,
    category: 'Home Appliances',
    image:
      'https://images.unsplash.com/photo-1746289573063-2bee3bd96667?w=400&h=300&fit=crop&auto=format&q=80',
  },
  {
    id: 4,
    name: 'Backpack',
    price: 34.99,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1603504567672-bc39a18c3371?w=400&h=300&fit=crop&auto=format&q=80',
  },
  {
    id: 5,
    name: 'Smart Watch',
    price: 129.0,
    category: 'Electronics',
    image:
      'https://images.unsplash.com/photo-1722153105551-cfea928e80de?w=400&h=300&fit=crop&auto=format&q=80',
  },
  {
    id: 6,
    name: 'Desk Lamp',
    price: 22.75,
    category: 'Home & Office',
    image:
      'https://images.unsplash.com/photo-1609842584868-ac6620dada7b?w=400&h=300&fit=crop&auto=format&q=80',
  },
  {
    id: 7,
    name: 'Yoga Mat',
    price: 19.99,
    category: 'Fitness',
    image:
      'https://images.unsplash.com/photo-1646239646963-b0b9be56d6b5?w=400&h=300&fit=crop&auto=format&q=80',
  },
  {
    id: 8,
    name: 'Sunglasses',
    price: 24.99,
    category: 'Accessories',
    image:
      'https://images.unsplash.com/photo-1523884156331-22cc4f5df98d?w=400&h=300&fit=crop&auto=format&q=80',
  },
];

// Reusable ProductCard component
// Receives a single product object as a prop and displays its details
function ProductCard({ product }) {
  return (
    <div className="product-card">
      <div className="product-image-wrapper">
        <img
          src={product.image}
          alt={product.name}
          className="product-image"
        />
      </div>
      <div className="product-info">
        <span className="product-category">{product.category}</span>
        <h3 className="product-name">{product.name}</h3>
        <p className="product-price">${product.price.toFixed(2)}</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Product List</h1>
        <p>Browse our collection of products below</p>
      </header>

      <main className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </main>
    </div>
  );
}

export default App;
