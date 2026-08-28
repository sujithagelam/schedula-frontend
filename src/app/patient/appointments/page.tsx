"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { doctors } from "@/lib/mock-data/doctors";

type AppointmentStatus = "upcoming" | "completed" | "cancelled";

type Appointment = {
  id: string;
  doctorId: string;
  date: string;
  time: string;
  reason: string;
  status: AppointmentStatus;
};

const appointments: Appointment[] = [
  {
    id: "SCH-20260828-001",
    doctorId: "doctor-1",
    date: "Friday, 28 August",
    time: "10:00 AM",
    reason: "General consultation",
    status: "upcoming",
  },
  {
    id: "SCH-20260820-014",
    doctorId: "doctor-3",
    date: "Thursday, 20 August",
    time: "11:30 AM",
    reason: "Neurology consultation",
    status: "completed",
  },
  {
    id: "SCH-20260815-009",
    doctorId: "doctor-2",
    date: "Saturday, 15 August",
    time: "2:00 PM",
    reason: "Eye check-up",
    status: "cancelled",
  },
];

const statusStyles: Record<AppointmentStatus, string> = {
  upcoming:
    "bg-emerald-50 text-emerald-800 ring-emerald-200",

  completed:
    "bg-blue-50 text-blue-800 ring-blue-200",

  cancelled:
    "bg-stone-100 text-stone-600 ring-stone-200",
};

