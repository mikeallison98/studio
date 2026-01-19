# **App Name**: DebtVictory

## Core Features:

- Dashboard: Display total debt balance, payoff progress, interest paid vs avoided, and estimated debt-free date.
- Debt Payoff Planner: Support debt snowball, avalanche, and custom prioritization methods. Tool suggests optimal payoff order using LLM.
- Budgeting: Allocate income to expenses first, then aggressively to debt, showing real-time 'extra payment impact'.
- Expense Tracking: Categorize expenses and suggest reductions to accelerate debt payoff. Expense tracking is done inside a firestore database
- Interactive Charts: Visualize debt balances and interest savings over time.  Chart data stored in the the Cloud SQL database.
- Credit Score Improvement: Track credit utilization, provide payment reminders, and suggest balance targets.
- Educational Prompts: Display educational prompts that explain how user actions impact credit score.  A tool will use an LLM to dynamically pick the prompt to use.

## Style Guidelines:

- Primary color: Fresh green (#90EE90) for growth and financial health.
- Background color: Light off-white (#F5F5F5) for a clean, professional look.
- Accent color: Muted teal (#468499) for interactive elements and data visualization.
- Body and headline font: 'Inter', a sans-serif, providing a modern, machined, objective, neutral aesthetic suitable for all text.
- Use clean, minimalist icons to represent debt categories and budgeting actions.
- A data-dense dashboard focused on clearly showing the user their debt status.
- Use smooth transitions and animations to illustrate debt payoff progress and the impact of user actions.