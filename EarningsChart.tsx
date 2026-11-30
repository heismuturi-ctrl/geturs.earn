
const earnings = [
  { day: "Mon", amount: 35 },
  { day: "Tue", amount: 55 },
  { day: "Wed", amount: 40 },
  { day: "Thu", amount: 75 },
  { day: "Fri", amount: 60 },
  { day: "Sat", amount: 90 },
  { day: "Sun", amount: 100 },
];

export default function EarningsChart() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Earnings Overview</h2>
          <p className="text-sm text-gray-500">
            Your weekly earnings activity
          </p>
        </div>

        <span className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-medium text-blue-600">
          This week
        </span>
      </div>

      <div className="flex h-48 items-end justify-between gap-3">
        {earnings.map((item) => (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div className="flex w-full flex-1 items-end">
              <div
                className="w-full rounded-t-lg bg-blue-600 transition-all hover:bg-blue-500"
                style={{ height: `${item.amount}%` }}
              />
            </div>

            <span className="text-xs text-gray-500">
              {item.day}
            </span>
          </div>
        ))}
      </div>

      <p className="mt-5 text-xs text-gray-400">
        Illustrative data – actual earnings will be connected
        to your geturs.earn earnings ledger.
      </p>
    </section>
  );
}