export default function AppointmentsPage() {
  const router = useRouter();

  const [filter, setFilter] =
    useState<AppointmentStatus | "all">("all");

  const visibleAppointments = useMemo(() => {
    if (filter === "all") {
      return appointments;
    }

    return appointments.filter(
      (appointment) => appointment.status === filter
    );
  }, [filter]);

  const counts = {
    all: appointments.length,
    upcoming: appointments.filter(
      (item) => item.status === "upcoming"
    ).length,
    completed: appointments.filter(
      (item) => item.status === "completed"
    ).length,
    cancelled: appointments.filter(
      (item) => item.status === "cancelled"
    ).length,
  };

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">

      <div className="mx-auto max-w-6xl">

        {/* HEADER */}

        <header className="flex flex-col gap-4 border-b border-[var(--line)] pb-6 sm:flex-row sm:items-center sm:justify-between">

          <button
            type="button"
            onClick={() => router.push("/patient")}
            className="flex items-center gap-3 text-left"
          >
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

              <p className="text-sm text-[var(--muted)]">
                Your healthcare companion
              </p>
            </div>
          </button>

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

        {/* PAGE HEADING */}

        <section className="py-8">

          <button
            type="button"
            onClick={() => router.push("/patient")}
            className="mb-5 text-sm font-medium text-[var(--muted)] hover:text-[var(--brand)]"
          >
            ← Back to dashboard
          </button>

          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            My appointments
          </h1>

          <p className="mt-2 max-w-xl text-[var(--muted)]">
            View and manage your doctor appointments.
          </p>

        </section>

        {/* FILTER */}

        <section className="rounded-xl border border-[var(--line)] bg-white p-2">

          <div className="flex flex-wrap gap-1">

            {(
              [
                ["all", "All"],
                ["upcoming", "Upcoming"],
                ["completed", "Completed"],
                ["cancelled", "Cancelled"],
              ] as const
            ).map(([value, label]) => (

              <button
                key={value}
                type="button"
                onClick={() => setFilter(value)}
                className={`rounded-lg px-4 py-2.5 text-sm ${
                  filter === value
                    ? "bg-[var(--brand)] font-medium text-white"
                    : "text-[var(--muted)] hover:bg-stone-50 hover:text-[var(--ink)]"
                }`}
              >
                {label}

                <span
                  className={`ml-2 text-xs ${
                    filter === value
                      ? "text-white/80"
                      : "text-[var(--muted)]"
                  }`}
                >
                  {counts[value]}
                </span>
              </button>

            ))}

          </div>

        </section>

        {/* APPOINTMENTS */}

        <section className="mt-6 space-y-4">

          {visibleAppointments.length === 0 ? (

            <div className="rounded-xl border border-[var(--line)] bg-white p-10 text-center">

              <div className="mx-auto grid size-12 place-items-center rounded-full bg-stone-100">
                📅
              </div>

              <h2 className="mt-4 font-semibold">
                No appointments found
              </h2>

              <p className="mt-2 text-sm text-[var(--muted)]">
                You don't have any appointments in this category.
              </p>

              <button
                type="button"
                onClick={() => router.push("/patient/doctors")}
                className="mt-5 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
              >
                Find a doctor
              </button>

            </div>

          ) : (

            visibleAppointments.map((appointment) => {

              const doctor = doctors.find(
                (item) => item.id === appointment.doctorId
              );

              if (!doctor) {
                return null;
              }

              return (
                <article
                  key={appointment.id}
                  className="rounded-xl border border-[var(--line)] bg-white p-5 sm:p-6"
                >

                  <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">

                    {/* DOCTOR */}

                    <div className="flex items-start gap-4">

                      <div className="grid size-14 shrink-0 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
                        {doctor.name
                          .replace("Dr. ", "")
                          .split(" ")
                          .map((part) => part[0])
                          .join("")}
                      </div>

                      <div>

                        <div className="flex flex-wrap items-center gap-2">

                          <h2 className="font-semibold">
                            {doctor.name}
                          </h2>

                          <span
                            className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${statusStyles[appointment.status]}`}
                          >
                            {appointment.status}
                          </span>

                        </div>

                        <p className="mt-1 text-sm text-[var(--muted)]">
                          {doctor.specialty}
                        </p>

                        <p className="mt-3 text-sm">
                          {appointment.reason}
                        </p>

                      </div>

                    </div>

                    {/* DATE / TIME */}

                    <div className="grid gap-4 sm:grid-cols-2 lg:min-w-80">

                      <div className="rounded-lg bg-stone-50 p-4">

                        <p className="text-xs text-[var(--muted)]">
                          Date
                        </p>

                        <p className="mt-1 text-sm font-medium">
                          {appointment.date}
                        </p>

                      </div>

                      <div className="rounded-lg bg-stone-50 p-4">

                        <p className="text-xs text-[var(--muted)]">
                          Time
                        </p>

                        <p className="mt-1 text-sm font-medium">
                          {appointment.time}
                        </p>

                      </div>

                    </div>

                  </div>

                  {/* FOOTER */}

                  <div className="mt-5 flex flex-col gap-4 border-t border-[var(--line)] pt-5 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                      <p className="text-xs text-[var(--muted)]">
                        Appointment ID
                      </p>

                      <p className="mt-1 text-sm font-medium">
                        {appointment.id}
                      </p>

                    </div>

                    <div className="flex flex-col gap-2 sm:flex-row">

                      <button
                        type="button"
                        onClick={() =>
                          router.push(
                            `/patient/doctors/${doctor.id}`
                          )
                        }
                        className="rounded-lg border border-[var(--line)] px-4 py-2.5 text-sm font-semibold hover:border-[var(--brand)] hover:text-[var(--brand)]"
                      >
                        View doctor
                      </button>

                      {appointment.status === "upcoming" && (
                        <button
                          type="button"
                          className="rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-700 hover:bg-red-50"
                        >
                          Cancel appointment
                        </button>
                      )}

                    </div>

                  </div>

                </article>
              );
            })

          )}

        </section>

        {/* BOOK NEW APPOINTMENT */}

        <section className="mt-8 rounded-xl border border-emerald-100 bg-emerald-50 p-6">

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

            <div>

              <h2 className="font-semibold text-[var(--brand-deep)]">
                Need another appointment?
              </h2>

              <p className="mt-1 text-sm text-[var(--muted)]">
                Find a doctor and book your next consultation.
              </p>

            </div>

            <button
              type="button"
              onClick={() => router.push("/patient/doctors")}
              className="w-fit rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
            >
              Find a doctor
            </button>

          </div>

        </section>

      </div>

    </main>
  );
}