import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { PlusCircle, Flame, Banknote, Landmark, Target, ArrowRight } from "lucide-react";

export default function BudgetPage() {
  const monthlyIncome = 5000;
  const fixedExpenses = 2285;
  const debtMinimums = 910;
  const remainingForDebt = monthlyIncome - fixedExpenses - debtMinimums;
  
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Budget Planner</h1>
        <p className="text-muted-foreground">
          Allocate your income to accelerate your debt-free journey.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Monthly Budget Breakdown</CardTitle>
            <CardDescription>Based on your total income and fixed costs.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Banknote className="h-5 w-5 text-muted-foreground" />
                <Label htmlFor="income" className="font-semibold">Total Monthly Income</Label>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-mono">$</span>
                <Input id="income" type="number" defaultValue={monthlyIncome} className="w-32 text-lg font-semibold text-right" />
              </div>
            </div>
            
            <Separator />

            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <p className="font-medium text-muted-foreground">Fixed Expenses (Rent, Utilities, etc.)</p>
                <p className="font-semibold text-destructive">-${fixedExpenses.toLocaleString()}</p>
              </div>
              <div className="flex justify-between items-center">
                <p className="font-medium text-muted-foreground">Minimum Debt Payments</p>
                <p className="font-semibold text-destructive">-${debtMinimums.toLocaleString()}</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50 p-6 flex-col items-start gap-2">
             <div className="flex items-center justify-between w-full">
                <div className="flex items-center gap-2">
                    <Flame className="h-5 w-5 text-primary" />
                    <p className="text-lg font-bold">Debt Payoff "Snowball"</p>
                </div>
                <p className="text-2xl font-bold text-primary">
                ${remainingForDebt.toLocaleString()}
                </p>
            </div>
            <p className="text-sm text-muted-foreground">This is the amount you can put towards your target debt each month to pay it off faster.</p>
          </CardFooter>
        </Card>
        
        <Card className="flex flex-col">
          <CardHeader>
            <CardTitle>Extra Payment Impact</CardTitle>
            <CardDescription>See how extra payments speed up your debt-free date.</CardDescription>
          </CardHeader>
          <CardContent className="flex-1 space-y-4">
            <div className="space-y-2">
              <Label htmlFor="extra-payment">Monthly Extra Payment</Label>
              <div className="flex items-center gap-2">
                <span className="font-mono text-muted-foreground">$</span>
                <Input id="extra-payment" type="number" placeholder="e.g., 200" />
              </div>
               <p className="text-sm text-muted-foreground pt-2">
                An extra <span className="font-semibold text-primary">$200</span>/month could save you <span className="font-semibold text-primary">$2,450</span> in interest.
              </p>
            </div>
            <div className="flex items-center justify-center text-center p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center gap-4">
                    <div className="text-center">
                        <p className="text-2xl font-bold">July 2028</p>
                        <p className="text-xs text-muted-foreground">Original Date</p>
                    </div>
                    <ArrowRight className="h-6 w-6 text-primary" />
                    <div className="text-center">
                        <p className="text-2xl font-bold text-primary">Jan 2027</p>
                        <p className="text-xs text-muted-foreground">New Date</p>
                    </div>
                </div>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full">
                <Flame className="mr-2 h-4 w-4" /> Apply Extra Payments
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
