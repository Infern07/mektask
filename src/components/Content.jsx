import Topbar from "./Topbar"
import DashboardCards from "./DashboardCards"

function Content() {
  return (
    <div className="flex-1 bg-gray-100 min-h-screen">
      <Topbar />
      <div className="p-6">
        <DashboardCards />
        <div className="mt-6 bg-white h-64 rounded shadow flex items-center justify-center text-gray-400">
          Chart Placeholder
        </div>
      </div>
    </div>
  )
}
export default Content
