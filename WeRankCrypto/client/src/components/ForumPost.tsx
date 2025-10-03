import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MessageSquare, ArrowBigUp, ArrowBigDown } from "lucide-react";
import { useState } from "react";

interface ForumPostProps {
  id: string;
  author: string;
  authorInitials: string;
  title: string;
  content: string;
  tags: string[];
  upvotes: number;
  commentCount: number;
  timestamp: string;
}

export default function ForumPost({
  id,
  author,
  authorInitials,
  title,
  content,
  tags,
  upvotes: initialUpvotes,
  commentCount,
  timestamp
}: ForumPostProps) {
  const [upvotes, setUpvotes] = useState(initialUpvotes);
  const [voted, setVoted] = useState<'up' | 'down' | null>(null);

  const handleVote = (type: 'up' | 'down') => {
    if (voted === type) {
      setVoted(null);
      setUpvotes(initialUpvotes);
    } else {
      setVoted(type);
      setUpvotes(type === 'up' ? initialUpvotes + 1 : initialUpvotes - 1);
    }
    console.log(`Voted ${type} on post ${id}`);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid={`post-${id}`}>
      <div className="flex gap-4">
        <div className="flex flex-col items-center gap-2 flex-shrink-0">
          <Button
            variant="ghost"
            size="icon"
            className={`h-8 w-8 ${voted === 'up' ? 'text-primary' : ''}`}
            onClick={() => handleVote('up')}
            data-testid={`button-upvote-${id}`}
          >
            <ArrowBigUp className={`h-5 w-5 ${voted === 'up' ? 'fill-primary' : ''}`} />
          </Button>
          <span className={`font-mono font-semibold ${
            voted === 'up' ? 'text-primary' : voted === 'down' ? 'text-destructive' : ''
          }`}>
            {upvotes}
          </span>
          <Button
            variant="ghost"
            size="icon"
            className={`h-8 w-8 ${voted === 'down' ? 'text-destructive' : ''}`}
            onClick={() => handleVote('down')}
            data-testid={`button-downvote-${id}`}
          >
            <ArrowBigDown className={`h-5 w-5 ${voted === 'down' ? 'fill-destructive' : ''}`} />
          </Button>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start gap-3 mb-3">
            <Avatar className="h-10 w-10">
              <AvatarFallback className="bg-primary/10 text-primary font-semibold">
                {authorInitials}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-semibold" data-testid={`text-author-${id}`}>{author}</span>
                <span className="text-sm text-muted-foreground">•</span>
                <span className="text-sm text-muted-foreground">{timestamp}</span>
              </div>
              <h3 className="text-xl font-semibold mb-2" data-testid={`text-title-${id}`}>
                {title}
              </h3>
            </div>
          </div>

          <p className="text-muted-foreground mb-4 leading-relaxed" data-testid={`text-content-${id}`}>
            {content}
          </p>

          <div className="flex items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="text-xs">
                  {tag}
                </Badge>
              ))}
            </div>

            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-2"
              data-testid={`button-comments-${id}`}
            >
              <MessageSquare className="h-4 w-4" />
              {commentCount} comments
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
