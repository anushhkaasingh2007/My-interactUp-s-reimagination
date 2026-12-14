import React, { useState } from 'react';
import { Award, Check, Copy, RotateCcw, Trophy } from 'lucide-react';
import { STREAK_LEVELS } from '../content/siteContent';

const POST_TEMPLATES: Record<string, (win: string) => string> = {
  fluency: (win) =>
    `Impromptu Speaking Milestone at InteractUp\n\nI used to feel stage anxiety whenever handed a microphone. Today, I reached a clear personal milestone:\n\n"${win}"\n\nWeekly small-group fluency coaching batches with Mrs. Shweta Shukla are steadily sharpening my structured speaking confidence (batches are capped at 4 peers for focused feedback).\n\nThe core community is free and supportive for students, professionals, and founders across every academic stream.\n\n#InteractUp #PublicSpeaking #CommunicationSkills #Confidence`,
  streak: (win) =>
    `Streak Rewards Ladder Milestone Verified\n\nConsistency beats isolated bursts. I just recorded a verified rank milestone on the InteractUp Streak Rewards ladder:\n\n"${win}"\n\nProgress pauses rather than resetting after a loss, encouraging disciplined ongoing practice.\n\nIf you are looking for an ego-free community to practice speaking and structured problem-solving, happy to connect.\n\n#SoftSkills #CareerGrowth #Discipline #InteractUp`,
  casing: (win) =>
    `Case Study Challenge Update\n\nCollaborated with an interdisciplinary peer team inside InteractUp to solve a structured casing challenge:\n\n"${win}"\n\nPractical peer execution across engineering, medical, law, management, and arts streams.\n\n#CaseStudy #Leadership #Collaboration #InteractUp`,
  wellness: (win) =>
    `Peer Support & Communication Milestone\n\nSkill development works best alongside grounded peer support. Today inside Connect Circle:\n\n"${win}"\n\nCurated groups of 10-12 peers discussing university bottlenecks, career clarity, and steady growth.\n\n#PeerSupport #StudentCommunity #Communication #InteractUp`,
  startup: (win) =>
    `Startup Chapter Update\n\nTested and refined our early-stage venture assumptions with fellow builders inside the InteractUp Start-Up Group:\n\n"${win}"\n\nFrom go-to-market frameworks to pitch feedback, steady execution makes the difference.\n\n#Startups #Entrepreneurship #InteractUp`,
};

