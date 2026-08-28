"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";
import { doctors } from "@/lib/mock-data/doctors";

const dates = [
  {
    day: "Fri",
    date: "28",
    label: "Today",
  },
  {
    day: "Sat",
    date: "29",
    label: "",
  },
  {
    day: "Sun",
    date: "30",
    label: "",
  },
  {
    day: "Mon",
    date: "31",
    label: "",
  },
  {
    day: "Tue",
    date: "1",
    label: "",
  },
];

const timeSlots = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
];

export default function DoctorProfilePage() {
  const params = useParams();

  const doctorId = params.doctorId as string;

  const doctor = doctors.find(
    (item) => item.id === doctorId
  );

  const [selectedDate, setSelectedDate] = useState("28");
  const [selectedTime, setSelectedTime] = useState("");

  if (!doctor) {
    return (
      <main className="min-h-screen bg-[var(--canvas)] px-4 py-8">
        <div className="mx-auto max-w-5xl">

          <Link
            href="/patient/doctors"
            className="text-sm font-medium text-[var(--brand)]"
          >
            ← Back to doctors
          </Link>

          <div className="mt-8 rounded-xl border border-[var(--line)] bg-white p-10 text-center">

            <h1 className="text-xl font-semibold">
              Doctor not found
            </h1>

            <p className="mt-2 text-sm text-[var(--muted)]">
              The doctor you are looking for does not exist.
            </p>

            <Link
              href="/patient/doctors"
              className="mt-5 inline-block text-sm font-semibold text-[var(--brand)]"
            >
              Find another doctor
            </Link>

          </div>
        </div>
      </main>
    );
  }

  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((part) => part[0])
    .join("");

  const bookingUrl = selectedTime
    ? `/patient/booking?doctorId=${doctor.id}&date=${encodeURIComponent(
        selectedDate
      )}&time=${encodeURIComponent(selectedTime)}`
    : "#";

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">
      <div className="mx-auto max-w-5xl">

        {/* Header */}
        <header className="flex flex-col gap-4 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-center sm:justify-between">

          <Link
            href="/patient"
            className="flex items-center gap-3"
          >
            <div className="grid size-10 place-items-center rounded-xl bg-[var(--brand)] font-serif text-xl text-white">
              S
            </div>

            <div>
              <p className="text-lg font-semibold tracking-tight">
                Schedula
              </p>

              <p className="text-sm text-[var(--muted)]">
                Patient portal
              </p>
            </div>
          </Link>

          <div className="flex items-center gap-3">

            <div className="grid size-9 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
              MP
            </div>

            <div>
              <p className="text-sm font-semibold">
                Maya Patel
              </p>

              <p className="text-xs text-[var(--muted)]">
                Patient
              </p>
            </div>

          </div>

        </header>

        {/* Back */}
        <div className="pt-7">
          <Link
            href="/patient/doctors"
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--brand)]"
          >
            ← Back to doctors
          </Link>
        </div>

        {/* Doctor profile */}
        <section className="mt-6 rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            {/* Doctor */}
            <div className="flex items-start gap-4">

              <div className="grid size-16 shrink-0 place-items-center rounded-full bg-emerald-100 text-lg font-semibold text-[var(--brand-deep)]">
                {initials}
              </div>

              <div>

                <div className="flex flex-wrap items-center gap-2">

                  <h1 className="text-2xl font-semibold tracking-tight">
                    {doctor.name}
                  </h1>

                  <span
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                      doctor.available
                        ? "bg-emerald-50 text-emerald-800 ring-emerald-200"
                        : "bg-stone-100 text-stone-600 ring-stone-200"
                    }`}
                  >
                    {doctor.available
                      ? "Available"
                      : "Unavailable"}
                  </span>

                </div>

                <p className="mt-1 text-[var(--muted)]">
                  {doctor.specialty}
                </p>

                <div className="mt-3 flex flex-wrap gap-5 text-sm">

                  <span>
                    ⭐ {doctor.rating}
                  </span>

                  <span className="text-[var(--muted)]">
                    {doctor.experience} years experience
                  </span>

                </div>

              </div>

            </div>

            {/* Fee */}
            <div className="rounded-lg bg-stone-50 px-5 py-4 sm:min-w-44">

              <p className="text-xs text-[var(--muted)]">
                Consultation fee
              </p>

              <p className="mt-1 text-2xl font-semibold">
                ₹{doctor.fee}
              </p>

              <p className="mt-0.5 text-xs text-[var(--muted)]">
                per visit
              </p>

            </div>

          </div>

          <div className="my-8 border-t border-[var(--line)]" />

          {/* About */}
          <section>
            <h2 className="font-semibold">
              About {doctor.name}
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--muted)]">
              {doctor.about}
            </p>
          </section>

          {/* Doctor details */}
          <div className="mt-8 grid gap-6 sm:grid-cols-3">

            <div>
              <p className="text-xs text-[var(--muted)]">
                Experience
              </p>

              <p className="mt-1 font-medium">
                {doctor.experience} years
              </p>
            </div>

            <div>
              <p className="text-xs text-[var(--muted)]">
                Languages
              </p>

              <p className="mt-1 font-medium">
                {doctor.languages.join(", ")}
              </p>
            </div>

            <div>
              <p className="text-xs text-[var(--muted)]">
                Consultation
              </p>

              <p className="mt-1 font-medium">
                {doctor.consultationType}
              </p>
            </div>

          </div>

        </section>

        {/* Availability */}
        <section className="mt-6 rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">

          <h2 className="font-semibold">
            Availability
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Select a date and available time for your appointment.
          </p>

          {/* Dates */}
          <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-5">

            {dates.map((item) => (
              <button
                key={`${item.day}-${item.date}`}
                type="button"
                onClick={() => setSelectedDate(item.date)}
                className={`rounded-lg border px-3 py-3 text-center ${
                  selectedDate === item.date
                    ? "border-[var(--brand)] bg-emerald-50"
                    : "border-[var(--line)] hover:border-[var(--brand)]"
                }`}
              >

                <span className="block text-xs text-[var(--muted)]">
                  {item.day}
                </span>

                <span className="mt-1 block font-semibold">
                  {item.date}
                </span>

                {item.label && (
                  <span className="mt-1 block text-xs text-[var(--brand)]">
                    {item.label}
                  </span>
                )}

              </button>
            ))}

          </div>

          {/* Time */}
          <div className="mt-7">

            <p className="text-sm font-medium">
              Friday, 28 August
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">

              {timeSlots.map((time) => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setSelectedTime(time)}
                  className={`rounded-lg border px-4 py-3 text-sm ${
                    selectedTime === time
                      ? "border-[var(--brand)] bg-emerald-50 font-semibold text-[var(--brand-deep)]"
                      : "border-[var(--line)] hover:border-[var(--brand)] hover:text-[var(--brand)]"
                  }`}
                >
                  {time}
                </button>
              ))}

            </div>

          </div>

          {/* Continue */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">

            <div>
              <p className="text-sm text-[var(--muted)]">
                Consultation fee
              </p>

              <p className="mt-1 font-medium">
                ₹{doctor.fee}
              </p>

              {selectedTime && (
                <p className="mt-1 text-xs text-[var(--brand)]">
                  Selected: {selectedTime}
                </p>
              )}
            </div>

            {selectedTime ? (
              <Link
                href={bookingUrl}
                className="rounded-lg bg-[var(--brand)] px-6 py-3 text-center text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
              >
                Continue to booking
              </Link>
            ) : (
              <button
                type="button"
                disabled
                className="cursor-not-allowed rounded-lg bg-stone-200 px-6 py-3 text-sm font-semibold text-stone-500"
              >
                Select a time
              </button>
            )}

          </div>

        </section>

      </div>
    </main>
  );
}