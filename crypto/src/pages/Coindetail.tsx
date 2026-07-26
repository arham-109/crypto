import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { fetchCoinDetail, addToPortfolio } from "../redux/states";

export default function CoinDetail() {
  const { id } = useParams<{ id: string }>();

  const dispatch = useDispatch<AppDispatch>();

  const [amount, setAmount] = useState<number>(1);

  const { selectedCoin, isLoading, marketError } = useSelector(
    (state: RootState) => state.globalState,
  );

  useEffect(() => {
    if (id) {
      dispatch(fetchCoinDetail({ coinId: id }));
    }
  }, [dispatch, id]);

  if (isLoading) return <div>Loading coin details...</div>;
  if (marketError) return <div>Error loading details: {marketError}</div>;
  if (!selectedCoin) return <div>No coin data found.</div>;

  const { name, symbol, image, market_data, description } = selectedCoin;

  const handleBuy = (e: React.FormEvent) => {
    e.preventDefault();
    if (amount <= 0) return;

    dispatch(
      addToPortfolio({
        id: selectedCoin.id,
        name: selectedCoin.name,
        symbol: selectedCoin.symbol,
        image: image?.large || "",
        amount: Number(amount),
        buyPrice: market_data?.current_price?.usd || 0,
      }),
    );

    alert(`Added ${amount} ${symbol.toUpperCase()} to your portfolio!`);
  };

  return (
    <div>
      <Link to="/">← Back to Dashboard</Link>
      <div style={{ marginTop: "20px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <img src={image?.large} alt={name} width={50} />
          <h1>
            {name} ({symbol?.toUpperCase()})
          </h1>
        </div>

        <h2>${market_data?.current_price?.usd?.toLocaleString()}</h2>
        <p
          style={{
            color:
              market_data?.price_change_percentage_24h >= 0 ? "green" : "red",
          }}
        >
          24h Change: {market_data?.price_change_percentage_24h?.toFixed(2)}%
        </p>
        <div
          style={{
            border: "1px solid #ccc",
            padding: "15px",
            margin: "20px 0",
            maxWidth: "300px",
          }}
        >
          <h3>Add to Portfolio</h3>
          <form onSubmit={handleBuy}>
            <label>
              Amount:
              <input
                type="number"
                step="any"
                value={amount}
                onChange={(e) => setAmount(Number(e.target.value))}
                style={{ marginLeft: "10px", width: "100px" }}
              />
            </label>
            <br />
            <br />
            <button type="submit">Buy / Add</button>
          </form>
        </div>

        <hr />
        <h3>Market Statistics</h3>
        <table border={1} cellPadding={8}>
          <tbody>
            <tr>
              <td>
                <strong>Market Cap</strong>
              </td>
              <td>${market_data?.market_cap?.usd?.toLocaleString()}</td>
            </tr>
            <tr>
              <td>
                <strong>24h High</strong>
              </td>
              <td>${market_data?.high_24h?.usd?.toLocaleString()}</td>
            </tr>
            <tr>
              <td>
                <strong>24h Low</strong>
              </td>
              <td>${market_data?.low_24h?.usd?.toLocaleString()}</td>
            </tr>
            <tr>
              <td>
                <strong>Total Volume</strong>
              </td>
              <td>${market_data?.total_volume?.usd?.toLocaleString()}</td>
            </tr>
            <tr>
              <td>
                <strong>Circulating Supply</strong>
              </td>
              <td>
                {market_data?.circulating_supply?.toLocaleString()}{" "}
                {symbol?.toUpperCase()}
              </td>
            </tr>
          </tbody>
        </table>

        <hr />

        <h3>About {name}</h3>
        <p>
          {description?.en
            ? description.en.split(". ")[0] + "."
            : "No description available for this coin."}
        </p>
      </div>
      <div style={{ marginBottom: "15px" }}>
        <Link to="/portfolio">View Portfolio →</Link>
      </div>
    </div>
  );
}
