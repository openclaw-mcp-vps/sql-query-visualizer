export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Developer Tool
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
          Turn SQL queries into{" "}
          <span className="text-[#58a6ff]">visual flowcharts</span>
        </h1>
        <p className="text-lg md:text-xl text-[#8b949e] max-w-2xl mx-auto mb-10">
          Paste any SQL query and instantly see an interactive diagram of your joins, filters, subqueries, and data flow. Built for backend developers and data analysts.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            Start Visualizing — $12/mo
          </a>
          <a
            href="#how-it-works"
            className="inline-block border border-[#30363d] hover:border-[#58a6ff] text-[#c9d1d9] font-semibold px-8 py-4 rounded-lg text-lg transition-colors"
          >
            See How It Works
          </a>
        </div>
        <div className="mt-16 bg-[#161b22] border border-[#30363d] rounded-xl p-6 text-left font-mono text-sm overflow-x-auto">
          <div className="text-[#8b949e] mb-3 text-xs uppercase tracking-widest">Example Query</div>
          <pre className="text-[#79c0ff] whitespace-pre-wrap">{`SELECT u.name, o.total, p.title
FROM users u
INNER JOIN orders o ON u.id = o.user_id
LEFT JOIN products p ON o.product_id = p.id
WHERE u.active = true
  AND o.created_at > '2024-01-01'
ORDER BY o.total DESC
LIMIT 50`}</pre>
          <div className="mt-4 flex items-center gap-2 text-[#3fb950] text-xs">
            <span className="w-2 h-2 rounded-full bg-[#3fb950] inline-block"></span>
            Parsed → 3 tables · 2 joins · 2 filters · 1 sort
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">How It Works</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: "01", title: "Paste Your SQL", desc: "Drop in any SELECT, JOIN, subquery, or CTE — the parser handles complex queries automatically." },
            { step: "02", title: "Parse & Analyze", desc: "The SQL AST is extracted and converted into a graph structure mapping every table, join, and filter." },
            { step: "03", title: "Explore the Diagram", desc: "An interactive flowchart renders instantly. Pan, zoom, and click nodes to inspect query details." }
          ].map(({ step, title, desc }) => (
            <div key={step} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <div className="text-[#58a6ff] font-bold text-2xl mb-3">{step}</div>
              <h3 className="text-white font-semibold text-lg mb-2">{title}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="max-w-4xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-4">Simple Pricing</h2>
        <p className="text-[#8b949e] text-center mb-12">One plan. Everything included.</p>
        <div className="max-w-sm mx-auto bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Pro</div>
          <div className="text-5xl font-bold text-white mb-1">$12</div>
          <div className="text-[#8b949e] text-sm mb-8">per month</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited SQL queries",
              "Interactive flowchart diagrams",
              "Export diagrams as PNG/SVG",
              "Query history & saved diagrams",
              "Support for CTEs & subqueries",
              "Priority email support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-3 text-sm text-[#c9d1d9]">
                <span className="text-[#3fb950] font-bold">✓</span>
                {feature}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-center"
          >
            Get Started
          </a>
          <p className="text-[#8b949e] text-xs mt-4">Cancel anytime. No contracts.</p>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">FAQ</h2>
        <div className="space-y-6">
          {[
            {
              q: "Which SQL dialects are supported?",
              a: "SQL Query Visualizer supports standard SQL as well as popular dialects including PostgreSQL, MySQL, SQLite, and SQL Server syntax."
            },
            {
              q: "Can I visualize complex queries with CTEs and subqueries?",
              a: "Yes. The parser handles CTEs (WITH clauses), nested subqueries, multiple JOINs, GROUP BY, HAVING, and window functions — all rendered as clear, navigable diagrams."
            },
            {
              q: "Is my SQL data stored or shared?",
              a: "Your queries are stored securely in your private account and are never shared or used for training. You can delete your history at any time."
            }
          ].map(({ q, a }) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
              <h3 className="text-white font-semibold mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#30363d] mt-8 py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} SQL Query Visualizer. Built for developers who love clarity.</p>
      </footer>
    </main>
  )
}
