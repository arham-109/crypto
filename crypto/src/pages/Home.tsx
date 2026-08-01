import { useEffect } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchMarketData } from "../redux/states";

export default function Home() {
  const dispatch = useDispatch<any>();
  const { coins, isLoading, marketError } = useSelector(
    (state: any) => state.globalState,
  );

  useEffect(() => {
    dispatch(fetchMarketData());
  }, [dispatch]);

  return (
    <div className="bg-[#05170b] text-white p-8 pt-24 min-h-screen">
      <div className="flex flex-col lg:flex-row justify-between items-center my-10 gap-8">
        <div className="flex flex-col gap-4 max-w-2xl">
          <h1 className="md:text-4xl text-3xl font-extrabold tracking-tight text-center md:text-left">
            What is Cryptocurrency & Why It Matters
          </h1>
          <p className="text-emerald-100/70 md:leading-relaxed leading-tight text-sm text-center md:text-left">
            Cryptocurrency is a decentralized digital currency powered by
            blockchain technology, enabling fast, secure, and peer-to-peer
            financial transactions without relying on traditional banks or
            central authorities. Beyond just digital money, crypto is essential
            because it introduces true financial sovereignty—giving individuals
            full ownership of their assets, borderless transfers with lower
            fees, and protection against fiat inflation through mathematically
            capped supplies like Bitcoin. As decentralized finance continues to
            redefine global markets, real-time portfolio tracking and market
            insights empower you to make smarter, data-driven investment
            decisions.
          </p>
        </div>
        <div className="relative z-0 flex justify-center items-center">
          <img
            src="/Bitcoin.png"
            alt="Bitcoin photo"
            className="w-72 h-72 md:w-96 md:h-96 object-contain animate-[float_3s_ease-in-out_infinite] drop-shadow-[0_20px_35px_rgba(247,147,26,0.2)]"
          />
        </div>
      </div>

      {marketError && (
        <div className="bg-rose-500/10 border border-rose-500/30 text-rose-400 p-4 rounded-xl text-center my-6">
          Error loading market data: {marketError}
        </div>
      )}

      <div className="overflow-x-auto rounded-xl border border-[#0d2a17] bg-[#031309]/50 backdrop-blur-sm mt-8">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-[#0d2a17] text-emerald-100/60 text-xs uppercase tracking-wider bg-[#0a2815]/40">
              <th className="py-4 md:px-6 px-3 hidden md:block"># Rank</th>
              <th className="py-4 md:px-6 px-3">Name</th>
              <th className="py-4 md:px-6 px-3">Price (USD)</th>
              <th className="py-4 md:px-6 px-3">24h Change</th>
              <th className="py-4 md:px-6 px-3 w-max text-center">Action</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-[#0d2a17]">
            {isLoading
              ? Array.from({ length: 5 }).map((_, index) => (
                  <tr key={index} className="animate-pulse">
                    <td className="py-4 px-6">
                      <div className="h-4 w-6 bg-[#0a2815] rounded" />
                    </td>
                    <td className="py-4 px-6">
                      <div className="h-4 w-36 bg-[#0a2815] rounded" />
                    </td>
                    <td className="py-4 px-6">
                      <div className="h-4 w-20 bg-[#0a2815] rounded" />
                    </td>
                    <td className="py-4 px-6">
                      <div className="h-4 w-16 bg-[#0a2815] rounded" />
                    </td>
                    <td className="py-4 px-6 text-right">
                      <div className="h-8 w-24 bg-[#0a2815] rounded-lg ml-auto" />
                    </td>
                  </tr>
                ))
              : coins?.map((coin: any, index: number) => {
                  const isPositive = coin.price_change_percentage_24h >= 0;
                  return (
                    <tr
                      key={coin.id}
                      className="hover:bg-[#0a2815]/50 transition-colors"
                    >
                      <td className="py-4 px-6 font-bold text-slate-400 hidden md:block">
                        {index + 1}
                      </td>
                      <td className="py-4 md:px-6 px-2">
                        <div className="flex items-center gap-3">
                          <img
                            src={coin.image}
                            alt={coin.name}
                            className="w-6 h-6 object-contain"
                          />
                          <span className="font-semibold text-white">
                            {coin.name}
                          </span>
                          <span className="text-xs uppercase text-slate-400 font-medium">
                            {coin.symbol}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-6 font-medium">
                        ${coin.current_price?.toLocaleString()}
                      </td>
                      <td
                        className={`py-4 px-6 font-semibold ${
                          isPositive ? "text-emerald-400" : "text-rose-400"
                        }`}
                      >
                        {isPositive ? "+" : ""}
                        {coin.price_change_percentage_24h?.toFixed(2)}%
                      </td>
                      <td className="py-4 px-6 text-right">
                        <Link
                          to={`/coin/${coin.id}`}
                          className="inline-block md:px-3.5 px-4 py-1.5 xl:text-xs w-max text-[10px] font-semibold rounded-lg bg-[#10B981]/10 text-[#34D399] border border-[#10B981]/20 hover:bg-[#10B981] hover:text-[#031309] hover:shadow-[0_0_15px_rgba(16,185,129,0.35)] transition-all duration-200"
                        >
                          View Details
                        </Link>
                      </td>
                    </tr>
                  );
                })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
