import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMarketData } from "../redux/states";

export default function Home() {
  const dispatch = useDispatch<any>();
  const { coins, isLoading, marketError } = useSelector(
    (state:any) => state.globalState
  );

  useEffect(() => {
    dispatch(fetchMarketData());
  }, [dispatch]);

  if (isLoading) {
    return <div>Loading live market data...</div>;
  }

  if (marketError) {
    return <div>Error loading market data: {marketError}</div>;
  }

  return (
    <div>
      <h1>Crypto Market Dashboard</h1>
      <p>Top 50 Cryptocurrencies by Market Cap</p>

      <table border={1} cellPadding={8}>
        <thead>
          <tr>
            <th># Rank</th>
            <th>Name</th>
            <th>Price (USD)</th>
            <th>24h Change</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {coins.map((coin:any) => (
            <tr key={coin.id}>
              <td>{coin.market_cap_rank}</td>
              <td>
                <img src={coin.image} alt={coin.name} width={20} /> {coin.name} ({coin.symbol.toUpperCase()})
              </td>
              <td>${coin.current_price.toLocaleString()}</td>
              <td style={{ color: coin.price_change_percentage_24h >= 0 ? "green" : "red" }}>
                {coin.price_change_percentage_24h?.toFixed(2)}%
              </td>
              <td>
                <Link to={`/coin/${coin.id}`}>View Details</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}