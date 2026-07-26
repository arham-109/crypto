import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../redux/store";
import { removeFromPortfolio } from "../redux/states";

export default function Portfolio() {
  const dispatch = useDispatch();
  const { portfolio, coins } = useSelector((state: RootState) => state.globalState);

  // Calculate total investment cost
  const totalInvestment = portfolio.reduce(
    (acc, item) => acc + item.amount * item.buyPrice,
    0
  );

  // Calculate current market value based on live coin market prices
  const totalCurrentValue = portfolio.reduce((acc, item) => {
    const liveCoin = coins.find((c) => c.id === item.id);
    const currentPrice = liveCoin ? liveCoin.current_price : item.buyPrice;
    return acc + item.amount * currentPrice;
  }, 0);

  const totalProfitLoss = totalCurrentValue - totalInvestment;

  return (
    <div>
      <Link to="/">← Back to Dashboard</Link>
      <h1>My Portfolio</h1>

      {/* Portfolio Overview */}
      <div style={{ border: "1px solid #ccc", padding: "15px", marginBottom: "20px" }}>
        <h2>Total Portfolio Value: ${totalCurrentValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}</h2>
        <p>Total Invested: ${totalInvestment.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
        <p style={{ color: totalProfitLoss >= 0 ? "green" : "red" }}>
          Profit / Loss: ${totalProfitLoss.toLocaleString(undefined, { minimumFractionDigits: 2 })}
        </p>
      </div>

      {portfolio.length === 0 ? (
        <p>Your portfolio is currently empty. Go to a coin page to add holdings!</p>
      ) : (
        <table border={1} cellPadding={8}>
          <thead>
            <tr>
              <th>Asset</th>
              <th>Amount</th>
              <th>Avg Buy Price</th>
              <th>Current Price</th>
              <th>Total Value</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {portfolio.map((item) => {
              const liveCoin = coins.find((c) => c.id === item.id);
              const currentPrice = liveCoin ? liveCoin.current_price : item.buyPrice;
              const currentValue = item.amount * currentPrice;

              return (
                <tr key={item.id}>
                  <td style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                    <img src={item.image} alt={item.name} width={24} />
                    <strong>{item.name} ({item.symbol.toUpperCase()})</strong>
                  </td>
                  <td>{item.amount}</td>
                  <td>${item.buyPrice.toFixed(2)}</td>
                  <td>${currentPrice.toFixed(2)}</td>
                  <td>${currentValue.toFixed(2)}</td>
                  <td>
                    <button onClick={() => dispatch(removeFromPortfolio(item.id))}>
                      Remove
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </div>
  );
}