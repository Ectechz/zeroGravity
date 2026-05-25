export default function AdminDashboard() {
  return (
    <main className="flex min-h-screen bg-background">
      {/* Sidebar Placeholder */}
      <aside className="w-64 border-r border-[var(--color-border)] p-6 flex flex-col hidden md:flex bg-background/50 backdrop-blur-md">
        <div className="text-xl font-bold text-[var(--color-accent)] text-glow mb-10">zG Admin</div>
        <nav className="flex flex-col gap-4">
          <a href="#" className="text-foreground font-medium hover:text-[var(--color-accent)] transition-colors">Overview</a>
          <a href="#" className="text-muted-foreground font-medium hover:text-[var(--color-accent)] transition-colors">Components</a>
          <a href="#" className="text-muted-foreground font-medium hover:text-[var(--color-accent)] transition-colors">Users</a>
          <a href="#" className="text-muted-foreground font-medium hover:text-[var(--color-accent)] transition-colors">Analytics</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-8">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-foreground">Platform Overview</h1>
          <p className="text-muted-foreground">Monitor and manage the zeroGravity marketplace.</p>
        </header>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {[
            { label: "Total Revenue", value: "$45,231", color: "text-[var(--color-primary)]" },
            { label: "Active Users", value: "2,405", color: "text-[var(--color-accent)]" },
            { components: "Components Sold", value: "12,302", color: "text-[var(--color-neon-blue)]" },
            { label: "Pending Reviews", value: "14", color: "text-[var(--color-destructive)]" },
          ].map((stat, i) => (
            <div key={i} className="bg-glass p-6 rounded-xl border border-[var(--color-border)]">
              <h3 className="text-sm text-muted-foreground mb-2">{stat.label || stat.components}</h3>
              <p className={`text-3xl font-bold ${stat.color} drop-shadow-md`}>{stat.value}</p>
            </div>
          ))}
        </div>

        {/* Data Table Placeholder */}
        <div className="bg-glass rounded-xl border border-[var(--color-border)] p-6">
          <h2 className="text-xl font-bold mb-4 text-foreground">Recent Sales</h2>
          <div className="h-64 flex items-center justify-center text-muted-foreground border border-dashed border-[var(--color-border)] rounded-lg">
            Data Visualization Ready
          </div>
        </div>
      </div>
    </main>
  );
}
