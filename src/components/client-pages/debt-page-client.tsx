'use client';
import { useState } from 'react';
import {
  suggestOptimalPayoffOrder,
  type SuggestOptimalPayoffOrderOutput,
} from '@/ai/flows/suggest-optimal-payoff-order';
import type { Debt, PayoffStrategy } from '@/lib/types';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Loader2, PlusCircle, Wand2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';

function AddDebtDialog({
  onAddDebt,
}: {
  onAddDebt: (newDebt: Omit<Debt, 'id'>) => void;
}) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState('');
  const [balance, setBalance] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [minPayment, setMinPayment] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddDebt({
      name,
      balance: parseFloat(balance),
      interestRate: parseFloat(interestRate),
      minPayment: parseFloat(minPayment),
    });
    setOpen(false);
    setName('');
    setBalance('');
    setInterestRate('');
    setMinPayment('');
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm">
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Debt
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <form onSubmit={handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add New Debt</DialogTitle>
            <DialogDescription>
              Enter the details of your new debt account.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="name" className="text-right">
                Name
              </Label>
              <Input id="name" value={name} onChange={(e) => setName(e.target.value)} className="col-span-3" placeholder="e.g., Chase Credit Card" required />
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="balance" className="text-right">
                Balance
              </Label>
              <Input id="balance" type="number" value={balance} onChange={(e) => setBalance(e.target.value)} className="col-span-3" placeholder="e.g., 5000.00" required/>
            </div>
            <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="interestRate" className="text-right">
                APR (%)
              </Label>
              <Input id="interestRate" type="number" value={interestRate} onChange={(e) => setInterestRate(e.target.value)} className="col-span-3" placeholder="e.g., 22.5" required/>
            </div>
             <div className="grid grid-cols-4 items-center gap-4">
              <Label htmlFor="minPayment" className="text-right">
                Min. Payment
              </Label>
              <Input id="minPayment" type="number" value={minPayment} onChange={(e) => setMinPayment(e.target.value)} className="col-span-3" placeholder="e.g., 150.00" required/>
            </div>
          </div>
          <DialogFooter>
            <Button type="submit">Add Debt</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}

