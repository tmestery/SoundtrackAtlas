const faqItems = [
  {
    question: 'What is The Soundtrack Atlas?',
    answer:
      'The Soundtrack Atlas is a full-stack music exploration platform for browsing artists, genres, and eras while saving personalized favorites.',
  },
  {
    question: 'Which technologies power this app?',
    answer:
      'Frontend uses React + Vite, backend uses Node + Express, and data persistence is handled by MongoDB with Mongoose.',
  },
  {
    question: 'Who can modify catalog data?',
    answer:
      'Catalog management actions are reserved for Admin users. Standard users can explore content and manage their own favorites.',
  },
]

const teamMembers = [
  {
    name: 'Tyler Mestery',
    role: 'Frontend + Favorites/Profile Features',
    bio: 'Focuses on user-facing flows, favorites/profile data management, and UX polish.',
  },
  {
    name: 'Nick Gates',
    role: 'Catalog + Search + Admin Features',
    bio: 'Focuses on artist/genre data APIs, search/filter functionality, and administrative workflows.',
  },
]

export default function FAQPage() {
  return (
    <section className="mx-auto flex max-w-5xl flex-col gap-12">
      <header className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-gradient-to-br from-black/65 via-black/35 to-transparent p-10 shadow-[0_35px_100px_-50px_rgb(134_239_172_/_45%)]">
        <span className="badge border-black/65 bg-black/70 text-emerald-100">Guided trail</span>
        <div className="relative z-[1] mt-4 space-y-3">
          <h1 className="text-4xl font-bold">FAQ & grove guides</h1>
          <p className="text-emerald-100/80">
            Scroll the moss-lit answers, then peek at the gardeners behind the grove.
          </p>
        </div>
      </header>

      <div className="space-y-4">
        {faqItems.map((item) => (
          <details key={item.question} className="group/card card border-white/15">
            <summary className="cursor-pointer font-semibold text-[var(--color-brand-glow)] transition open:text-white">
              {item.question}
            </summary>
            <p className="mt-3 text-sm text-emerald-50/80">{item.answer}</p>
          </details>
        ))}
      </div>

      <div>
        <h2 className="text-2xl font-semibold text-[var(--color-brand-glow)]">Team canopy</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {teamMembers.map((member) => (
            <article key={member.name} className="card border-emerald-200/35 shadow-[inset_0_0_30px_rgb(167_243_208_/_20%)]">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-xl font-semibold text-[var(--color-brand-glow)]">{member.name}</h3>
                  <p className="mt-2 text-xs uppercase tracking-[0.35em] text-emerald-200/70">{member.role}</p>
                </div>
                <span className="rounded-full bg-gradient-to-br from-[var(--color-brand-deep)] via-[var(--color-brand-leaf)] to-transparent px-3 py-2 text-[0.65rem] uppercase tracking-[0.4em] text-emerald-100">
                  core
                </span>
              </div>
              <p className="mt-5 text-emerald-100/85">{member.bio}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
