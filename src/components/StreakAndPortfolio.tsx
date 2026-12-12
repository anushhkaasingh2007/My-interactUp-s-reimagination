import React, { useState } from 'react';
import { Award, Check, Copy, RotateCcw, Trophy } from 'lucide-react';
import { STREAK_LEVELS } from '../content/siteContent';
import { playStageChime } from '../utils/stageAudio';

const POST_TEMPLATES: Record<string, (win: string) => string> = {
  fluency: (win) =>
    `🚀 UNLOCKED: Impromptu Speaking Milestone at InteractUp!\n\nI used to feel absolute stage anxiety when handed a microphone. Today, I made a breakthrough:\n\n👉 "${win}"\n\nWeekly small-group fluency coaching batches with Mrs. Shweta Shukla are completely transforming my speaking confidence. There are only 4 peers in a batch, allowing personal attention.\n\nBest of all? The community is 100% free and supportive for students, professionals, and creatives across every academic stream.\n\nConsistent upskilling starts here. Upwards! 📈\n\n#InteractUp #PublicSpeaking #StageFear #Confidence #GenZBuilders`,
  streak: (win) =>
    `🎖️ SECURED: Streak Rewards Ladder Milestone verified!\n\nConsistency beats talent. I just locked in a verified certificate rank on the InteractUp Streak Rewards ladder:\n\n👉 "${win}"\n\nThe most unique part? Progress saves on match losses, taking away the fear of reset and encouraging constant practice.\n\nIf you want to join an ego-free, supportive circle to practice soft skills and problem-solving, let's connect! 🤝\n\n#SoftSkills #CareerGrowth #Discipline #Networking #InteractUp`,
  casing: (win) =>
    `📊 CASE STUDY CHALLENGE: Solved!\n\nToday, I collaborated in an inclusive team of student builders to solve a complex casing challenge inside the InteractUp chapter:\n\n👉 "${win}"\n\nNo transactional networking here—just mutual upskilling, operations casework, and friendly interdisciplinary problem-solving.\n\nExchange career plans, CV directories, and raise startup ideation checks with peers across engineering, medical, law, management, and creative streams. 💡\n\n#Casing #Leadership #Collaboration #GenZ #InteractUp`,
  wellness: (win) =>
    `🤍 STRANGERS BECOME FAMILY: Unlocking Mental Wellness Circles\n\nWe talk constantly about CVs and career growth, but emotional support is the ultimate soft skill. Today inside Connect Circle:\n\n👉 "${win}"\n\nCurated virtual groups of 10-12 peers sharing university bottlenecks, career anxieties, and milestones in a safe, judgment-free wellness circle.\n\nNo masks. Just real human support. 🤍\n\n#MentalHealth #SupportCircles #Wellness #StudentLife #InteractUp`,
  startup: (win) =>
    `💡 PITCH INITIATED: Startup chapter check-ins\n\nWe tested, iterated, and pitched our early-stage startup framework to fellow builders inside the InteractUp Startup Check-ins:\n\n👉 "${win}"\n\nFrom marketing strategy check sheets to operational co-founder matchmaker circles, we are turning theories into execution.\n\n100% free and supportive launchpad for Gen-Z builders! 💡\n\n#Startup #Entrepreneurship #Builders #Launchpad #InteractUp`,
};

