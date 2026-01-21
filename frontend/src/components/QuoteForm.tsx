import { useState, FormEvent } from "react";

interface QuoteFormProps {
  onAdd: (text: string) => Promise<void>;
}

export default function QuoteForm({ onAdd }: QuoteFormProps) {
  const [text, setText] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!text.trim() || text.length > 120) return;

    setLoading(true);
    await onAdd(text.trim());
    setText("");
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 mb-4">
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter a quote"
        className="flex-1 border rounded p-2"
        disabled={loading}
        maxLength={120}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600 transition disabled:opacity-50"
        disabled={loading || !text.trim()}
      >
        {loading ? "Adding..." : "Add"}
      </button>
    </form>
  );
}
