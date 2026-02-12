import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center gap-8">
      <div className="space-y-4">
        <div className="text-6xl mb-2">✦</div>
        <h1 className="text-5xl font-bold bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 bg-clip-text text-transparent">
          LearnIQ
        </h1>
        <p className="text-xl max-w-lg text-slate-600 dark:text-slate-300">
          AI-powered learning paths from Microsoft Learn. Define your role,
          track your skills, and get personalized recommendations — always up to
          date.
        </p>
      </div>
      <div className="flex gap-4">
        <Link
          href="/profile"
          className="px-6 py-3 bg-gradient-to-r from-violet-600 to-fuchsia-500 text-white rounded-xl font-medium transition-all shadow-lg shadow-violet-500/25 hover:shadow-xl hover:shadow-violet-500/40 hover:scale-105"
        >
          Get Started →
        </Link>
        <Link
          href="/trending"
          className="px-6 py-3 bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300 rounded-xl font-medium transition-all hover:scale-105"
        >
          🔥 See What&apos;s Trending
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8 w-full max-w-3xl">
        <FeatureCard
          icon="🎯"
          title="Skills Matrix"
          description="Track your skills and proficiency levels across categories."
          href="/skills"
          color="from-emerald-500 to-teal-500"
        />
        <FeatureCard
          icon="📚"
          title="Learning Paths"
          description="Get personalized module recommendations from Microsoft Learn."
          href="/learn"
          color="from-blue-500 to-cyan-500"
        />
        <FeatureCard
          icon="🤝"
          title="Networking"
          description="Toggle mentor availability and connect with peers."
          href="/network"
          color="from-orange-500 to-amber-500"
        />
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
  href,
  color,
}: {
  icon: string;
  title: string;
  description: string;
  href: string;
  color: string;
}) {
  return (
    <Link
      href={href}
      className="p-6 rounded-xl bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700/50 transition-all hover:scale-105 hover:shadow-lg text-left group"
    >
      <div className={`text-2xl mb-3 w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center shadow-md`}>
        {icon}
      </div>
      <h3 className="font-semibold text-lg mb-1">{title}</h3>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        {description}
      </p>
    </Link>
  );
}
