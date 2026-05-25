export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          API Monitoring for SaaS Developers
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Monitor API Rate Limits<br />
          <span className="text-[#58a6ff]">Before They Throttle You</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Track rate limit usage across all your APIs in real-time. Predict when limits will hit and get proactive alerts before your app gets throttled.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="inline-block px-8 py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Start Monitoring — $14/mo
          </a>
          <a
            href="#faq"
            className="inline-block px-8 py-3 rounded-lg border border-[#30363d] text-[#c9d1d9] font-medium text-base hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors"
          >
            Learn More
          </a>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          {[
            { title: 'Real-Time Tracking', desc: 'Reads rate limit headers from every API response automatically.' },
            { title: 'Predictive Alerts', desc: 'ML-based forecasting warns you before limits are reached.' },
            { title: 'Multi-API Support', desc: 'Works with Stripe, GitHub, Twilio, OpenAI, and any REST API.' },
          ].map((f) => (
            <div key={f.title} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <div className="w-8 h-8 rounded-md bg-[#1f2937] flex items-center justify-center mb-3">
                <span className="text-[#58a6ff] text-lg">&#9679;</span>
              </div>
              <h3 className="font-semibold text-white mb-1">{f.title}</h3>
              <p className="text-sm text-[#8b949e]">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="rounded-2xl bg-[#161b22] border border-[#58a6ff] p-8 text-center shadow-lg">
          <span className="text-sm font-semibold text-[#58a6ff] uppercase tracking-wide">Pro</span>
          <div className="mt-3 mb-1">
            <span className="text-5xl font-bold text-white">$14</span>
            <span className="text-[#8b949e] ml-1">/mo</span>
          </div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay ahead of rate limits</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              'Unlimited API connections',
              'Real-time rate limit dashboard',
              'Predictive throttling alerts',
              'Email & Slack notifications',
              'Usage history & analytics',
              '14-day free trial',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                {item}
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full py-3 rounded-lg bg-[#58a6ff] text-[#0d1117] font-bold text-base hover:bg-[#79b8ff] transition-colors"
          >
            Get Started Free
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            {
              q: 'Which APIs does it support?',
              a: 'Any REST API that returns standard rate limit headers (X-RateLimit-*, Retry-After). Pre-built integrations for Stripe, GitHub, OpenAI, Twilio, and more.',
            },
            {
              q: 'How does predictive alerting work?',
              a: 'We analyze your historical usage patterns and current consumption rate to forecast when you will hit your limit, alerting you with enough lead time to act.',
            },
            {
              q: 'Is my API credentials data secure?',
              a: 'Credentials are encrypted at rest using AES-256 and never logged. We only store the minimum needed to poll your API endpoints.',
            },
          ].map((item) => (
            <div key={item.q} className="p-5 rounded-xl bg-[#161b22] border border-[#30363d]">
              <h3 className="font-semibold text-white mb-2">{item.q}</h3>
              <p className="text-sm text-[#8b949e]">{item.a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] py-6 text-center text-xs text-[#484f58]">
        &copy; {new Date().getFullYear()} API Rate Limit Monitor. All rights reserved.
      </footer>
    </main>
  )
}
