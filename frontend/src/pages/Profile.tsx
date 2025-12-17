import Card from "../components/Card";

type JournalEntry = {
  text: string;
  mood: string;
};

export default function Profile() {
  const email = localStorage.getItem("email")?.toLowerCase() || "";
  console.log("email", email);

  const profiles: Record<
    string,
    {
      lastMood: string;
      entries: number;
      frequent: string;
      journal: JournalEntry[];
    }
  > = {
    t1: {
      lastMood: "😊 Joy",
      entries: 7,
      frequent: "Joy",
      journal: [
        { text: "Had a productive and happy morning!", mood: "Joy" },
        { text: "Feeling confident finishing my project.", mood: "Joy" },
        { text: "Calm evening walk.", mood: "Neutral" },
      ],
    },
    t2: {
      lastMood: "😟 Anxiety",
      entries: 4,
      frequent: "Fear",
      journal: [
        { text: "A bit stressed about the interview tomorrow.", mood: "Fear" },
        { text: "Feeling overwhelmed with deadlines.", mood: "Fear" },
        { text: "Relaxed after talking to a friend.", mood: "Neutral" },
      ],
    },
    t3: {
      lastMood: "😔 Sadness",
      entries: 6,
      frequent: "Sadness",
      journal: [
        { text: "Feeling low today.", mood: "Sadness" },
        { text: "Missed home a lot recently.", mood: "Sadness" },
        { text: "Trying to stay positive.", mood: "Neutral" },
      ],
    },
    t4: {
      lastMood: "😡 Anger",
      entries: 5,
      frequent: "Anger",
      journal: [
        { text: "Very frustrated with work delays.", mood: "Anger" },
        { text: "Got irritated during a meeting.", mood: "Anger" },
        { text: "Cooling down with music.", mood: "Neutral" },
      ],
    },
    t5: {
      lastMood: "😌 Calm",
      entries: 9,
      frequent: "Calm",
      journal: [
        { text: "Meditated this morning, felt peaceful.", mood: "Calm" },
        { text: "Great focus during study session.", mood: "Neutral" },
        { text: "Comfortable and relaxed today.", mood: "Calm" },
      ],
    },
  };

  // Detect if email contains test1–test5
  const userKey = Object.keys(profiles).find((k) => email.includes(k));

  // FULL DEFAULT CASE (OLD PROFILE FUNCTIONALITY RESTORED)
  const defaultProfile = {
    lastMood: "😊 Joy",
    entries: 5,
    frequent: "Neutral",
    journal: [
      {
        text: "“Feeling excited about the presentation!”",
        mood: "Joy",
      },
      {
        text: "“A bit anxious for tomorrow’s exam.”",
        mood: "Fear",
      },
      {
        text: "“Calm after a long walk.”",
        mood: "Neutral",
      },
    ],
  };

  // Choose custom profile OR default
  const data = userKey ? profiles[userKey] : defaultProfile;

  return (
    <div className="grid gap-4 md:grid-cols-3">
      {/* TOP STATS */}
      <Card className="md:col-span-2">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-500">
              {userKey ? `Hello, ${userKey}` : "Welcome!"}
            </div>
            <div className="text-xl font-semibold">
              {userKey ? "Your Mood Overview" : "Your Emotion Summary"}
            </div>
          </div>
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <Stat label="Last mood" value={data.lastMood} />
          <Stat label="This week entries" value={String(data.entries)} />
          <Stat label="Most frequent" value={data.frequent} />
        </div>
      </Card>

      {/* JOURNAL LIST */}
      <Card className="md:col-span-3">
        <div className="text-lg font-semibold">
          {userKey ? "Recent Journal" : "Latest Reflections"}
        </div>

        <ul className="mt-2 grid gap-2 text-sm text-gray-700">
          {data.journal.map((entry: JournalEntry, idx: number) => (
            <li
              key={idx}
              className="flex justify-between border rounded-xl p-3"
            >
              <span>{entry.text}</span>
              <span className="text-indigo-600 font-medium">{entry.mood}</span>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border p-4">
      <div className="text-sm text-gray-500">{label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}
