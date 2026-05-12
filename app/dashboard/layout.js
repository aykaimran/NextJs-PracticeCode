export default function DashboardLayout({ children }) {
  return (
    <div className="dashboard-container flex">
      <aside className="w-64 bg-gray-100 p-4">
        <h2 className="font-bold">Dashboard Menu</h2>
        <nav className="flex flex-col">
          <a href="/dashboard/settings" className="py-2">Settings</a>
        </nav>
      </aside>
      <section className="flex-1 p-4">
        {children}
      </section>
    </div>
  )
}