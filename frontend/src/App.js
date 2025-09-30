import React, { useEffect, useState } from 'react';
import './App.css';

function App() {
  const [prices, setPrices] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const response = await fetch('/api/prices');
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        setPrices(data);
      } catch (error) {
        setError(error);
        console.error("Error fetching prices:", error);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 30000); // Refresh every 30 seconds

    return () => clearInterval(interval);
  }, []);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (!prices) {
    return <div>Loading prices...</div>;
  }

  return (
    <div className="App">
      <header className="App-header">
        <h1>Live Crypto Prices</h1>
        <div className="price-list">
          {Object.entries(prices).map(([crypto, data]) => (
            <div key={crypto} className="crypto-item">
              <h2>{crypto.charAt(0).toUpperCase() + crypto.slice(1)}</h2>
              <p>Price: ${data.usd}</p>
            </div>
          ))}
        </div>
      </header>
    </div>
  );
}

export default App;
