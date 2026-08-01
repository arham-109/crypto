import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../redux/store";
import { fetchCoinDetail, addToPortfolio } from "../redux/states";
import { message } from "antd";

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

  if (isLoading)
    return (
      <div className="min-h-screen bg-[#05170b] text-white pt-28 px-4 flex justify-center items-center">
        <div className="max-w-md w-full bg-[#031309]/80 border border-[#143a20] rounded-2xl p-8 text-center backdrop-blur-md shadow-xl flex flex-col items-center">
          <div className="w-10 h-10 border-4 border-[#143a20] border-t-[#10B981] rounded-full animate-spin mb-4" />
          <h3 className="text-lg font-bold text-white mb-1">
            Fetching Coin Details
          </h3>
          <p className="text-emerald-100/60 text-xs animate-pulse">
            Few minutes more...
          </p>
        </div>
      </div>
    );
  if (marketError || !selectedCoin) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-[#05170b] text-white">
        <div className="bg-[#031309] border border-rose-500/30 p-6 rounded-xl text-center">
          {marketError ? (
            <p className="text-rose-400 font-semibold">
              Error loading details: {marketError}
            </p>
          ) : (
            <p className="text-gray-400">No coin data found.</p>
          )}
        </div>
      </div>
    );
  }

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

    message.success(
      `Added ${amount} ${symbol.toUpperCase()} to your portfolio!`,
    );
  };

  return (
    <div className="flex justify-center items-center md:min-h-screen p-6 bg-[#05170b] text-white">
      <div className="bg-[#031309] md:border md:border-[#143a20] rounded-2xl backdrop-blur-md shadow-2xl p-8 max-w-5xl w-full relative mt-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-4 py-2 text-sm text-gray-300 border border-[#143a20] rounded-xl hover:border-[#10B981] hover:text-white transition-colors duration-200 mb-8"
        >
          ← <span className="hidden md:inline">Back to Dashboard</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
            <div className="flex items-center gap-4">
              <img src={image?.large} alt={name} className="w-14 h-14" />
              <div>
                <h1 className="text-2xl font-bold tracking-tight">
                  {name}{" "}
                  <span className="text-gray-400 text-lg uppercase">
                    ({symbol})
                  </span>
                </h1>
                <h2 className="text-4xl font-extrabold mt-1">
                  ${market_data?.current_price?.usd?.toLocaleString()}
                </h2>
              </div>
            </div>
            <p
              className={`inline-block px-3 py-1 text-sm font-semibold rounded-full border ${
                (market_data?.price_change_percentage_24h ?? 0) >= 0
                  ? "text-emerald-400 border-emerald-500/30 bg-emerald-500/10"
                  : "text-rose-400 border-rose-500/30 bg-rose-500/10"
              }`}
            >
              {(market_data?.price_change_percentage_24h ?? 0) >= 0 ? "+" : ""}
              {market_data?.price_change_percentage_24h?.toFixed(2)}% (24h)
            </p>

            <div className="w-full bg-[#05170b] border border-[#143a20] p-6 rounded-xl space-y-4">
              <h3 className="text-lg font-bold text-gray-200">
                Add to Portfolio
              </h3>

              <form onSubmit={handleBuy} className="space-y-4">
                <div className="flex flex-col space-y-2">
                  <label className="text-sm text-gray-400">Amount</label>
                  <input
                    type="number"
                    min="0.01"
                    step="any"
                    className="w-full bg-[#031309] border border-[#143a20] rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-[#10B981] transition-colors"
                    value={amount}
                    onChange={(e) => setAmount(Number(e.target.value))}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#10B981] hover:bg-[#059669] text-black font-bold py-2.5 rounded-lg transition-colors duration-200 shadow-md"
                >
                  Add Coin
                </button>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-[#05170b] border border-[#143a20] px-6 py-6 rounded-xl md:mx-0 -mx-6.75">
              <h3 className="text-lg font-bold mb-4 text-gray-200">
                Market Statistics
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between py-2 border-b border-[#143a20] text-sm">
                  <span className="text-gray-400 font-medium">Market Cap</span>
                  <span className="font-semibold">
                    ${market_data?.market_cap?.usd?.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#143a20] text-sm">
                  <span className="text-gray-400 font-medium">24h High</span>
                  <span className="font-semibold">
                    ${market_data?.high_24h?.usd?.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#143a20] text-sm">
                  <span className="text-gray-400 font-medium">24h Low</span>
                  <span className="font-semibold">
                    ${market_data?.low_24h?.usd?.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-[#143a20] text-sm">
                  <span className="text-gray-400 font-medium">
                    Total Volume
                  </span>
                  <span className="font-semibold">
                    ${market_data?.total_volume?.usd?.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between py-2 text-sm">
                  <span className="text-gray-400 font-medium">
                    Circulating Supply
                  </span>
                  <span className="font-semibold">
                    {market_data?.circulating_supply?.toLocaleString()}{" "}
                    {symbol?.toUpperCase()}
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-[#05170b] border border-[#143a20] p-6 rounded-xl md:space-y-3 md:m-0 -mx-7.25">
              <h3 className="text-lg font-bold text-gray-200">About {name}</h3>
              <p className="text-sm text-gray-300 leading-relaxed">
                {description?.en
                  ? description.en.split(". ")[0] + "."
                  : "No description available for this coin."}
              </p>
              <div className="pt-2">
                <Link
                  to="/portfolio"
                  className="inline-flex items-center text-sm font-semibold text-[#10B981] hover:underline"
                >
                  View Portfolio →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
