import Link from "next/link";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[var(--canvas)] text-[var(--ink)]">

      {/* ================= HEADER ================= */}
      <header className="border-b border-[var(--line)] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-8">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="grid size-11 shrink-0 place-items-center rounded-xl bg-[var(--brand)] text-white shadow-sm">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                {/* Left wing */}
                <path
                  d="M11.2 6.5C8.8 4.2 5.1 4.4 3.8 6.8C2.7 8.9 4.1 11.2 7.1 12.1C8.8 12.6 10.1 12.2 11.2 11.2"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Right wing */}
                <path
                  d="M12.8 6.5C15.2 4.2 18.9 4.4 20.2 6.8C21.3 8.9 19.9 11.2 16.9 12.1C15.2 12.6 13.9 12.2 12.8 11.2"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Medical cross */}
                <path
                  d="M12 8.5V16"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />

                <path
                  d="M8.25 12.25H15.75"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />

                {/* Bottom */}
                <path
                  d="M12 16L9.5 18.5"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />

                <path
                  d="M12 16L14.5 18.5"
                  stroke="white"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <div>
              <p className="text-lg font-semibold tracking-tight">
                Schedula
              </p>

              <p className="text-xs text-[var(--muted)]">
                Your Healthcare Companion
              </p>
            </div>
          </Link>

          {/* Navigation */}
          <nav className="hidden items-center gap-7 md:flex">
            <a
              href="#how-it-works"
              className="text-sm text-[var(--muted)] hover:text-[var(--brand)]"
            >
              How it works
            </a>

            <a
              href="#services"
              className="text-sm text-[var(--muted)] hover:text-[var(--brand)]"
            >
              Services
            </a>

            <a
              href="#about"
              className="text-sm text-[var(--muted)] hover:text-[var(--brand)]"
            >
              About
            </a>
          </nav>

          {/* Auth buttons */}
          <div className="flex items-center gap-2">
            <Link
              href="/login"
              className="rounded-lg px-4 py-2.5 text-sm font-semibold text-[var(--muted)] hover:bg-stone-50 hover:text-[var(--brand)]"
            >
              Login
            </Link>

            <Link
              href="/login"
              className="rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
            >
              Get Started
            </Link>
          </div>

        </div>
      </header>

      {/* ================= HERO ================= */}
      <section className="px-4 py-16 sm:px-8 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2">

          {/* Hero text */}
          <div>

            <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800">
              <span className="size-2 rounded-full bg-emerald-500" />
              Healthcare made simpler
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your healthcare,
              <span className="block text-[var(--brand)]">
                appointments made simple.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              Find the right doctor, choose a convenient appointment time,
              and manage your healthcare visits—all in one place.
            </p>

            {/* CTA */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">

              <Link
                href="/login"
                className="rounded-lg bg-[var(--brand)] px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-[var(--brand-deep)]"
              >
                Find a Doctor
              </Link>

              <a
                href="#how-it-works"
                className="rounded-lg border border-[var(--line)] bg-white px-6 py-3.5 text-center text-sm font-semibold hover:border-[var(--brand)] hover:text-[var(--brand)]"
              >
                How it works
              </a>

            </div>

            {/* Trust */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-[var(--muted)]">
              <span>✓ Easy booking</span>
              <span>✓ Trusted doctors</span>
              <span>✓ Secure payments</span>
            </div>

          </div>

          {/* Hero visual */}
          <div className="relative">

            <div className="rounded-3xl border border-[var(--line)] bg-white p-5 shadow-sm sm:p-7">

              {/* Top */}
              <div className="flex items-center justify-between border-b border-[var(--line)] pb-5">

                <div>
                  <p className="text-xs text-[var(--muted)]">
                    Find your doctor
                  </p>

                  <p className="mt-1 font-semibold">
                    Available specialists
                  </p>
                </div>

                <div className="grid size-10 place-items-center rounded-full bg-emerald-50">
                  🩺
                </div>

              </div>

              {/* Doctor preview */}
              <div className="mt-5 rounded-xl border border-[var(--line)] p-4">

                <div className="flex items-center gap-4">

                  <div className="grid size-12 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
                    AR
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold">
                      Dr. Anika Rao
                    </p>

                    <p className="mt-1 text-sm text-[var(--muted)]">
                      Gynecology
                    </p>

                    <p className="mt-2 text-xs">
                      ⭐ 4.9 · 8 years experience
                    </p>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-800">
                    Available
                  </span>

                </div>

                <div className="mt-5 flex items-end justify-between border-t border-[var(--line)] pt-4">

                  <div>
                    <p className="text-xs text-[var(--muted)]">
                      Consultation fee
                    </p>

                    <p className="mt-1 font-semibold">
                      ₹500
                    </p>
                  </div>

                  <span className="rounded-lg bg-[var(--brand)] px-4 py-2 text-xs font-semibold text-white">
                    View profile
                  </span>

                </div>

              </div>

              {/* Appointment preview */}
              <div className="mt-4 rounded-xl bg-emerald-50 p-4">

                <div className="flex items-center justify-between">

                  <div>
                    <p className="text-xs text-[var(--muted)]">
                      Next appointment
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      Friday, 28 August
                    </p>
                  </div>

                  <div className="rounded-lg bg-white px-3 py-2 text-center shadow-sm">
                    <p className="text-xs text-[var(--muted)]">
                      Time
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      10:00 AM
                    </p>
                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      {/* ================= FEATURES ================= */}
      <section
        id="services"
        className="border-y border-[var(--line)] bg-white px-4 py-14 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">

          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[var(--brand)]">
              Everything in one place
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Healthcare that works around you.
            </h2>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-3">

            {/* Feature 1 */}
            <div className="rounded-xl border border-[var(--line)] p-6">
              <div className="grid size-11 place-items-center rounded-lg bg-emerald-50">
                👨‍⚕️
              </div>

              <h3 className="mt-5 font-semibold">
                Find the right doctor
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Search doctors by name or specialty and compare their
                experience, ratings, fees, and availability.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="rounded-xl border border-[var(--line)] p-6">
              <div className="grid size-11 place-items-center rounded-lg bg-emerald-50">
                📅
              </div>

              <h3 className="mt-5 font-semibold">
                Book with ease
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Select an available date and time that fits your schedule
                and confirm your appointment in a few simple steps.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="rounded-xl border border-[var(--line)] p-6">
              <div className="grid size-11 place-items-center rounded-lg bg-emerald-50">
                💳
              </div>

              <h3 className="mt-5 font-semibold">
                Simple appointment management
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Review your appointment details, complete payment, and
                manage your upcoming appointments from one place.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* ================= HOW IT WORKS ================= */}
      <section
        id="how-it-works"
        className="px-4 py-16 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">

          <div className="text-center">
            <p className="text-sm font-semibold text-[var(--brand)]">
              Simple process
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Book your appointment in 3 steps
            </h2>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-3">

            <div className="text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--brand)] text-lg font-semibold text-white">
                1
              </div>

              <h3 className="mt-4 font-semibold">
                Find a doctor
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Search by doctor name or choose a medical specialty.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--brand)] text-lg font-semibold text-white">
                2
              </div>

              <h3 className="mt-4 font-semibold">
                Choose a time
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                View the doctor's availability and select a convenient slot.
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto grid size-12 place-items-center rounded-full bg-[var(--brand)] text-lg font-semibold text-white">
                3
              </div>

              <h3 className="mt-4 font-semibold">
                Confirm your visit
              </h3>

              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                Enter your details, review the appointment, and complete
                payment.
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* ================= CTA ================= */}
      <section
        id="about"
        className="px-4 pb-16 sm:px-8"
      >
        <div className="mx-auto max-w-6xl">

          <div className="rounded-2xl bg-[var(--brand)] px-6 py-10 text-white sm:px-10">

            <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <h2 className="text-2xl font-semibold">
                  Ready to book your appointment?
                </h2>

                <p className="mt-2 max-w-xl text-sm text-emerald-50">
                  Find a doctor and take the next step toward better
                  healthcare.
                </p>
              </div>

              <Link
                href="/login"
                className="shrink-0 rounded-lg bg-white px-6 py-3 text-center text-sm font-semibold text-[var(--brand-deep)] hover:bg-emerald-50"
              >
                Get Started
              </Link>

            </div>

          </div>

        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="border-t border-[var(--line)] bg-white px-4 py-6 sm:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-[var(--muted)] sm:flex-row sm:items-center sm:justify-between">

          <p>
            © 2026 Carevia. Healthcare made simpler.
          </p>

          <p>
            Patient appointment platform
          </p>

        </div>
      </footer>

    </main>
  );
}