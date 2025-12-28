import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface HRStatsCardProps {
  title: string;
  value: string | number;
  change?: number;
  icon: LucideIcon;
  iconColor?: string;
}

const HRStatsCard = ({
  title,
  value,
  change,
  icon: Icon,
  iconColor = "text-teal",
}: HRStatsCardProps) => {
  const isPositive = change && change > 0;
  const isNegative = change && change < 0;

  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:border-teal/30 transition-colors group">
      <div className="flex items-start justify-between mb-4">
        <div className={cn(
          "p-3 rounded-lg bg-secondary/50 group-hover:scale-110 transition-transform",
          iconColor
        )}>
          <Icon className="h-6 w-6" />
        </div>
        {change !== undefined && (
          <div className={cn(
            "flex items-center gap-1 text-sm font-medium px-2 py-1 rounded-full",
            isPositive && "text-teal bg-teal/10",
            isNegative && "text-red-400 bg-red-400/10",
            !isPositive && !isNegative && "text-muted-foreground bg-muted"
          )}>
            {isPositive ? (
              <TrendingUp className="h-3 w-3" />
            ) : isNegative ? (
              <TrendingDown className="h-3 w-3" />
            ) : null}
            {Math.abs(change)}%
          </div>
        )}
      </div>
      <p className="text-3xl font-bold text-foreground mb-1">{value}</p>
      <p className="text-sm text-muted-foreground">{title}</p>
    </div>
  );
};

export default HRStatsCard;
