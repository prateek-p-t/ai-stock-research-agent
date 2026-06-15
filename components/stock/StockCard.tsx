type Props = {
  symbol: string;
  price: string;
  change: string;
  changePercent: string;
};

export default function StockCard({
  symbol,
  price,
  change,
  changePercent,
}: Props) {
  return (
    <div className="border rounded p-5 mt-5">
      <h2 className="text-2xl font-bold">
        {symbol}
      </h2>

      <p className="mt-2">
        Price: ${price}
      </p>

      <p className="mt-2">
        Change: {change}
      </p>

      <p className="mt-2">
        Change %: {changePercent}
      </p>
    </div>
  );
}