export const StreakAndPortfolio: React.FC = () => {
  const [levelIdx, setLevelIdx] = useState(-1);
  const [streak, setStreak] = useState(0);
  const [needsReclaim, setNeedsReclaim] = useState(false);
  const [feed, setFeed] = useState<{ type: 'init' | 'win' | 'loss'; text: string }[]>([
    {
      type: 'init',
      text: 'Welcome to the InteractUp Streak Simulator. Win or lose rounds to preview the rank-preservation workflow.',
    },
  ]);

  const [milestone, setMilestone] = useState<string>('fluency');
  const [winInput, setWinInput] = useState('');
  const [generatedPost, setGeneratedPost] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleWin = () => {
    if (needsReclaim) {
      setNeedsReclaim(false);
      setStreak(1);
      const lvl = STREAK_LEVELS[levelIdx]?.name || 'Newcomer';
      setFeed((prev) => [
        ...prev,
        { type: 'win', text: `Rank reclaimed. Defended level: ${lvl}. Current streak: 1.` },
      ]);
      return;
    }

    const nextStreak = streak + 1;
    setStreak(nextStreak);
    if (levelIdx < STREAK_LEVELS.length - 1) {
      const nextIdx = levelIdx + 1;
      setLevelIdx(nextIdx);
      setFeed((prev) => [
        ...prev,
        {
          type: 'win',
          text: `Win streak continues. Promoted to ${STREAK_LEVELS[nextIdx].name}. Streak: ${nextStreak}.`,
        },
      ]);
    } else {
      setFeed((prev) => [
        ...prev,
        {
          type: 'win',
          text: `Win streak continues at maximum level: Gold 1. Streak: ${nextStreak}.`,
        },
      ]);
    }
  };

  const handleLose = () => {
    setStreak(0);
    if (levelIdx >= 0) {
      setNeedsReclaim(true);
      const lvl = STREAK_LEVELS[levelIdx].name;
      setFeed((prev) => [
        ...prev,
        {
          type: 'loss',
          text: `Streak paused. Win your next round to reclaim your saved rank of ${lvl}.`,
        },
      ]);
    } else {
      setFeed((prev) => [
        ...prev,
        {
          type: 'loss',
          text: 'Round not won. Level remains at Newcomer.',
        },
      ]);
    }
  };

  const handleReset = () => {
    setLevelIdx(-1);
    setStreak(0);
    setNeedsReclaim(false);
    setFeed([
      {
        type: 'init',
        text: 'Welcome to the InteractUp Streak Simulator. Win or lose rounds to preview the rank-preservation workflow.',
      },
    ]);
  };

  const handleGeneratePost = () => {
    const cleanWin =
      winInput.trim() || 'Completed a structured impromptu speaking milestone with InteractUp.';
    const formatter = POST_TEMPLATES[milestone] || POST_TEMPLATES.fluency;
    setGeneratedPost(formatter(cleanWin));
  };

  const handleCopyPost = async () => {
    if (!generatedPost) return;
    try {
      await navigator.clipboard.writeText(generatedPost);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback
    }
  };

  const currentLevelName = levelIdx >= 0 ? STREAK_LEVELS[levelIdx].name : 'Newcomer';

  return (
    <section
      id="streak"
      className="border-b border-slate-200 bg-slate-50 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Certificate Streak System */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-700">
              Streak Rewards Ladder
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 text-balance sm:text-4xl">
              Certificate <span className="text-blue-700">Streak System</span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Consistent preparation builds lasting communication poise. Earn verified achievement certificates across fluency debates and active showcases.
            </p>

            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              <li>
                <strong className="text-slate-900">Pauses on Loss:</strong> Losing a round does not reset your rank; your tier remains saved.
              </li>
              <li>
                <strong className="text-slate-900">Resume Journey:</strong> Your next victory resumes directly where your streak paused.
              </li>
              <li>
                <strong className="text-slate-900">LinkedIn Verification:</strong> Certificates include a verifiable reference ID for applications and resumes.
              </li>
            </ul>

            {/* Interactive Streak Simulator */}
            <div className="mt-7 rounded-2xl border border-slate-200 bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-blue-700" aria-hidden="true" />
                  <h3 className="text-lg font-bold text-slate-900">
                    Streak Simulator
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span>
                    Current Level:{' '}
                    <strong className="text-blue-700">{currentLevelName}</strong>
                  </span>
                  <span className="font-mono-tabular">
                    Win Streak: <strong>{streak}</strong>
                  </span>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {STREAK_LEVELS.map((lvl, idx) => {
                  const isActive = idx === levelIdx;
                  const isPassed = idx < levelIdx;
                  return (
                    <div
                      key={lvl.name}
                      className={`rounded-xl border p-3 transition-all ${
                        isActive
                          ? 'border-blue-700 bg-blue-50'
                          : isPassed
                          ? 'border-emerald-300 bg-emerald-50'
                          : 'border-slate-200 bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-slate-900">
                        <span>{lvl.name}</span>
                        <Award
                          className={`h-4 w-4 ${
                            isActive ? 'text-blue-700' : isPassed ? 'text-emerald-600' : 'text-slate-400'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-1 text-[11px] text-slate-500">
                        {lvl.badge}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleWin}
                  className="inline-flex min-h-[44px] items-center rounded-xl bg-[#0F2942] px-4 py-2 text-xs font-semibold text-white hover:bg-[#163A5C]"
                >
                  Win Match
                </button>
                <button
                  type="button"
                  onClick={handleLose}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Lose Match
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              <div className="mt-4 max-h-32 space-y-1.5 overflow-y-auto rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                {feed.map((entry, idx) => (
                  <div
                    key={idx}
                    className={
                      entry.type === 'win'
                        ? 'font-medium text-emerald-700'
                        : entry.type === 'loss'
                        ? 'font-medium text-amber-700'
                        : 'text-slate-600'
                    }
                  >
                    {entry.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: LinkedIn Portfolio Builder */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-2xl border border-slate-200 bg-white p-6">
              <h3 className="text-xl font-bold text-slate-900">
                LinkedIn <span className="text-blue-700">Portfolio Builder</span>
              </h3>
              <p className="mt-1.5 text-sm text-slate-600">
                Convert your verified milestones and speaking wins into clear, professional LinkedIn updates.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="formatter-milestone"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Select Your Accomplishment
                  </label>
                  <select
                    id="formatter-milestone"
                    value={milestone}
                    onChange={(e) => setMilestone(e.target.value)}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none"
                  >
                    <option value="fluency">Completed weekly Fluency Debate Session</option>
                    <option value="streak">Unlocked verified Streak Rewards Certificate</option>
                    <option value="casing">Solved a corporate case study challenge</option>
                    <option value="wellness">Shared a milestone in Connect Circle</option>
                    <option value="startup">Pitched a startup concept at Launchpad</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="formatter-win-input"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Describe Your Win in 1 Sentence
                  </label>
                  <input
                    id="formatter-win-input"
                    type="text"
                    value={winInput}
                    onChange={(e) => setWinInput(e.target.value)}
                    placeholder="e.g. Delivered a 2-minute impromptu speech cleanly on topic."
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleGeneratePost}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl bg-[#0F2942] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#163A5C]"
                >
                  Generate LinkedIn Draft
                </button>

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 text-xs">
                    <div>
                      <strong className="text-slate-900">InteractUp Member</strong>
                      <div className="text-[11px] text-slate-500">
                        Communication &amp; Leadership Track
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPost}
                      disabled={!generatedPost}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? 'Copied' : 'Copy Draft'}</span>
                    </button>
                  </div>
                  <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700">
                    {generatedPost || 'Click "Generate LinkedIn Draft" to format your accomplishment post.'}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
