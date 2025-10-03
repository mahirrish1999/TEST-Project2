import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, MessageSquare } from "lucide-react";
import StarRating from "./StarRating";

interface CoinCardProps {
  id: string;
  name: string;
  symbol: string;
  image: string;
  rating: number;
  totalRatings: number;
  price: number;
  priceChange24h: number;
  marketCap: number;
  topComment?: string;
}

export default function CoinCard({
  id,
  name,
  symbol,
  rating,
  totalRatings,
  price,
  priceChange24h,
  marketCap,
  topComment
}: CoinCardProps) {
  const isPositive = priceChange24h >= 0;

  return (
    <Card 
      className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all"
      data-testid={`card-coin-${id}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary/20 to-accent/20 flex items-center justify-center">
            <span className="text-2xl font-bold font-mono">{symbol.slice(0, 2)}</span>
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div>
              <h3 className="text-xl font-display font-bold" data-testid={`text-coin-name-${id}`}>
                {name}
              </h3>
              <p className="text-sm text-muted-foreground font-mono">{symbol}</p>
            </div>
            <div className="text-right">
              <p className="text-lg font-mono font-semibold" data-testid={`text-price-${id}`}>
                ${price.toLocaleString()}
              </p>
              <div className={`flex items-center gap-1 text-sm font-medium ${
                isPositive ? 'text-chart-2' : 'text-destructive'
              }`}>
                {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
                {Math.abs(priceChange24h).toFixed(2)}%
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-3">
            <StarRating rating={rating} readonly size="sm" />
            <span className="text-sm text-muted-foreground">
              ({totalRatings.toLocaleString()} ratings)
            </span>
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            <Badge variant="secondary" className="font-mono text-xs">
              MCap: ${(marketCap / 1e9).toFixed(2)}B
            </Badge>
          </div>

          {topComment && (
            <div className="flex items-start gap-2 p-3 bg-muted/50 rounded-md">
              <MessageSquare className="h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5" />
              <p className="text-sm text-muted-foreground line-clamp-2">{topComment}</p>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
