"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAppointments, Appointment } from "@/lib/mock-data/appointments";

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    setAppointments(getAppointments());
  }, []);

  return (
    <main className="min-h-screen bg-[#fbfdfd] text-[#17202a]">

      {/* HEADER */}

      <header className="border-b border-slate-200 bg-white px-5 py-5 sm:px-8">

        <div className="mx-auto flex max-w-5xl items-center justify-between">

          <Link
            href="/patient"
            className="flex items-center gap-3"
          >

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#078873] text-xl font-bold text-white">
              S
            </div>

            <div>
              <p className="font-bold">
                Schedula
              </p>

              <p className="text-xs text-slate-500">
                Patient portal
              </p>
            </div>

          </Link>

          <Link
            href="/patient/doctors"
            className="rounded-lg bg-[#078873] px-4 py-2 text-sm font-semibold text-white hover:bg-[#067363]"
          >
            Find a Doctor
          </Link>

        </div>

      </header>

      {/* CONTENT */}

      <div className="mx-auto max-w-5xl px-5 py-8 sm:px-8">

        <div>

          <h1 className="text-3xl font-bold">
            My Appointments
          </h1>

          <p className="mt-2 text-slate-500">
            View and manage your upcoming appointments.
          </p>

        </div>

        {/* NO APPOINTMENTS */}

        {appointments.length === 0 ? (

          <div className="mt-8 rounded-xl border border-slate-200 bg-white p-10 text-center">

            <div className="text-5xl">
              📅
            </div>

            <h2 className="mt-4 text-xl font-semibold">
              No appointments yet
            </h2>

            <p className="mt-2 text-sm text-slate-500">
              Book an appointment with a doctor to see it here.
            </p>

            <Link
              href="/patient/doctors"
              className="mt-6 inline-block rounded-lg bg-[#078873] px-6 py-3 text-sm font-semibold text-white hover:bg-[#067363]"
            >
              Find a Doctor
            </Link>

          </div>

        ) : (

          <div className="mt-8 space-y-4">

            {appointments.map((appointment) => (

              <article
                key={appointment.id}
                className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm"
              >

                {/* TOP */}

                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">

                  <div className="flex items-start gap-4">

                    {/* DOCTOR INITIALS */}

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-emerald-100 font-semibold text-[#078873]">

                      {appointment.doctorName
                        .replace(/^Dr\.\s*/i, "")
                        .split(" ")
                        .filter(Boolean)
                        .map((part) => part[0])
                        .join("")
                        .toUpperCase()}

                    </div>

                    {/* DOCTOR */}

                    <div>

                      <h2 className="font-semibold">
                        {appointment.doctorName}
                      </h2>

                      <p className="mt-1 text-sm text-[#078873]">
                        {appointment.specialty}
                      </p>

                      <p className="mt-1 text-sm text-slate-500">
                        Appointment ID: {appointment.id}
                      </p>

                    </div>

                  </div>

                  {/* STATUS */}

                  <span className="w-fit rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {appointment.status}
                  </span>

                </div>

                {/* DETAILS */}

                <div className="mt-5 grid gap-4 border-t border-slate-100 pt-5 sm:grid-cols-4">

                  <div>

                    <p className="text-xs text-slate-500">
                      Date
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {appointment.date}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-slate-500">
                      Time
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {appointment.time}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-slate-500">
                      Patient
                    </p>

                    <p className="mt-1 text-sm font-semibold">
                      {appointment.patientName}
                    </p>

                  </div>

                  <div>

                    <p className="text-xs text-slate-500">
                      Fee
                    </p>

                    <p className="mt-1 text-sm font-semibold text-[#078873]">
                      ₹{appointment.fee}
                    </p>

                  </div>

                </div>

                {/* REASON */}

                {appointment.reason && (

                  <div className="mt-4 rounded-lg bg-slate-50 p-4">

                    <p className="text-xs text-slate-500">
                      Reason for visit
                    </p>

                    <p className="mt-1 text-sm">
                      {appointment.reason}
                    </p>

                  </div>

                )}

              </article>

            ))}

          </div>

        )}

      </div>

    </main>
  );
}