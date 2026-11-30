
const activities = [
  {
    title: "Account Registration",
    description: "Your geturs.earn account was created.",
    date: "Recently",
    status: "Completed",
  },
  {
    title: "Profile Setup",
    description: "Your account profile is ready.",
    date: "Recently",
    status: "Completed",
  },
  {
    title: "Dashboard Access",
    description: "You accessed your dashboard.",
    date: "Today",
    status: "Completed",
  },
];

export default function RecentActivity() {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-5 flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold">Recent Activity</h2>
          <p className="text-sm text-gray-500">
            Your latest account activities
          </p>
        </div>
      </div>

      <div className="space-y-5">
        {activities.map((activity, index) => (
          <div key={index} className="flex gap-3">
            <div className="mt-1 h-2.5 w-2.5 rounded-full bg-green-500" />

            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-sm font-semibold">
                  {activity.title}
                </h3>
                <span className="text-xs text-gray-400">
                  {activity.date}
                </span>
              </div>

              <p className="mt-1 text-sm text-gray-500">
                {activity.description}
              </p>

              <span className="mt-2 inline-block rounded-full bg-green-50 px-2 py-1 text-xs font-medium text-green-700">
                {activity.status}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
