export default function UserDashboard() {
  return (
    <main className="flex min-h-screen bg-background">
      {/* Sidebar Placeholder */}
      <aside className="w-64 border-r border-[var(--color-border)] p-6 flex flex-col hidden md:flex relative z-10 bg-background/50 backdrop-blur-md">
        <div className="text-2xl font-black text-[var(--color-primary)] text-glow mb-10">zeroGravity</div>
        <nav className="flex flex-col gap-4">
          <a href="#" className="text-foreground font-medium hover:text-[var(--color-primary)] transition-colors">Discover</a>
          <a href="#" className="text-muted-foreground font-medium hover:text-[var(--color-primary)] transition-colors">My Collection</a>
          <a href="#" className="text-muted-foreground font-medium hover:text-[var(--color-primary)] transition-colors">Favorites</a>
          <a href="#" className="text-muted-foreground font-medium hover:text-[var(--color-primary)] transition-colors">Settings</a>
        </nav>
      </aside>

      {/* Main Content */}
      <div className="flex-1 p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-cyber-grid opacity-10 pointer-events-none" />
        <div className="relative z-10">
          <header className="flex justify-between items-center mb-10">
            <h1 className="text-3xl font-bold text-foreground">Discover Components</h1>
            <div className="w-10 h-10 rounded-full bg-[var(--color-accent)] box-glow"></div>
          </header>
          
          {/* Bento Grid Placeholder */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="h-64 bg-glass rounded-xl p-6 border border-white/5 hover:border-[var(--color-primary)] transition-colors duration-300 flex flex-col justify-end group cursor-pointer relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-primary)]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <h3 className="text-lg font-bold relative z-10 text-foreground">Neon Button Set {item}</h3>
                <p className="text-sm text-muted-foreground relative z-10">Interactive UI Component</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
