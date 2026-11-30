
"use client";

export default function DashboardTopbar() {
  return (
    <header className="flex items-center justify-between gap-4 border-b border-gray-200 bg-white px-5 py-4 sm:px-8">
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          Overview
        </h2>
        <p className="text-sm text-gray-500">
          Manage your geturs.earn account
        </p>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-full bg-gray-100 text-lg hover:bg-gray-200"
        >
          ♧
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-gray-900">
              HEIS MUTURI
            </p>
            <p className="text-xs text-gray-500">
              Member Account
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-600 font-bold text-white">
            HM
          </div>
        </div>
      </div>
    </header>
  );
}
