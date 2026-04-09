import type { QueryClient } from '@tanstack/react-query'
import { Link, Outlet, createRootRouteWithContext } from '@tanstack/react-router'

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootLayout,
})

const navLinkClass =
  'rounded-lg px-3 py-2 text-sm font-medium text-foreground transition hover:bg-primary-muted hover:text-primary'
const activeProps = {
  activeProps: { className: `${navLinkClass} bg-primary-muted text-primary` },
  inactiveProps: { className: navLinkClass },
}

function RootLayout() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-lg font-semibold text-primary">Moneyflow</p>
            <p className="text-sm text-muted">Private finance tracker</p>
          </div>
          <nav className="flex flex-wrap gap-1">
            <Link to="/" {...activeProps}>
              Dashboard
            </Link>
            <Link to="/transactions" {...activeProps}>
              Transactions
            </Link>
            <Link to="/debts" {...activeProps}>
              Debts
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-4 py-8">
        <Outlet />
      </main>
    </div>
  )
}
