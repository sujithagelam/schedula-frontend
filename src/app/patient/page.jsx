"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { doctors } from "@/lib/mock-data/doctors";

export default function PatientPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");

  const filteredDoctors = useMemo(() => {
    const value = search.toLowerCase().trim();

    if (!value) {
      return doctors;
    }

    return doctors.filter(
      (doctor) =>
        doctor.name.toLowerCase().includes(value) ||
        doctor.specialty.toLowerCase().includes(value)
    );
  }, [search]);

  const handleLogout = () => {
    // Replace this later with your actual authentication logout logic.
    router.push("/login");
  };

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-6xl">

        {/* ================= HEADER ================= */}
        <header className="flex flex-col gap-5 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-center sm:justify-between">

          {/* LOGO + BRAND */}
          <Link
            href="/patient"
            className="flex items-center gap-3"
          >
            {/* Healthcare Logo */}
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
                Carevia
              </p>

              <p className="text-sm text-[var(--muted)]">
                Your healthcare companion
              </p>
            </div>
          </Link>

          {/* ================= HEADER RIGHT ================= */}
          <div className="flex items-center gap-3">

            {/* PATIENT PROFILE */}
            <div className="flex items-center gap-2">

              <div className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
                MP
              </div>

              <div className="hidden sm:block">
                <p className="text-sm font-semibold">
                  Maya Patel
                </p>

                <p className="text-xs text-[var(--muted)]">
                  Patient
                </p>
              </div>

            </div>

            {/* LOGOUT */}
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--muted)] hover:bg-stone-100 hover:text-[var(--ink)]"
            >
              Logout
            </button>

          </div>
        </header>

        {/* ================= WELCOME ================= */}
        <section className="py-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

            {/* Greeting */}
            <div>

              <p className="text-sm font-medium text-[var(--brand)]">
                Friday, 28 August
              </p>

              <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
                Good morning, Maya
              </h1>

              <p className="mt-2 max-w-xl text-[var(--muted)]">
                Find the right doctor and book your next appointment with ease.
              </p>

            </div>

            {/* MY APPOINTMENTS */}
            <Link
              href="/patient/appointments"
              className="inline-flex w-fit items-center gap-2 rounded-lg bg-[var(--brand)] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[var(--brand-deep)]"
            >
              <span>📅</span>
              My Appointments
            </Link>

          </div>

        </section>

        {/* ================= SEARCH ================= */}
        <section className="rounded-xl border border-[var(--line)] bg-white p-5 sm:p-6">

          <h2 className="text-lg font-semibold">
            Find a doctor
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Search by doctor name or medical specialty.
          </p>

          <div className="relative mt-5">

            <span
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            >
              🔍
            </span>

            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search doctor or specialty"
              className="w-full rounded-xl border border-[var(--line)] bg-white py-3.5 pl-11 pr-4 text-sm outline-none placeholder:text-[var(--muted)] focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
            />

          </div>

        </section>

        {/* ================= DOCTORS ================= */}
        <section className="mt-8">

          <div className="flex items-center justify-between">

            <div>
              <h2 className="text-lg font-semibold">
                {search ? "Search results" : "Recommended doctors"}
              </h2>

              <p className="mt-1 text-sm text-[var(--muted)]">
                Choose a doctor to view their profile and availability.
              </p>
            </div>

            <Link
              href="/patient/doctors"
              className="text-sm font-semibold text-[var(--brand)] hover:text-[var(--brand-deep)]"
            >
              View all
            </Link>

          </div>

          {/* DOCTOR CARDS */}
          <div className="mt-4 grid gap-4 md:grid-cols-2">

            {filteredDoctors.length === 0 ? (

              <div className="rounded-xl border border-[var(--line)] bg-white p-8 text-center md:col-span-2">

                <p className="font-medium">
                  No doctors found
                </p>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  Try searching for another doctor or specialty.
                </p>

                <button
                  type="button"
                  onClick={() => setSearch("")}
                  className="mt-4 text-sm font-semibold text-[var(--brand)]"
                >
                  Clear search
                </button>

              </div>

            ) : (

              filteredDoctors.map((doctor) => {

                const initials = doctor.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .map((part) => part[0])
                  .join("");

                return (
                  <article
                    key={doctor.id}
                    className="rounded-xl border border-[var(--line)] bg-white p-5 transition hover:border-emerald-200"
                  >

                    <div className="flex items-start gap-4">

                      {/* DOCTOR AVATAR */}
                      <div className="grid size-14 shrink-0 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
                        {initials}
                      </div>

                      {/* DOCTOR INFORMATION */}
                      <div className="min-w-0 flex-1">

                        <div className="flex flex-wrap items-center gap-2">

                          <h3 className="font-semibold">
                            {doctor.name}
                          </h3>

                          <span
                            className={`rounded-full px-2 py-1 text-xs font-medium ${
                              doctor.available
                                ? "bg-emerald-50 text-emerald-800"
                                : "bg-stone-100 text-stone-600"
                            }`}
                          >
                            {doctor.available
                              ? "Available"
                              : "Unavailable"}
                          </span>

                        </div>

                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {doctor.specialty}
                        </p>

                        <div className="mt-3 flex flex-wrap gap-4 text-sm">

                          <span>
                            ⭐ {doctor.rating}
                          </span>

                          <span className="text-[var(--muted)]">
                            {doctor.experience} years experience
                          </span>

                        </div>

                      </div>

                    </div>

                    {/* BOTTOM */}
                    <div className="mt-5 flex items-end justify-between border-t border-[var(--line)] pt-4">

                      <div>

                        <p className="text-xs text-[var(--muted)]">
                          Consultation fee
                        </p>

                        <p className="mt-1 text-lg font-semibold">
                          ₹{doctor.fee}
                        </p>

                        <p className="text-xs text-[var(--muted)]">
                          per visit
                        </p>

                      </div>

                      <Link
                        href={`/patient/doctors/${doctor.id}`}
                        className="rounded-lg bg-[var(--brand)] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
                      >
                        View profile
                      </Link>

                    </div>

                  </article>
                );
              })
            )}

          </div>

        </section>

        {/* ================= UPCOMING APPOINTMENT ================= */}
        <section className="mt-8">

          <h2 className="font-semibold">
            Upcoming appointment
          </h2>

          <div className="mt-4 rounded-xl border border-[var(--line)] bg-white p-8 text-center">

            <div className="mx-auto grid size-12 place-items-center rounded-full bg-emerald-50">
              📅
            </div>

            <h3 className="mt-4 font-semibold">
              No upcoming appointments
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm text-[var(--muted)]">
              Once you book an appointment, your upcoming visit will appear
              here.
            </p>

            <Link
              href="/patient/doctors"
              className="mt-5 inline-block rounded-lg border border-[var(--line)] px-5 py-2.5 text-sm font-semibold hover:border-[var(--brand)] hover:text-[var(--brand)]"
            >
              Find a doctor
            </Link>

          </div>

        </section>

        <div className="h-8" />

      </div>
    </main>
  );
}