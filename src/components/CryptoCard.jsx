export default function CryptoCard({ coin }) {
  return (
    <div>
      <h3>{coin.name} ({coin.symbol})</h3>
      <p>Price: ${coin.price}</p>
      <p>Change: {coin.change24h}%</p>
    </div>
  );
}