import QuoteCard from "./QuoteCard";
import { Quote } from "../types";

interface QuoteListProps {
  quotes: Quote[];
  onUpdate: (id: string, text: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function QuoteList({ quotes, onUpdate, onDelete }: QuoteListProps) {
  return (
    <div className="grid gap-4">
      {quotes.map((quote) => (
        <QuoteCard key={quote._id} quote={quote} onUpdate={onUpdate} onDelete={onDelete} />
      ))}
    </div>
  );
}
