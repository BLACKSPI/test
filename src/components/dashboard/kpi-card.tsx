import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { cn, formatCurrency } from "@/lib/utils";
import type { LucideIcon } from "lucide-react";

interface KpiCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  isAccent?: boolean;
}

export default function KpiCard({ title, value, icon: Icon, isAccent = false }: KpiCardProps) {
  return (
    <Card className={cn(isAccent && "bg-accent/20 border-accent")}>
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle>
        <Icon className="h-4 w-4 text-muted-foreground" />
      </CardHeader>
      <CardContent>
        <div className={cn("text-2xl font-bold", isAccent && "text-primary")}>
          {formatCurrency(value)}
        </div>
      </CardContent>
    </Card>
  );
}
