import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import CreditPageClient from '@/components/client-pages/credit-page-client';
import { Badge } from '@/components/ui/badge';
import { AlertTriangle, CalendarCheck } from 'lucide-react';

export default function CreditPage() {
  const creditScore = 720;
  const utilization = 35;
  const isHighUtilization = utilization > 30;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Credit Score Hub</h1>
        <p className="text-muted-foreground">
          Tools and insights to help you improve your credit score.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Credit Score Overview</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-6">
            <div className="flex items-center justify-center p-6 rounded-lg bg-muted/50">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Your Score</p>
                <p className="text-6xl font-bold text-primary">{creditScore}</p>
                <Badge>Good</Badge>
              </div>
            </div>
            <div className="space-y-4">
              <CardTitle className="text-lg">Credit Utilization</CardTitle>
              <div>
                <div className="flex justify-between items-center mb-1">
                  <p className="text-sm font-medium">
                    Current Utilization: {utilization}%
                  </p>
                  <p className="text-sm text-muted-foreground">
                    Recommended: &lt; 30%
                  </p>
                </div>
                <Progress value={utilization} />
                <div className="flex justify-between mt-1 text-xs text-muted-foreground">
                  <span>0%</span>
                  <span>100%</span>
                </div>
                {isHighUtilization && (
                  <div className="p-3 mt-4 flex items-start gap-3 bg-destructive/10 border border-destructive/20 text-destructive rounded-lg text-sm">
                    <AlertTriangle className="h-5 w-5 flex-shrink-0" />
                    <p><span className="font-semibold">High Utilization Alert:</span> Your credit utilization is above the recommended 30%, which could be negatively impacting your score.</p>
                  </div>
                )}
              </div>
              <p className="text-sm text-muted-foreground">
                Your credit utilization ratio is one of the most important factors in your credit score. Keeping it low shows lenders you're not over-reliant on credit. Aim to keep it below 30%.
              </p>
            </div>
          </CardContent>
        </Card>
        <div className="space-y-6 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Credit Health Summary</CardTitle>
              <CardDescription>Key factors affecting your score.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                <div className="flex items-center gap-3">
                  <CalendarCheck className="h-6 w-6 text-primary" />
                  <div>
                    <p className="font-semibold">On-Time Payments</p>
                    <p className="text-sm text-muted-foreground">Keep up the great work!</p>
                  </div>
                </div>
                <p className="text-lg font-bold text-primary">24 mo.</p>
              </div>
              <div className="text-sm text-muted-foreground space-y-2">
                  <p className="font-semibold text-card-foreground mb-1">Strategic Payments</p>
                  <p>Paying down balances with high utilization can give your score a quick boost. Even small extra payments on cards over 30% utilization can make a big difference.</p>
              </div>
            </CardContent>
          </Card>
          <CreditPageClient />
        </div>
      </div>
    </div>
  );
}
