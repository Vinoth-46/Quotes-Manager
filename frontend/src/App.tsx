import { useEffect, useState, useMemo } from "react";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Toaster, toast } from "sonner";

interface Quote {
  _id: string;
  text: string;
  author?: string;
  createdAt?: string;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:4000";

export default function App() {
  const [quotes, setQuotes] = useState<Quote[]>([]);
  const [quoteText, setQuoteText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const maxChars = 200;

  useEffect(() => {
    fetchQuotes();
  }, []);

  const fetchQuotes = () => {
    axios
      .get(`${API_URL}/api/quotes`)
      .then((res) => setQuotes(res.data))
      .catch(() => toast.error("Failed to fetch quotes"));
  };

  const addOrUpdateQuote = async () => {
    if (!quoteText.trim()) {
      toast.warning("Please enter a quote");
      return;
    }
    if (quoteText.length > maxChars) {
      toast.warning(`Quote must be under ${maxChars} characters`);
      return;
    }

    setLoading(true);

    try {
      if (editingId) {
        await axios.put(`${API_URL}/api/quotes/${editingId}`, { text: quoteText });
        toast.success("Quote updated successfully!");
        setQuotes((prev) =>
          prev.map((q) => (q._id === editingId ? { ...q, text: quoteText } : q))
        );
        setEditingId(null);
      } else {
        const newQuote = { text: quoteText };
        const optimistic = { _id: "temp-" + Date.now(), ...newQuote };
        setQuotes((prev) => [optimistic, ...prev]); // optimistic UI
        const res = await axios.post(`${API_URL}/api/quotes`, newQuote);
        setQuotes((prev) =>
          prev.map((q) => (q._id === optimistic._id ? res.data : q))
        );
        toast.success("Quote added successfully!");
      }
      setQuoteText("");
    } catch {
      toast.error(editingId ? "Failed to update quote" : "Failed to add quote");
    } finally {
      setLoading(false);
    }
  };

  const startEditing = (id: string, text: string) => {
    setEditingId(id);
    setQuoteText(text);
  };

  const deleteQuote = async (id: string) => {
    const backup = quotes;
    setQuotes((prev) => prev.filter((q) => q._id !== id)); // optimistic UI
    try {
      await axios.delete(`${API_URL}/api/quotes/${id}`);
      toast.success("Quote deleted successfully!");
    } catch {
      setQuotes(backup);
      toast.error("Failed to delete quote");
    }
  };

  const filteredQuotes = useMemo(() => {
    return quotes.filter((q) =>
      q.text.toLowerCase().includes(search.toLowerCase())
    );
  }, [quotes, search]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Fixed Add Bar */}
      <div className="sticky top-0 z-10 bg-white border-b p-4 flex gap-2 shadow-sm">
        <Input
          placeholder="Enter a quote..."
          value={quoteText}
          onChange={(e) => setQuoteText(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addOrUpdateQuote();
            if (e.key === "Escape") {
              setQuoteText("");
              setEditingId(null);
            }
          }}
        />
        <Button onClick={addOrUpdateQuote} disabled={loading}>
          {loading ? "Saving..." : editingId ? "Update" : "Add"}
        </Button>
        <span
          className={`text-sm ml-2 ${
            quoteText.length > maxChars ? "text-red-500" : "text-gray-500"
          }`}
        >
          {quoteText.length}/{maxChars}
        </span>
      </div>

      {/* Search */}
      <div className="max-w-xl mx-auto mt-4 px-4">
        <Input
          placeholder="Search quotes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Quote List */}
      <div className="max-w-xl mx-auto mt-4 px-4 space-y-3">
        {filteredQuotes.length === 0 && (
          <p className="text-center text-gray-500">No quotes found.</p>
        )}
        {filteredQuotes.map((q) => (
          <div
            key={q._id}
            className="p-4 bg-white rounded-lg shadow hover:shadow-md transition flex justify-between items-center"
          >
            <div>
              <p className="font-medium">{q.text}</p>
              {q.author && (
                <p className="text-sm text-gray-500">— {q.author}</p>
              )}
              {q.createdAt && (
                <p className="text-xs text-gray-400">
                  {new Date(q.createdAt).toLocaleString()}
                </p>
              )}
            </div>
            <div className="flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => startEditing(q._id, q.text)}
                disabled={loading}
              >
                Edit
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => deleteQuote(q._id)}
                disabled={loading}
              >
                Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      <Toaster position="top-right" richColors />
    </div>
  );
}
