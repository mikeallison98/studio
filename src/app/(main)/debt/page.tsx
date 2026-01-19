import { debts } from '@/lib/data';
import DebtPageClient from '@/components/client-pages/debt-page-client';

export default function DebtPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Debt Payoff Planner</h1>
        <p className="text-muted-foreground">
          Manage your debts and generate an optimal payoff strategy.
        </p>
      </header>
      <DebtPageClient initialDebts={debts} />
    </div>
  );
}
