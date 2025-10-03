import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Book, Clock } from "lucide-react";

interface WikiArticleProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  readTime: number;
}

export default function WikiArticle({
  id,
  title,
  excerpt,
  category,
  difficulty,
  readTime
}: WikiArticleProps) {
  const difficultyColor = {
    Beginner: "bg-chart-2/10 text-chart-2 border-chart-2/20",
    Intermediate: "bg-chart-4/10 text-chart-4 border-chart-4/20",
    Advanced: "bg-destructive/10 text-destructive border-destructive/20"
  };

  return (
    <Card 
      className="p-6 hover-elevate active-elevate-2 cursor-pointer transition-all"
      data-testid={`article-${id}`}
    >
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center">
            <Book className="h-6 w-6 text-primary" />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <h3 className="text-xl font-display font-bold" data-testid={`text-title-${id}`}>
              {title}
            </h3>
          </div>

          <p className="text-muted-foreground mb-4 leading-relaxed line-clamp-2" data-testid={`text-excerpt-${id}`}>
            {excerpt}
          </p>

          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant="secondary" className="text-xs">
              {category}
            </Badge>
            <Badge className={`text-xs border ${difficultyColor[difficulty]}`}>
              {difficulty}
            </Badge>
            <div className="flex items-center gap-1 text-sm text-muted-foreground ml-auto">
              <Clock className="h-4 w-4" />
              {readTime} min read
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
