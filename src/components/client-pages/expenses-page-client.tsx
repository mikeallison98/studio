"use client"

import { useState } from 'react';
import type { Expense } from '@/lib/types';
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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { MoreHorizontal, PlusCircle } from "lucide-react";
import { useToast } from '@/hooks/use-toast';

function AddExpenseDialog({
  onAddExpense,
}: {
  onAddExpense: (newExpense: Omit<Expense, 'id'>) => void;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<Expense['category'] | ''>('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category) return;
    
    onAddExpense({
      name,
      amount: parseFloat(amount),
      category: category as Expense['category'],
      date,
    });
    setOpen(false);
    setName('');
    setAmount('');
    setCategory('');
    setDate(new Date().toISOString().split('T')[0]);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Expense
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Expense</DialogTitle>
            <DialogDescription>
              Enter the details of your recent transaction.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">Name</Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" placeholder="e.g., Groceries" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="amount" className="text-right">Amount</Label>
              <Input id="amount" type="number" value={amount} onChange={(e) => setAmount(e.target.value)} className="col-span-3" placeholder="e.g., 75.50" required/>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="category" className="text-right">Category</Label>
              <Select onValueChange={(value) => setCategory(value as Expense['category'])}>
                  <SelectTrigger className="col-span-3">
                      <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                      <SelectItem value="Housing">Housing</SelectItem>
                      <SelectItem value="Food">Food</SelectItem>
                      <SelectItem value="Transport">Transport</SelectItem>
                      <SelectItem value="Utilities">Utilities</SelectItem>
                      <SelectItem value="Entertainment">Entertainment</SelectItem>
                      <SelectItem value="Other">Other</SelectItem>
                  </SelectContent>
              </Select>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="date" className="text-right">Date</Label>
              <Input id="date" type="date" value={date} onChange={(e) => setDate(e.target.value)} className="col-span-3" required/>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Expense</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default function ExpensesPageClient({ initialExpenses }: { initialExpenses: Expense[] }) {
  const [expenses, setExpenses] = useState<Expense[]>(initialExpenses);
  const { toast } = useToast();

  const handleAddExpense = (newExpense: Omit<Expense, 'id'>) => {
    const newExpenseWithId = { ...newExpense, id: crypto.randomUUID() };
    setExpenses([newExpenseWithId, ...expenses]);

    // Behavioral feedback logic
    const remainingForDebt = 1805; // Mock value from budget page
    const dailyPayoffRate = remainingForDebt / 30;
    const delayInDays = Math.ceil(newExpense.amount / dailyPayoffRate);
    
    toast({
      title: 'Expense Added',
      description: (
        <>
          <p>{`${newExpense.name} for $${newExpense.amount} has been added.`}</p>
          {delayInDays > 0 && (
            <p className="mt-2 font-semibold text-muted-foreground">
              This purchase could delay your debt-free date by ~{delayInDays} {delayInDays === 1 ? 'day' : 'days'}.
            </p>
          )}
        </>
      )
    });
  };

  const categoryColors: Record<string, string> = {
    Housing: "border-blue-500/50 bg-blue-500/10 text-blue-700 dark:text-blue-300",
    Food: "border-green-500/50 bg-green-500/10 text-green-700 dark:text-green-300",
    Transport: "border-yellow-500/50 bg-yellow-500/10 text-yellow-700 dark:text-yellow-300",
    Utilities: "border-purple-500/50 bg-purple-500/10 text-purple-700 dark:text-purple-300",
    Entertainment: "border-pink-500/50 bg-pink-500/10 text-pink-700 dark:text-pink-300",
    Other: "border-gray-500/50 bg-gray-500/10 text-gray-700 dark:text-gray-300",
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Recent Expenses</CardTitle>
          <CardDescription>A log of your recent transactions.</CardDescription>
        </div>
        <AddExpenseDialog onAddExpense={handleAddExpense} />
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Expense</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Amount</TableHead>
              <TableHead className="hidden md:table-cell text-right">Date</TableHead>
              <TableHead>
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {expenses.map((expense) => (
              <TableRow key={expense.id}>
                <TableCell className="font-medium">{expense.name}</TableCell>
                <TableCell>
                  <Badge variant="outline" className={categoryColors[expense.category]}>
                    {expense.category}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  ${expense.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                </TableCell>
                <TableCell className="hidden md:table-cell text-right">
                    {new Date(expense.date).toLocaleDateString('en-US', { timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric' })}
                </TableCell>
                <TableCell>
                  <Button aria-haspopup="true" size="icon" variant="ghost">
                    <MoreHorizontal className="h-4 w-4" />
                    <span className="sr-only">Toggle menu</span>
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
