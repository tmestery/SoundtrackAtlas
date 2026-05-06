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
    <section className="mx-auto max-w-5xl p-6">
      <h1 className="mb-6 text-3xl font-bold">FAQ & Team Members</h1>

      <div className="mb-8 space-y-3">
        {faqItems.map((item) => (
          <details key={item.question} className="rounded border p-4">
            <summary className="cursor-pointer font-semibold">{item.question}</summary>
            <p className="mt-2 text-slate-700">{item.answer}</p>
          </details>
        ))}
      </div>

      <h2 className="mb-4 text-2xl font-semibold">Team</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {teamMembers.map((member) => (
          <article key={member.name} className="rounded border p-4">
            <h3 className="text-lg font-semibold">{member.name}</h3>
            <p className="mb-2 text-sm text-slate-500">{member.role}</p>
            <p>{member.bio}</p>
          </article>
        ))}
      </div>
    </section>
  )
}
