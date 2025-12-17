export default function QuickPrompts({
  onSelect,
}: {
  onSelect: (text: string) => void;
}) {
  const prompts = [
    "I'm feeling anxious today",
    "I feel lonely",
    "I need motivation",
    "I'm stressed about my work",
  ];

  return (
    <div className="flex gap-2 p-3 border-b bg-white">
      {prompts.map((p, i) => (
        <button
          key={i}
          onClick={() => onSelect(p)}
          className="px-3 py-1 rounded-full bg-gray-200 text-sm hover:bg-gray-300"
        >
          {p}
        </button>
      ))}
    </div>
  );
}
