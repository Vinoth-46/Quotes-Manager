import { useState } from "react";
import { Quote } from "../types";

interface QuoteCardProps {
  quote: Quote;
  onUpdate: (id: string, text: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

export default function QuoteCard({ quote, onUpdate, onDelete }: QuoteCardProps) {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [text, setText] = useState<string>(quote.text);
  const [loading, setLoading] = useState<boolean>(false);

  const handleSave = async () => {
    if (!text.trim() || text.length > 120) return;
    setLoading(true);
    await onUpdate(quote._id, text.trim());
    setIsEditing(false);
    setLoading(false);
  };

  return (
    <div className="border rounded p-4 flex justify-between items-center hover:shadow-md transition">
      {isEditing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="flex-1 border p-1 mr-2"
          disabled={loading}
          maxLength={120}
        />
      ) : (
        <p className="flex-1">{quote.text}</p>
      )}
      <div className="flex gap-2">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              disabled={loading}
              className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600 transition disabled:opacity-50"
            >
              Save
            </button>
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 bg-gray-300 rounded hover:bg-gray-400 transition"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(quote._id)}
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </div>
  );
}
