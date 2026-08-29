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

  const doctorId = String(params.doctorId);

  /*
   * IMPORTANT:
   * params.doctorId is a string.
   * Your doctor.id may be a number.
   * String(item.id) fixes /patient/doctors/1.
   */
  const doctor = doctors.find(
    (item) => String(item.id) === doctorId
  );

  const [selectedDate, setSelectedDate] = useState(
    availableDates[0]
  );

  const [selectedTime, setSelectedTime] = useState("");

  /*
   * Doctor not found
   */
  if (!doctor) {
    return (
      <main className="min-h-screen bg-[#fbfdfd] px-4 py-8 text-[#17202a] sm:px-8 lg:px-12">
        <div className="mx-auto max-w-5xl">

          <button
            type="button"
            onClick={() => router.push("/patient/doctors")}
            className="text-sm font-medium text-[#078873] hover:underline"
          >
            ← Back to doctors
          </button>

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center shadow-sm">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-2xl">
              !
            </div>

            <h1 className="mt-4 text-xl font-semibold">
              Doctor not found
            </h1>

            <p className="mt-2 text-sm text-slate-500">
              We could not find a doctor with ID:
              <span className="ml-1 font-semibold text-slate-700">
                {doctorId}
              </span>
            </p>

            <button
              type="button"
              onClick={() => router.push("/patient/doctors")}
              className="mt-6 rounded-lg bg-[#078873] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#067363]"
            >
              View all doctors
            </button>

          </div>
        </div>
      </main>
    );
  }

  /*
   * Safe initials
   */
  const initials = doctor.name
    .replace(/^Dr\.\s*/i, "")
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  /*
   * SAFE LANGUAGES
   *
   * If languages doesn't exist, it will show:
   * "English"
   *
   * If languages is an array, it will use join().
   */
  const languages = Array.isArray(doctor.languages)
    ? doctor.languages.join(", ")
    : "English";

  const canContinue =
    Boolean(doctor.available) &&
    Boolean(selectedDate) &&
    selectedTime !== "";

  const handleContinue = () => {
    if (!canContinue) {
      return;
    }

    const bookingUrl =
      `/patient/booking` +
      `?doctorId=${encodeURIComponent(String(doctor.id))}` +
      `&date=${encodeURIComponent(selectedDate.fullDate)}` +
      `&time=${encodeURIComponent(selectedTime)}`;

    router.push(bookingUrl);
  };

  return (
    <main className="min-h-screen bg-[#fbfdfd] px-4 py-5 text-[#17202a] sm:px-8 sm:py-8 lg:px-12">

      <div className="mx-auto max-w-5xl">

        {/* ================= HEADER ================= */}

        <header className="flex items-center justify-between border-b border-slate-200 pb-6">

          <button
            type="button"
            onClick={() => router.push("/patient")}
            className="flex items-center gap-3 text-left"
          >

            <div className="grid h-10 w-10 place-items-center rounded-xl bg-[#078873] text-xl font-bold text-white">
              S
            </div>

            <div>
              <p className="text-lg font-semibold tracking-tight">
                Schedula
              </p>

              <p className="text-sm text-slate-500">
                Patient portal
              </p>
            </div>

          </button>

          <div className="flex items-center gap-3">

            <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[#078873]">
              MP
            </div>

            <div className="hidden sm:block">

              <p className="text-sm font-semibold">
                Maya Patel
              </p>

              <p className="text-xs text-slate-500">
                Patient
              </p>

            </div>

          </div>

        </header>

        {/* ================= BACK ================= */}

        <div className="pt-7">

          <button
            type="button"
            onClick={() => router.push("/patient/doctors")}
            className="text-sm font-medium text-slate-500 transition hover:text-[#078873]"
          >
            ← Back to doctors
          </button>

        </div>

        {/* ================= DOCTOR PROFILE ================= */}

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">

            {/* DOCTOR INFORMATION */}

            <div className="flex items-start gap-4">

              <div className="grid h-16 w-16 shrink-0 place-items-center rounded-full bg-emerald-100 text-lg font-semibold text-[#078873]">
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

                <p className="mt-1 text-slate-500">
                  {doctor.specialty}
                </p>

                <div className="mt-3 flex flex-wrap gap-4 text-sm">

                  <span>
                    ⭐ {doctor.rating}
                  </span>

                  <span className="text-slate-500">
                    {doctor.reviews ?? 0} reviews
                  </span>

                  <span className="text-slate-500">
                    {doctor.experience} years experience
                  </span>

                </div>

              </div>

            </div>

            {/* CONSULTATION FEE */}

            <div className="rounded-lg bg-stone-50 px-5 py-4 sm:min-w-44">

              <p className="text-xs text-slate-500">
                Consultation fee
              </p>

              <p className="mt-1 text-2xl font-semibold">
                ₹{doctor.fee}
              </p>

              <p className="text-xs text-slate-500">
                per visit
              </p>

            </div>

          </div>

          {/* DIVIDER */}

          <div className="my-8 border-t border-slate-200" />

          {/* ABOUT */}

          <section>

            <h2 className="font-semibold">
              About {doctor.name}
            </h2>

            <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-500">
              {doctor.about ||
                `${doctor.name} is an experienced ${doctor.specialty} specialist providing professional healthcare services to patients.`}
            </p>

          </section>

          {/* DETAILS */}

          <div className="mt-8 grid gap-6 sm:grid-cols-3">

            {/* EXPERIENCE */}

            <div>

              <p className="text-xs text-slate-500">
                Experience
              </p>

              <p className="mt-1 font-medium">
                {doctor.experience} years
              </p>

            </div>

            {/* LANGUAGES */}

            <div>

              <p className="text-xs text-slate-500">
                Languages
              </p>

              <p className="mt-1 font-medium">
                {languages}
              </p>

            </div>

            {/* CONSULTATION */}

            <div>

              <p className="text-xs text-slate-500">
                Consultation
              </p>

              <p className="mt-1 font-medium">
                {doctor.consultationType || "In-person consultation"}
              </p>

            </div>

          </div>

        </section>

        {/* ================= AVAILABILITY ================= */}

        <section className="mt-6 rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">

          <h2 className="font-semibold">
            Available appointments
          </h2>

          <p className="mt-1 text-sm text-slate-500">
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
                        ? "border-[#078873] bg-emerald-50 text-[#078873]"
                        : "border-slate-200 bg-white hover:border-[#078873]"
                    }`}
                  >

                    <span className="block text-xs text-slate-500">
                      {item.day}
                    </span>

                    <span className="mt-1 block font-semibold">
                      {item.date}
                    </span>

                    {item.label && (
                      <span className="mt-1 block text-xs text-[#078873]">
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
                    disabled={!doctor.available}
                    onClick={() => setSelectedTime(time)}
                    className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                      isSelected
                        ? "border-[#078873] bg-[#078873] text-white"
                        : "border-slate-200 bg-white hover:border-[#078873] hover:bg-emerald-50 hover:text-[#078873]"
                    } ${
                      !doctor.available
                        ? "cursor-not-allowed opacity-50"
                        : ""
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

            <p className="text-xs font-medium text-slate-500">
              Selected appointment
            </p>

            <div className="mt-2 flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">

              <div>

                <p className="font-semibold">
                  {selectedDate.fullDate}
                </p>

                <p className="text-sm text-slate-500">
                  {selectedTime || "Please select a time"}
                </p>

              </div>

              <p className="font-semibold">
                ₹{doctor.fee}
              </p>

            </div>

          </div>

          {/* BOOKING */}

          <div className="mt-8 flex flex-col gap-4 border-t border-slate-200 pt-6 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <p className="text-sm text-slate-500">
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
              className="rounded-lg bg-[#078873] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#067363] disabled:cursor-not-allowed disabled:bg-stone-200 disabled:text-stone-500"
            >
              Continue to booking
            </button>

          </div>

          {/* VALIDATION */}

          {!doctor.available && (
            <p className="mt-3 text-right text-xs text-red-500">
              This doctor is currently unavailable for appointments.
            </p>
          )}

          {!selectedTime && doctor.available && (
            <p className="mt-3 text-right text-xs text-slate-500">
              Select an available time to continue.
            </p>
          )}

        </section>

      </div>

    </main>
  );
}