function DebtTable({ debts, strategy }: { debts: Debt[], strategy: PayoffStrategy }) {
  const sortedDebts = [...debts].sort((a, b) => {
    if (strategy === 'avalanche') {
      return b.interestRate - a.interestRate;
    }
    return a.balance - b.balance;
  });

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Priority</TableHead>
          <TableHead>Account</TableHead>
          <TableHead className="text-right">Balance</TableHead>
          <TableHead className="text-right">APR</TableHead>
          <TableHead className="text-right">Min. Payment</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {sortedDebts.map((debt, index) => (
          <TableRow key={debt.id}>
            <TableCell>
                <Badge variant={index === 0 ? "default" : "secondary"}>
                    {index + 1}
                </Badge>
            </TableCell>
            <TableCell className="font-medium">{debt.name}</TableCell>
            <TableCell className="text-right">
              ${debt.balance.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </TableCell>
            <TableCell className="text-right">{debt.interestRate}%</TableCell>
            <TableCell className="text-right">
              ${debt.minPayment.toLocaleString('en-US', { minimumFractionDigits: 2 })}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export default function DebtPageClient({
  initialDebts,
}: {
  initialDebts: Debt[];
}) {
  const [debts, setDebts] = useState<Debt[]>(initialDebts);
  const [suggestion, setSuggestion] = useState<SuggestOptimalPayoffOrderOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [strategy, setStrategy] = useState<PayoffStrategy>('avalanche');
  const { toast } = useToast();

  const handleAddDebt = (newDebt: Omit<Debt, 'id'>) => {
    const newDebtWithId = { ...newDebt, id: crypto.randomUUID() };
    setDebts([...debts, newDebtWithId]);
    toast({
      title: 'Debt Added',
      description: `${newDebt.name} has been added to your list.`,
    });
  };

  const handleGetSuggestion = async () => {
    setIsLoading(true);
    setSuggestion(null);
    try {
      const formattedDebts: SuggestOptimalPayoffOrderInput = debts.map(
        (d) => ({
          name: d.name,
          balance: d.balance,
          interestRate: d.interestRate / 100,
        })
      );
      const result = await suggestOptimalPayoffOrder(formattedDebts);
      setSuggestion(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Sorry, there was an error getting a suggestion.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <CardTitle>Your Debts</CardTitle>
                <CardDescription>
                  List of your outstanding debts.
                </CardDescription>
              </div>
              <AddDebtDialog onAddDebt={handleAddDebt} />
            </div>
          </CardHeader>
          <CardContent>
            <Tabs value={strategy} onValueChange={(value) => setStrategy(value as PayoffStrategy)}>
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="avalanche">Debt Avalanche</TabsTrigger>
                <TabsTrigger value="snowball">Debt Snowball</TabsTrigger>
              </TabsList>
              <TabsContent value="avalanche">
                <p className="text-sm text-muted-foreground p-2 bg-muted/50 rounded-md mb-4">
                  The Avalanche method focuses on paying off debts with the highest interest rates first, saving you money on interest over time.
                </p>
                <DebtTable debts={debts} strategy="avalanche" />
              </TabsContent>
              <TabsContent value="snowball">
                <p className="text-sm text-muted-foreground p-2 bg-muted/50 rounded-md mb-4">
                  The Snowball method focuses on paying off the smallest debts first to build momentum and motivation.
                </p>
                <DebtTable debts={debts} strategy="snowball" />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>AI-Powered Strategy</CardTitle>
            <CardDescription>
              Get a custom payoff plan from our financial AI.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Button
              onClick={handleGetSuggestion}
              disabled={isLoading || debts.length === 0}
              className="w-full"
            >
              {isLoading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Wand2 className="mr-2 h-4 w-4" />
              )}
              Suggest Optimal Order
            </Button>
            {suggestion && (
              <div className="p-4 bg-muted/50 rounded-lg text-sm space-y-4">
                <div>
                  <p className="font-semibold text-primary mb-2">AI Recommendation</p>
                  <p className="text-muted-foreground">{suggestion.recommendation}</p>
                </div>

                <Accordion type="single" collapsible className="w-full text-xs">
                  <AccordionItem value="comparison">
                    <AccordionTrigger className="text-sm">Strategy Comparison</AccordionTrigger>
                    <AccordionContent className="space-y-2 pt-2">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-card-foreground">Faster Payoff:</p>
                        <Badge variant={suggestion.fasterMethod === 'avalanche' ? 'default' : 'secondary'}>
                          {suggestion.fasterMethod.charAt(0).toUpperCase() + suggestion.fasterMethod.slice(1)}
                        </Badge>
                      </div>
                      <div className="flex justify-between items-center">
                        <p className="font-semibold text-card-foreground">More Interest Saved:</p>
                        <Badge variant={suggestion.interestSavingMethod === 'avalanche' ? 'default' : 'secondary'}>
                          {suggestion.interestSavingMethod.charAt(0).toUpperCase() + suggestion.interestSavingMethod.slice(1)}
                        </Badge>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="avalanche">
                    <AccordionTrigger className="text-sm">Debt Avalanche</AccordionTrigger>
                    <AccordionContent className="space-y-3 pt-2">
                      <p className="text-muted-foreground">{suggestion.avalanche.description}</p>
                      <div className="font-medium text-card-foreground">Payoff Time: {suggestion.avalanche.payoffTime}</div>
                      <div className="font-medium text-card-foreground">Interest Saved: <span className='text-primary'>{suggestion.avalanche.interestSaved}</span></div>
                      <div>
                        <p className="font-semibold text-primary">Pros:</p>
                        <ul className="list-disc list-inside text-muted-foreground">
                          {suggestion.avalanche.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                        </ul>
                      </div>
                      <div>
                        <p className="font-semibold text-destructive">Cons:</p>
                        <ul className="list-disc list-inside text-muted-foreground">
                          {suggestion.avalanche.cons.map((con, i) => <li key={i}>{con}</li>)}
                        </ul>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                  <AccordionItem value="snowball">
                    <AccordionTrigger className="text-sm">Debt Snowball</AccordionTrigger>
                    <AccordionContent className="space-y-3 pt-2">
                        <p className="text-muted-foreground">{suggestion.snowball.description}</p>
                        <div className="font-medium text-card-foreground">Payoff Time: {suggestion.snowball.payoffTime}</div>
                        <div className="font-medium text-card-foreground">Interest Saved: <span className='text-primary'>{suggestion.snowball.interestSaved}</span></div>
                        <div>
                          <p className="font-semibold text-primary">Pros:</p>
                          <ul className="list-disc list-inside text-muted-foreground">
                            {suggestion.snowball.pros.map((pro, i) => <li key={i}>{pro}</li>)}
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold text-destructive">Cons:</p>
                          <ul className="list-disc list-inside text-muted-foreground">
                            {suggestion.snowball.cons.map((con, i) => <li key={i}>{con}</li>)}
                          </ul>
                        </div>
                    </AccordionContent>
                  </AccordionItem>
                </Accordion>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
