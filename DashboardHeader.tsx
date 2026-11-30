
export default function DashboardHeader() {
  return (
    <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Welcome back! Here's your geturs.earn overview.
        </p>
      </div>

      <div className="flex items-center gap-3">
        <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">
          Account Active
        </span>

        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-900 text-sm font-bold text-white">
          HE
        </div>
      </div>
    </header>
  );
}
