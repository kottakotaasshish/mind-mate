export default function MessageInput({
  value,
  onChange,
  onSend,
}: {
  value: string;
  onChange: (t: string) => void;
  onSend: () => void;
}) {
  return (
    <div className="flex gap-2 p-3 border-t">
      <input
        className="flex-1 border rounded-lg px-3 py-2"
        placeholder="Type a message…"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => e.key === "Enter" && onSend()}
      />
      <button
        onClick={onSend}
        className="px-4 py-2 bg-indigo-600 text-white rounded-lg"
      >
        Send
      </button>
    </div>
  );
}
