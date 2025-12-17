// src/components/ChatSidebar.tsx
type Props = {
  sessions: any[];
  current: number | null;
  onSelect: (id: number) => void;
  onNew: () => void;
};

export default function ChatSidebar({
  sessions,
  current,
  onSelect,
  onNew,
}: Props) {
  return (
    <div className="w-64 border-r bg-white h-full flex flex-col">
      <div className="p-4 flex justify-between items-center border-b">
        <h2 className="font-semibold">Chats</h2>
        <button
          onClick={onNew}
          className="bg-indigo-600 text-white text-sm px-3 py-1 rounded-lg"
        >
          + New
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-2">
        {sessions.map((s) => (
          <button
            key={s.id}
            onClick={() => onSelect(s.id)}
            className={`w-full text-left px-3 py-2 rounded-lg mb-2 ${
              current === s.id
                ? "bg-indigo-100 border border-indigo-300"
                : "hover:bg-gray-100"
            }`}
          >
            Chat {s.id}
          </button>
        ))}
      </div>
    </div>
  );
}
