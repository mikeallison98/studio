'use client';
import { useState } from 'react';
import { explainCreditScoreImpact } from '@/ai/flows/explain-credit-score-impact';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, Wand2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const actions = [
  { value: 'Making an extra payment of $200 on a credit card', label: 'Make an extra payment' },
  { value: 'Increasing credit utilization by 10%', label: 'Increase credit usage' },
  { value: 'Missing a payment', label: 'Miss a payment' },
  { value: 'Opening a new credit card', label: 'Open a new credit card' },
  { value: 'Paying off a loan completely', label: 'Pay off a loan' },
  { value: 'Checking your credit score', label: 'Check your credit score' },
];

export default function CreditPageClient() {
  const [explanation, setExplanation] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedAction, setSelectedAction] = useState(actions[0].value);
  const { toast } = useToast();

  const handleGetExplanation = async () => {
    setIsLoading(true);
    setExplanation('');
    try {
      const result = await explainCreditScoreImpact({ action: selectedAction });
      setExplanation(result.explanation);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Sorry, there was an error getting an explanation.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Credit Score Simulator</CardTitle>
        <CardDescription>
          See how different actions might affect your credit score.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select onValueChange={setSelectedAction} defaultValue={selectedAction}>
          <SelectTrigger>
            <SelectValue placeholder="Select an action..." />
          </SelectTrigger>
          <SelectContent>
            {actions.map((action, i) => (
              <SelectItem key={i} value={action.value}>
                {action.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button
          onClick={handleGetExplanation}
          disabled={isLoading}
          className="w-full"
        >
          {isLoading ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Wand2 className="mr-2 h-4 w-4" />
          )}
          Explain Impact
        </Button>
        {explanation && (
          <div className="p-4 bg-muted/50 rounded-lg text-sm">
            <p className="font-semibold text-primary mb-2">AI Explanation:</p>
            <p className="text-muted-foreground">{explanation}</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
