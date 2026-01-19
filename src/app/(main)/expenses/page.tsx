import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { expenses } from "@/lib/data";
import { MoreHorizontal } from "lucide-react";
import ExpensesPageClient from "@/components/client-pages/expenses-page-client";

export default function ExpensesPage() {
  
  const categoryColors: Record<string, string> = {
    Housing: "bg-blue-100 text-blue-800",
    Food: "bg-green-100 text-green-800",
    Transport: "bg-yellow-100 text-yellow-800",
    Utilities: "bg-purple-100 text-purple-800",
    Entertainment: "bg-pink-100 text-pink-800",
    Other: "bg-gray-100 text-gray-800",
  };
  
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Expense Tracker</h1>
        <p className="text-muted-foreground">
          Monitor your spending to find more money for debt payoff.
        </p>
      </header>
      <ExpensesPageClient initialExpenses={expenses} />
    </div>
  );
}
