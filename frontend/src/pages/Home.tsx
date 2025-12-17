import { Link } from "react-router-dom";
import Card from "../components/Card";

export default function Home() {
  return (
    <main className="container-page">
      {/* HERO */}
      <section className="section">
        <div className="hero">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
            <div className="max-w-2xl">
              <h1>MindMate — your friendly emotion companion</h1>
              <p className="mt-3 max-w-xl opacity-90">
                Your personal AI space to talk, reflect, and understand how you
                feel — with supportive chat and a built-in emotion analyzer.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link to="/chat" className="primary-btn">
                  Start Chat
                </Link>
                <Link to="/analyze" className="subtle-btn">
                  Try Analyzer
                </Link>
              </div>
            </div>

            {/* Optional illustration */}
            <div className="flex-1 hidden md:block">
              <div className="rounded-2xl bg-white/15 aspect-[16/10] md:aspect-[4/3] shadow-inner" />
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES: Only Chat + Analyzer */}
      <section className="section">
        <div className="grid gap-6 lg:grid-cols-2">
          <Card className="p-8">
            <div className="text-4xl">💬</div>
            <h3 className="mt-2 text-2xl font-semibold">Chat with MindMate</h3>
            <p className="mt-2 text-base text-slate-600">
              A supportive space to share what’s on your mind and receive
              gentle, helpful responses tailored to you.
            </p>
            <Link to="/chat" className="mt-5 inline-block primary-btn">
              Start Chat
            </Link>
          </Card>

          <Card className="p-8">
            <div className="text-4xl">🔎</div>
            <h3 className="mt-2 text-2xl font-semibold">Emotion Analyzer</h3>
            <p className="mt-2 text-base text-slate-600">
              Paste any text and instantly understand the emotional tone behind
              it.
            </p>
            <Link to="/analyze" className="mt-5 inline-block primary-btn">
              Open Analyzer
            </Link>
          </Card>
        </div>
      </section>

      {/* CLEAN FOOTER (optional small line) */}
      <section className="section mb-10">
        <p className="text-xs text-slate-500">
          MindMate helps you reflect and grow through thoughtful AI-powered
          insights.
        </p>
      </section>
    </main>
  );
}
