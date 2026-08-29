"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { doctors } from "@/lib/mock-data/doctors";

export default function PatientPage() {
  const router = useRouter();

  const [search, setSearch] = useState("");
  const [selectedSpecialty, setSelectedSpecialty] = useState("All");

  // ================= FILTER DOCTORS =================
  const filteredDoctors = useMemo(() => {
    const searchValue = search.toLowerCase().trim();
    const specialtyValue = selectedSpecialty.toLowerCase().trim();

    return doctors.filter((doctor) => {
      const doctorName = doctor.name?.toLowerCase() || "";
      const doctorSpecialty = doctor.specialty?.toLowerCase() || "";

      // Search filter
      const matchesSearch =
        searchValue === "" ||
        doctorName.includes(searchValue) ||
        doctorSpecialty.includes(searchValue);

      // Specialty filter
      const matchesSpecialty =
        selectedSpecialty === "All" ||
        doctorSpecialty === specialtyValue;

      return matchesSearch && matchesSpecialty;
    });
  }, [search, selectedSpecialty]);

  const handleLogout = () => {
    router.push("/login");
  };

  const clearFilters = () => {
    setSearch("");
    setSelectedSpecialty("All");
  };

  return (
    <main className="min-h-screen bg-[#fbfdfd] text-[#17202a]">

      {/* ================= SIDEBAR ================= */}
      <aside className="fixed left-0 top-0 hidden h-screen w-[188px] border-r border-slate-200 bg-white lg:flex lg:flex-col">

        {/* Logo */}
        <div className="px-5 py-7">
          <Link href="/patient" className="flex items-center gap-2">

            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b8f7b] text-white">

              <svg
                width="23"
                height="23"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <path
                  d="M12 20.5C12 20.5 4 15.9 4 9.6C4 6.6 6.1 4.5 8.8 4.5C10.3 4.5 11.6 5.2 12 6.3C12.4 5.2 13.7 4.5 15.2 4.5C17.9 4.5 20 6.6 20 9.6C20 15.9 12 20.5 12 20.5Z"
                  fill="white"
                />

                <path
                  d="M12 7.2V13.8"
                  stroke="#0b8f7b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M8.7 10.5H15.3"
                  stroke="#0b8f7b"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>

            </div>

            <span className="text-lg font-bold text-[#078873]">
              Schedula
            </span>

          </Link>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3">

          <Link
            href="/patient"
            className="mb-2 flex items-center gap-3 rounded-xl bg-[#e9f7f5] px-4 py-3 text-sm font-semibold text-[#087f70]"
          >
            <span>⌂</span>
            <span>Home</span>
          </Link>

          <Link
            href="/patient/doctors"
            className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span>♙</span>
            <span>Doctors</span>
          </Link>

          <Link
            href="/patient/appointments"
            className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span>▣</span>
            <span>My Appointments</span>
          </Link>

          <Link
            href="/patient/payments"
            className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span>▤</span>
            <span>Payments</span>
          </Link>

          <Link
            href="/patient/profile"
            className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span>♙</span>
            <span>Profile</span>
          </Link>

          <Link
            href="/patient/notifications"
            className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span>♧</span>
            <span>Notifications</span>
          </Link>

          <Link
            href="/patient/help"
            className="mb-2 flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            <span>?</span>
            <span>Help & Support</span>
          </Link>

        </nav>

        {/* Logout */}
        <div className="border-t border-slate-200 p-4">

          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-red-500 transition hover:bg-red-50"
          >
            <span>↪</span>
            <span>Logout</span>
          </button>

        </div>

      </aside>

      {/* ================= MAIN ================= */}
      <div className="lg:ml-[188px]">

        {/* ================= HEADER ================= */}
        <header className="flex items-center justify-end border-b border-slate-100 bg-white px-5 py-4 sm:px-8 lg:px-10">

          <div className="flex items-center gap-5">

            <Link
              href="/patient/appointments"
              className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold shadow-sm transition hover:border-[#0b8f7b] hover:text-[#0b8f7b] sm:flex"
            >
              <span>▣</span>
              My Appointments
            </Link>

            <Link
              href="/patient/profile"
              className="flex items-center gap-2"
            >

              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0b8f7b] text-sm font-semibold text-white">
                M
              </div>

              <span className="hidden text-sm font-semibold sm:block">
                Maya
              </span>

              <span className="text-xs">
                ⌄
              </span>

            </Link>

          </div>

        </header>

        {/* ================= CONTENT ================= */}
        <div className="mx-auto max-w-[1100px] px-5 py-8 sm:px-8 lg:px-10">

          {/* ================= GREETING ================= */}
          <section>

            <h1 className="text-3xl font-bold tracking-tight sm:text-[32px]">
              Good morning, Maya! 👋
            </h1>

            <p className="mt-2 text-base text-slate-500">
              Find the right doctor for your healthcare needs.
            </p>

          </section>

          {/* ================= SEARCH ================= */}
          <section className="mt-6">

            <div className="flex items-center overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">

              <div className="flex flex-1 items-center gap-3 px-5">

                <span className="text-xl text-slate-400">
                  ⌕
                </span>

                <input
                  type="search"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search doctors, specialties..."
                  className="w-full py-4 text-sm outline-none placeholder:text-slate-400"
                />

              </div>

              <button
                type="button"
                onClick={() => {}}
                className="m-1.5 rounded-lg bg-[#078873] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#067363]"
              >
                Search
              </button>

            </div>

          </section>

          {/* ================= SPECIALTIES ================= */}
          <section className="mt-8">

            <div className="mb-4 flex items-center justify-between">

              <h2 className="text-lg font-bold">
                Browse by specialty
              </h2>

              {(search || selectedSpecialty !== "All") && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="text-sm font-semibold text-[#078873] hover:underline"
                >
                  Clear filters
                </button>
              )}

            </div>

            <div className="flex gap-3 overflow-x-auto pb-2">

              {/* ALL */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("All")}
                className={`shrink-0 rounded-full px-7 py-3 text-sm font-semibold transition ${
                  selectedSpecialty === "All"
                    ? "bg-[#078873] text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                All
              </button>

              {/* GYNECOLOGY */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("Gynecology")}
                className={`shrink-0 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  selectedSpecialty === "Gynecology"
                    ? "border-[#078873] bg-[#e9f7f5] text-[#078873]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                ♧ Gynecology
              </button>

              {/* CARDIOLOGY */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("Cardiology")}
                className={`shrink-0 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  selectedSpecialty === "Cardiology"
                    ? "border-[#078873] bg-[#e9f7f5] text-[#078873]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                ♡ Cardiology
              </button>

              {/* NEUROLOGY */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("Neurology")}
                className={`shrink-0 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  selectedSpecialty === "Neurology"
                    ? "border-[#078873] bg-[#e9f7f5] text-[#078873]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                ◉ Neurology
              </button>

              {/* PEDIATRICS */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("Pediatrics")}
                className={`shrink-0 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  selectedSpecialty === "Pediatrics"
                    ? "border-[#078873] bg-[#e9f7f5] text-[#078873]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                👶 Pediatrics
              </button>

              {/* DERMATOLOGY */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("Dermatology")}
                className={`shrink-0 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  selectedSpecialty === "Dermatology"
                    ? "border-[#078873] bg-[#e9f7f5] text-[#078873]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                ♙ Dermatology
              </button>

              {/* PULMONOLOGY */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("Pulmonology")}
                className={`shrink-0 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  selectedSpecialty === "Pulmonology"
                    ? "border-[#078873] bg-[#e9f7f5] text-[#078873]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                🫁 Pulmonology
              </button>

              {/* ORTHOPEDICS */}
              <button
                type="button"
                onClick={() => setSelectedSpecialty("Orthopedics")}
                className={`shrink-0 rounded-xl border px-5 py-3 text-sm font-medium transition ${
                  selectedSpecialty === "Orthopedics"
                    ? "border-[#078873] bg-[#e9f7f5] text-[#078873]"
                    : "border-slate-200 bg-white text-slate-700 hover:border-[#078873]"
                }`}
              >
                🦴 Orthopedics
              </button>

            </div>

          </section>

          {/* ================= DOCTORS ================= */}
          <section className="mt-8">

            <div className="mb-4 flex items-center justify-between">

              <div>
                <h2 className="text-lg font-bold">
                  Recommended Doctors
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {filteredDoctors.length} doctor
                  {filteredDoctors.length !== 1 ? "s" : ""} found
                </p>
              </div>

              <Link
                href="/patient/doctors"
                className="text-sm font-semibold text-[#078873] hover:underline"
              >
                View all →
              </Link>

            </div>

            {/* ================= 4 PER ROW ================= */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {filteredDoctors.length === 0 ? (

                <div className="rounded-xl border border-slate-200 bg-white p-10 text-center sm:col-span-2 lg:col-span-4">

                  <div className="text-4xl">
                    🔍
                  </div>

                  <p className="mt-3 font-semibold">
                    No doctors found
                  </p>

                  <p className="mt-2 text-sm text-slate-500">
                    Try another doctor name or specialty.
                  </p>

                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-4 rounded-lg bg-[#078873] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#067363]"
                  >
                    Clear filters
                  </button>

                </div>

              ) : (

                filteredDoctors
                  .slice(0, 20)
                  .map((doctor) => (

                    <article
                      key={doctor.id}
                      className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-md"
                    >

                      {/* IMAGE */}
                      <div className="relative flex h-[170px] items-end justify-center overflow-hidden bg-[#eff9f7]">

                        {/* FAVORITE */}
                        <button
                          type="button"
                          aria-label={`Add ${doctor.name} to favorites`}
                          className="absolute left-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-xl text-slate-500 shadow-sm transition hover:text-red-500"
                        >
                          ♡
                        </button>

                        {/* AVAILABILITY */}
                        <span
                          className={`absolute right-2 top-2 z-10 rounded-full px-3 py-1 text-xs font-semibold ${
                            doctor.available
                              ? "bg-[#d9f7ed] text-[#078873]"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {doctor.available
                            ? "Available"
                            : "Unavailable"}
                        </span>

                        {/* DOCTOR IMAGE */}
                        <div className="relative h-[150px] w-[150px] overflow-hidden rounded-full border-4 border-white bg-slate-100 shadow-sm">

                          <Image
                            src={doctor.image}
                            alt={doctor.name}
                            fill
                            sizes="150px"
                            className="object-cover"
                          />

                        </div>

                      </div>

                      {/* CARD CONTENT */}
                      <div className="p-4 text-center">

                        <h3 className="text-base font-bold">
                          {doctor.name}
                        </h3>

                        <p className="mt-1 text-sm font-semibold text-[#078873]">
                          {doctor.specialty}
                        </p>

                        {/* RATING */}
                        <div className="mt-3 flex items-center justify-center gap-1 text-sm">

                          <span className="text-yellow-500">
                            ★
                          </span>

                          <span className="font-semibold">
                            {doctor.rating}
                          </span>

                          <span className="text-slate-500">
                            ({doctor.reviews} reviews)
                          </span>

                        </div>

                        {/* EXPERIENCE */}
                        <p className="mt-2 text-sm text-slate-600">
                          {doctor.experience} years experience
                        </p>

                        {/* FEE */}
                        <p className="mt-3 text-lg font-bold text-[#078873]">
                          ₹{doctor.fee}
                        </p>

                        {/* PROFILE */}
                        <Link
                          href={`/patient/doctors/${doctor.id}`}
                          className="mt-4 block rounded-lg border border-[#078873] py-2.5 text-sm font-semibold text-[#078873] transition hover:bg-[#078873] hover:text-white"
                        >
                          View Profile
                        </Link>

                      </div>

                    </article>

                  ))

              )}

            </div>

          </section>

          {/* ================= UPCOMING APPOINTMENT ================= */}
          <section className="mt-8 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">

            <div className="flex items-center justify-between">

              <h2 className="text-lg font-bold">
                Upcoming Appointment
              </h2>

              <Link
                href="/patient/appointments"
                className="text-sm font-semibold text-[#078873]"
              >
                View all →
              </Link>

            </div>

            <div className="mt-4 rounded-xl bg-[#eff9f7] px-6 py-8">

              <h3 className="text-lg font-bold">
                No upcoming appointment
              </h3>

              <p className="mt-2 text-sm leading-6 text-slate-600">
                You don’t have any upcoming appointments.
                <br />
                Book an appointment with your preferred doctor.
              </p>

              <Link
                href="/patient/doctors"
                className="mt-4 inline-block rounded-lg bg-[#078873] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#067363]"
              >
                Find a Doctor
              </Link>

            </div>

          </section>

        </div>

      </div>

    </main>
  );
}