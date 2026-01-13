import StatCard from "./StatCard"

function DashboardCards() {
  return (
    <div className="w-screen grid grid-cols-4 gap-4">
      <StatCard title="Total Projects" value="7,522" />
      <StatCard title="Completed Projects" value="5,506" />
      <StatCard title="Overdue Projects" value="105" />
      <StatCard title="Upcoming Projects" value="15" />
    </div>
  )
}
export default DashboardCards
