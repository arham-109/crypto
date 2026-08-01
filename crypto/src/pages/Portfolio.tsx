import { useSelector, useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import type { RootState } from "../redux/store";
import { fetchMarketData, removeFromPortfolio } from "../redux/states";
import { useEffect } from "react";

export default function Portfolio() {
  const dispatch = useDispatch<any>();
  const { portfolio, coins, isLoading, isLogin, marketError } = useSelector(
    (state: RootState) => state.globalState,
  );

  useEffect(() => {
    if (!coins || coins.length === 0) {
      dispatch(fetchMarketData());
    }
  }, [dispatch, coins]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#05170b] text-white pt-28 px-4 flex justify-center items-center">
        <div className="max-w-md w-full bg-[#031309]/80 border border-[#143a20] rounded-2xl p-8 text-center backdrop-blur-md shadow-xl flex flex-col items-center">
          <div className="w-10 h-10 border-4 border-[#143a20] border-t-[#10B981] rounded-full animate-spin mb-4" />
          <h3 className="text-lg font-bold text-white mb-1">
            Updating Portfolio Prices
          </h3>
          <p className="text-emerald-100/60 text-xs animate-pulse">
            Fetching live market data...
          </p>
        </div>
      </div>
    );
    {
      marketError && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl text-center my-6">
          Error loading market data: {marketError}
        </div>
      );
    }
  }
  if (!isLogin) {
    return (
      <div className="min-h-screen bg-[#05170b] text-white flex items-center justify-center px-4 pt-28 pb-12">
        <div className="max-w-md w-full bg-[#031309] border border-[#143a20] rounded-2xl p-8 text-center backdrop-blur-md shadow-2xl">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center text-[#34D399] text-2xl shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            🔒
          </div>
          <h2 className="text-2xl font-bold mb-2 text-white">
            Portfolio Locked
          </h2>
          <p className="text-emerald-100/70 text-sm mb-6 leading-relaxed">
            Please log in or create an account to view your holdings, track
            total portfolio value, and monitor profit & loss metrics.
          </p>
          <div className="flex gap-3 justify-center">
            <Link
              to="/login"
              className="px-5 py-2.5 text-sm font-bold bg-[#10B981] text-[#031309] rounded-xl hover:bg-[#34D399] shadow-[0_0_15px_rgba(16,185,129,0.25)] transition-all duration-200"
            >
              Log In
            </Link>
            <Link
              to="/signup"
              className="px-5 py-2.5 text-sm font-semibold bg-[#0a2815] text-white border border-[#143a20] rounded-xl hover:border-[#10B981] hover:text-[#10B981] transition-all duration-200"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalInvestment = portfolio.reduce(
    (acc, item) => acc + item.amount * item.buyPrice,
    0,
  );

  const totalCurrentValue = portfolio.reduce((acc, item) => {
    const liveCoin = coins.find((c) => c.id === item.id);
    const currentPrice = liveCoin ? liveCoin.current_price : item.buyPrice;
    return acc + item.amount * currentPrice;
  }, 0);

  const totalProfitLoss = totalCurrentValue - totalInvestment;
  return (
    <div className="bg-[#05170b] min-h-screen w-full text-white flex justify-center items-center py-20 px-4 sm:px-8">
      <div className="bg-[#031309] border border-[#143a20] rounded-2xl p-4 sm:p-10 backdrop-blur-md shadow-2xl w-full max-w-5xl flex flex-col gap-8 relative mt-6 sm:mt-0">
        <Link
          to="/"
          className="self-start sm:absolute sm:top-6 sm:left-6 bg-[#0a2815] border border-[#143a20] px-3 py-1.5 text-xs sm:text-sm text-slate-300 rounded-lg hover:text-emerald-400 hover:border-[#10B981] transition-all duration-300"
        >
          <span>← </span>Back to Dashboard
        </Link>

        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-center sm:mt-4">
          My Portfolio
        </h1>

        <div className="bg-[#05170b] border border-[#143a20] rounded-xl p-4 sm:p-6 flex flex-col sm:flex-row justify-around items-center text-center gap-4">
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
              Total Value
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-100">
              $
              {totalCurrentValue.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </h2>
          </div>

          <div className="hidden sm:block h-10 border-r border-[#143a20]" />

          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
              Total Invested
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-emerald-100">
              $
              {totalInvestment.toLocaleString(undefined, {
                minimumFractionDigits: 2,
              })}
            </h2>
          </div>

          <div className="hidden sm:block h-10 border-r border-[#143a20]" />

          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">
              Profit / Loss
            </p>
            <h2
              className={`text-xl sm:text-2xl font-bold ${
                totalProfitLoss >= 0 ? "text-emerald-400" : "text-rose-400"
              }`}
            >
              {totalProfitLoss < 0 ? "-" : ""}$
              {Math.abs(totalProfitLoss).toLocaleString(undefined, {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </h2>
          </div>
        </div>

        {portfolio.length === 0 ? (
          <p className="text-emerald-100/70 text-center py-8">
            Your portfolio is currently empty. Go to a coin page to add
            holdings!
          </p>
        ) : (
          <div className="w-full overflow-x-auto rounded-xl border border-[#143a20]">
            <table className="w-full   text-center leading-relaxed">
              <thead className="bg-[#05170b] border-b border-[#143a20] text-gray-400 text-xs uppercase tracking-wider">
                <tr>
                  <th className="py-3 px-4 text-left">Asset</th>
                  <th className="py-3 px-4">Amount</th>
                  <th className="py-3 px-4">Avg Buy Price</th>
                  <th className="py-3 px-4">Current Price</th>
                  <th className="py-3 px-4">Total Value</th>
                  <th className="py-3 px-4">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#143a20]">
                {portfolio.map((item) => {
                  const liveCoin = coins.find((c) => c.id === item.id);
                  const currentPrice = liveCoin
                    ? liveCoin.current_price
                    : item.buyPrice;
                  const currentValue = item.amount * currentPrice;

                  return (
                    <tr
                      key={item.id}
                      className="hover:bg-[#05170b]/50 transition-colors"
                    >
                      <td className="py-4 px-4">
                        <div className="flex items-center gap-2">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-6 h-6"
                          />
                          <div className="font-bold text-left">
                            {item.name}{" "}
                            <span className="text-slate-400 text-xs uppercase">
                              ({item.symbol})
                            </span>
                          </div>
                        </div>
                      </td>

                      <td className="py-4 px-4 font-medium">{item.amount}</td>

                      <td className="py-4 px-4">
                        $
                        {item.buyPrice.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                        })}
                      </td>

                      <td className="py-4 px-4">
                        $
                        {currentPrice.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                        })}
                      </td>

                      <td className="py-4 px-4 font-bold text-emerald-400">
                        $
                        {currentValue.toLocaleString(undefined, {
                          minimumFractionDigits: 2,
                        })}
                      </td>

                      <td className="py-4 px-4">
                        <button
                          className="px-3 py-1.5 text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/20 rounded-lg hover:bg-rose-500 hover:text-white transition-all duration-200 cursor-pointer"
                          onClick={() => dispatch(removeFromPortfolio(item.id))}
                        >
                          Remove
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