export const StreakAndPortfolio: React.FC = () => {
  const [levelIdx, setLevelIdx] = useState(-1);
  const [streak, setStreak] = useState(0);
  const [needsReclaim, setNeedsReclaim] = useState(false);
  const [feed, setFeed] = useState<{ type: 'init' | 'win' | 'loss'; text: string }[]>([
    {
      type: 'init',
      text: 'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.',
    },
  ]);

  const [milestone, setMilestone] = useState<string>('fluency');
  const [winInput, setWinInput] = useState('');
  const [generatedPost, setGeneratedPost] = useState<string>('');
  const [copied, setCopied] = useState(false);

  const handleWin = () => {
    playStageChime('promote');
    if (needsReclaim) {
      setNeedsReclaim(false);
      setStreak(1);
      const lvl = STREAK_LEVELS[levelIdx]?.name || 'Newcomer';
      setFeed((prev) => [
        ...prev,
        { type: 'win', text: `Rank reclaimed! You have defended your level: ${lvl}. Streak: 1` },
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
          text: `Win streak continues! Promoted to ${STREAK_LEVELS[nextIdx].name}. Streak: ${nextStreak}`,
        },
      ]);
    } else {
      setFeed((prev) => [
        ...prev,
        {
          type: 'win',
          text: `Excellent! Win streak continues at maximum level: Gold 1. Streak: ${nextStreak}`,
        },
      ]);
    }
  };

  const handleLose = () => {
    playStageChime('pause');
    setStreak(0);
    if (levelIdx >= 0) {
      setNeedsReclaim(true);
      const lvl = STREAK_LEVELS[levelIdx].name;
      setFeed((prev) => [
        ...prev,
        {
          type: 'loss',
          text: `Defeat! Streak count reset. Win your next match to defend and reclaim your rank of ${lvl}!`,
        },
      ]);
    } else {
      setFeed((prev) => [
        ...prev,
        {
          type: 'loss',
          text: 'Challenge lost! Consistent preparation is key. Level remains at Newcomer.',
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
        text: 'Welcome to the InteractUp Streak Simulator! Win or lose matches to view our locked progress system in action.',
      },
    ]);
  };

  const handleGeneratePost = () => {
    const cleanWin =
      winInput.trim() || 'I unlocked a critical soft-skill upskilling milestone!';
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
      className="border-b border-slate-900/10 bg-[#F3EFE6] py-14 dark:border-[#D4AF37]/15 dark:bg-[#050507] sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Left: Certificate Streak System */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wider text-amber-800 dark:text-[#F5D061]">
              STREAK REWARDS LADDER
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-slate-950 text-balance dark:text-white sm:text-4xl">
              CERTIFICATE{' '}
              <span className="font-editorial font-normal italic accent-gradient-text text-[1.12em]">
                STREAK SYSTEM
              </span>
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-stone-300">
              Consistent winning requires extreme discipline. Win soft-skill competitions, fluency debates, and active showcases to move up the ladder and claim secure, verified achievement certificates.
            </p>

            <ul className="mt-4 space-y-2 text-sm text-slate-700 dark:text-stone-300">
              <li>
                <strong className="text-slate-950 dark:text-white">Pauses on Loss:</strong> Losing does NOT reset your rank! Your level is saved.
              </li>
              <li>
                <strong className="text-slate-950 dark:text-white">Resume Journey:</strong> Your next victory picks up exactly where your streak paused.
              </li>
              <li>
                <strong className="text-slate-950 dark:text-white">LinkedIn Verification:</strong> Every certificate includes a secure database verification ID for resumes and job applications.
              </li>
            </ul>

            {/* Interactive Streak Simulator */}
            <div className="mt-7 rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-900/10 pb-4 dark:border-[#D4AF37]/15">
                <div className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-[#D4AF37]" aria-hidden="true" />
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-white">
                    Streak Simulator
                  </h3>
                </div>
                <div className="flex items-center gap-4 text-xs">
                  <span>
                    Current Level:{' '}
                    <strong className="text-amber-800 dark:text-[#F5D061]">{currentLevelName}</strong>
                  </span>
                  <span className="font-mono-tabular">
                    Win Streak: <strong>{streak}</strong>
                  </span>
                </div>
              </div>

              {/* Ladder Visualization */}
              <div className="mt-5 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                {STREAK_LEVELS.map((lvl, idx) => {
                  const isActive = idx === levelIdx;
                  const isPassed = idx < levelIdx;
                  return (
                    <div
                      key={lvl.name}
                      className={`rounded-xl border p-3 transition-all ${
                        isActive
                          ? 'border-amber-600 bg-amber-500/10 dark:border-[#F5D061] dark:bg-[#D4AF37]/15'
                          : isPassed
                          ? 'border-emerald-500/40 bg-emerald-500/5'
                          : 'border-slate-900/10 bg-slate-50 dark:border-[#D4AF37]/15 dark:bg-[#12141C]'
                      }`}
                    >
                      <div className="flex items-center justify-between text-xs font-bold text-slate-950 dark:text-white">
                        <span>{lvl.name}</span>
                        <Award
                          className={`h-4 w-4 ${
                            lvl.tier === 'gold'
                              ? 'text-amber-600 dark:text-[#F5D061]'
                              : lvl.tier === 'silver'
                              ? 'text-slate-400 dark:text-stone-300'
                              : 'text-amber-800 dark:text-amber-600'
                          }`}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-1 text-[11px] text-slate-500 dark:text-stone-400">
                        {lvl.badge}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Action Buttons */}
              <div className="mt-5 flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleWin}
                  className="inline-flex min-h-[44px] items-center rounded-xl px-4 py-2 text-xs font-bold text-[#050507] accent-gradient-bg"
                >
                  Win Match
                </button>
                <button
                  type="button"
                  onClick={handleLose}
                  className="inline-flex min-h-[44px] items-center rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-900/5 dark:border-[#D4AF37]/25 dark:text-stone-200 dark:hover:bg-[#D4AF37]/10"
                >
                  Lose Match
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-900/15 px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-900/5 dark:border-[#D4AF37]/20 dark:text-stone-300 dark:hover:bg-[#D4AF37]/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
              </div>

              {/* Simulation Feed */}
              <div className="mt-4 max-h-32 overflow-y-auto rounded-xl border border-slate-900/10 bg-slate-50 p-3 text-xs space-y-1.5 dark:border-[#D4AF37]/15 dark:bg-[#050507]">
                {feed.map((entry, idx) => (
                  <div
                    key={idx}
                    className={
                      entry.type === 'win'
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : entry.type === 'loss'
                        ? 'text-amber-700 dark:text-[#F5D061]'
                        : 'text-slate-600 dark:text-stone-400'
                    }
                  >
                    {entry.text}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Viral LinkedIn Portfolio Builder */}
          <div className="lg:col-span-5">
            <div className="h-full rounded-3xl border border-slate-900/10 bg-white p-6 dark:border-[#D4AF37]/20 dark:bg-[#0B0C10]">
              <h3 className="font-display text-xl font-bold text-slate-950 dark:text-white">
                VIRAL LINKEDIN{' '}
                <span className="font-editorial font-normal italic accent-gradient-text text-[1.12em]">
                  PORTFOLIO BUILDER
                </span>
              </h3>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-stone-300">
                Convert your upskilling streaks and weekly casing wins into highly engaging personal branding content instantly.
              </p>

              <div className="mt-5 space-y-4">
                <div>
                  <label
                    htmlFor="formatter-milestone"
                    className="block text-xs font-semibold text-slate-700 dark:text-stone-300"
                  >
                    Select Your Accomplishment
                  </label>
                  <select
                    id="formatter-milestone"
                    value={milestone}
                    onChange={(e) => setMilestone(e.target.value)}
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-slate-900/15 bg-[#FAF8F4] px-3 py-2 text-sm text-slate-900 focus:border-[#D4AF37] focus:outline-none dark:border-[#D4AF37]/20 dark:bg-[#12141C] dark:text-stone-100"
                  >
                    <option value="fluency">Completed weekly Fluency Debate Session</option>
                    <option value="streak">Unlocked verified Streak Rewards Certificate</option>
                    <option value="casing">Solved a corporate case study casing challenge</option>
                    <option value="wellness">Shared a wellness milestone in Connect Circle</option>
                    <option value="startup">Pitched a co-created startup idea at Hub</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="formatter-win-input"
                    className="block text-xs font-semibold text-slate-700 dark:text-stone-300"
                  >
                    Describe Your Win in 1 Sentence
                  </label>
                  <input
                    id="formatter-win-input"
                    type="text"
                    value={winInput}
                    onChange={(e) => setWinInput(e.target.value)}
                    placeholder="e.g. I finally conquered my stage fear and spoke for 2 minutes straight without hesitating!"
                    className="mt-1.5 w-full min-h-[44px] rounded-xl border border-slate-900/15 bg-[#FAF8F4] px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#D4AF37] focus:outline-none dark:border-[#D4AF37]/20 dark:bg-[#12141C] dark:text-stone-100"
                  />
                </div>

                <button
                  type="button"
                  onClick={handleGeneratePost}
                  className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl px-4 py-2.5 text-sm font-bold text-[#050507] accent-gradient-bg"
                >
                  Generate Copywriter Post
                </button>

                <div className="rounded-2xl border border-slate-900/10 bg-slate-50 p-4 dark:border-[#D4AF37]/15 dark:bg-[#050507]">
                  <div className="flex items-center justify-between border-b border-slate-900/10 pb-2.5 text-xs dark:border-[#D4AF37]/15">
                    <div>
                      <strong className="text-slate-900 dark:text-white">InteractUp Student Builder</strong>
                      <div className="text-[11px] text-slate-500 dark:text-stone-400">
                        Upskilling in Soft Skills &amp; Impromptu Debating
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyPost}
                      disabled={!generatedPost}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-slate-900/15 px-3 py-1.5 text-xs font-semibold text-slate-700 disabled:opacity-40 dark:border-[#D4AF37]/25 dark:text-stone-200"
                    >
                      {copied ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                      <span>{copied ? 'Copied!' : 'Copy Post Content'}</span>
                    </button>
                  </div>
                  <pre className="mt-3 max-h-48 overflow-y-auto whitespace-pre-wrap font-sans text-xs leading-relaxed text-slate-700 dark:text-stone-200">
                    {generatedPost || 'Click "Generate" to format your custom personal branding post...'}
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
