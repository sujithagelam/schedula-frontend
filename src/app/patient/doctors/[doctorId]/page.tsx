"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { doctors } from "@/lib/mock-data/doctors";

const availableDates = [
  {
    day: "Fri",
    date: "28",
    label: "Today",
    fullDate: "Friday, 28 August",
  },
  {
    day: "Sat",
    date: "29",
    label: "",
    fullDate: "Saturday, 29 August",
  },
  {
    day: "Sun",
    date: "30",
    label: "",
    fullDate: "Sunday, 30 August",
  },
  {
    day: "Mon",
    date: "31",
    label: "",
    fullDate: "Monday, 31 August",
  },
  {
    day: "Tue",
    date: "1",
    label: "",
    fullDate: "Tuesday, 1 September",
  },
];

const availableTimes = [
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "12:00 PM",
  "12:30 PM",
];

export default function DoctorProfilePage() {
  const params = useParams();
  const router = useRouter();

  const doctorId = params.doctorId as string;

  const doctor = doctors.find(
    (item) => item.id === doctorId
  );

  /* Selected appointment date */
  const [selectedDate, setSelectedDate] = useState(
    availableDates[0]
  );

  /* Selected appointment time */
  const [selectedTime, setSelectedTime] = useState("");

  if (!doctor) {
    return (
      <main className="min-h-screen bg-[var(--canvas)] px-4 py-8">
        <div className="mx-auto max-w-4xl">

          <button
            type="button"
            onClick={() => router.push("/patient/doctors")}
            className="text-sm font-medium text-[var(--brand)]"
          >
            ← Back to doctors
          </button>

          <div className="mt-8 rounded-xl border border-[var(--line)] bg-white p-10 text-center">
            <h1 className="text-xl font-semibold">
              Doctor not found
            </h1>

            <p className="mt-2 text-sm text-[var(--muted)]">
              We could not find the doctor you are looking for.
            </p>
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

  const canContinue =
    doctor.available &&
    selectedDate !== undefined &&
    selectedTime !== "";

  const handleContinue = () => {
    if (!canContinue) {
      return;
    }

    const bookingUrl =
      `/patient/booking` +
      `?doctorId=${encodeURIComponent(doctor.id)}` +
      `&date=${encodeURIComponent(selectedDate.fullDate)}` +
      `&time=${encodeURIComponent(selectedTime)}`;

    router.push(bookingUrl);
  };

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">

      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <header className="flex items-center justify-between border-b border-[var(--line)] pb-6">

          <button
            type="button"
            onClick={() => router.push("/patient")}
            className="flex items-center gap-3 text-left"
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
          </button>

          <div className="flex items-center gap-3">

            <div className="grid size-9 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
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

        </header>

        {/* BACK */}
        <div className="pt-7">

          <button
            type="button"
            onClick={() => router.push("/patient/doctors")}
            className="text-sm font-medium text-[var(--muted)] hover:text-[var(--brand)]"
          >
            ← Back to doctors
          </button>

        </div>

        {/* DOCTOR PROFILE */}
        <section className="mt-6 rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            {/* DOCTOR INFORMATION */}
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
                    className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                      doctor.available
                        ? "bg-emerald-50 text-emerald-800"
                        : "bg-stone-100 text-stone-600"
                    }`}
                  >
                    {doctor.available
                      ? "Available"
                      : "Currently unavailable"}
                  </span>

                </div>

                <p className="mt-1 text-[var(--muted)]">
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

            {/* CONSULTATION FEE */}
            <div className="rounded-lg bg-stone-50 px-5 py-4 sm:min-w-44">

              <p className="text-xs text-[var(--muted)]">
                Consultation fee
              </p>

              <p className="mt-1 text-2xl font-semibold">
                ₹{doctor.fee}
              </p>

              <p className="text-xs text-[var(--muted)]">
                per visit
              </p>

            </div>

          </div>

          {/* DIVIDER */}
          <div className="my-8 border-t border-[var(--line)]" />

          {/* ABOUT */}
          <section>

            <h2 className="font-semibold">
              About {doctor.name}
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--muted)]">
              {doctor.about}
            </p>

          </section>

          {/* DETAILS */}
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

        {/* AVAILABILITY */}
        <section className="mt-6 rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">

          <h2 className="font-semibold">
            Available appointments
          </h2>

          <p className="mt-1 text-sm text-[var(--muted)]">
            Select a date and time to continue booking.
          </p>

          {/* DATE SELECTION */}
          <div className="mt-6">

            <p className="mb-3 text-sm font-medium">
              Select date
            </p>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">

              {availableDates.map((item) => {

                const isSelected =
                  selectedDate.date === item.date &&
                  selectedDate.day === item.day;

                return (
                  <button
                    key={`${item.day}-${item.date}`}
                    type="button"
                    onClick={() => {
                      setSelectedDate(item);
                      setSelectedTime("");
                    }}
                    className={`rounded-lg border px-3 py-3 text-center transition ${
                      isSelected
                        ? "border-[var(--brand)] bg-emerald-50 text-[var(--brand-deep)]"
                        : "border-[var(--line)] bg-white hover:border-[var(--brand)]"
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
                );
              })}

            </div>

          </div>

          {/* TIME SELECTION */}
          <div className="mt-7">

            <p className="text-sm font-medium">
              Available times for {selectedDate.fullDate}
            </p>

            <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">

              {availableTimes.map((time) => {

                const isSelected =
                  selectedTime === time;

                return (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                      isSelected
                        ? "border-[var(--brand)] bg-[var(--brand)] text-white"
                        : "border-[var(--line)] bg-white hover:border-[var(--brand)] hover:bg-emerald-50 hover:text-[var(--brand)]"
                    }`}
                  >
                    {time}
                  </button>
                );
              })}

            </div>

          </div>

          {/* SELECTED APPOINTMENT */}
          <div className="mt-7 rounded-lg bg-emerald-50 p-4">

            <p className="text-xs font-medium text-[var(--muted)]">
              Selected appointment
            </p>

            <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

              <div>
                <p className="font-semibold">
                  {selectedDate.fullDate}
                </p>

                <p className="text-sm text-[var(--muted)]">
                  {selectedTime || "Please select a time"}
                </p>
              </div>

              <p className="font-semibold">
                ₹{doctor.fee}
              </p>

            </div>

          </div>

          {/* BOOKING */}
          <div className="mt-8 flex flex-col gap-4 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-sm text-[var(--muted)]">
                Consultation fee
              </p>

              <p className="mt-1 text-lg font-semibold">
                ₹{doctor.fee}
              </p>

            </div>

            <button
              type="button"
              disabled={!canContinue}
              onClick={handleContinue}
              className="rounded-lg bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-deep)] disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500"
            >
              Continue to booking
            </button>

          </div>

          {/* VALIDATION MESSAGE */}
          {!selectedTime && doctor.available && (
            <p className="mt-3 text-right text-xs text-[var(--muted)]">
              Select an available time to continue.
            </p>
          )}

        </section>

      </div>

    </main>
  );
}