
import StatCard from "./StatCard";
import EarningsChart from "./EarningsChart";
import RecentActivity from "./RecentActivity";
import ReferralCard from "./ReferralCard";

export default function DashboardContent() {
  return (
    <div className="space-y-6">

      {/* Welcome Section */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Welcome to GETURS.EARN
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Track your earnings, referrals and account activity.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Earnings"
          value="KSh 0.00"
          description="Lifetime earnings"
        />

        <StatCard
          title="Available Balance"
          value="KSh 0.00"
          description="Available for withdrawal"
        />

        <StatCard
          title="Total Referrals"
          value="0"
          description="People referred"
        />

        <StatCard
          title="Pending Withdrawals"
          value="KSh 0.00"
          description="Awaiting processing"
        />
      </div>

      {/* Earnings Chart */}
      <EarningsChart />

      {/* Activity and Referrals */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <RecentActivity />
        <ReferralCard />
      </div>

    </div>
  );
}
