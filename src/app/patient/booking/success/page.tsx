"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { doctors } from "@/lib/mock-data/doctors";

export default function BookingSuccessPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const doctorId = searchParams.get("doctorId");

  const name = searchParams.get("name") || "Maya Patel";
  const phone = searchParams.get("phone") || "";

  const doctor = doctors.find(
    (item) => item.id === doctorId
  );

  if (!doctor) {
    return (
      <main className="min-h-screen bg-[var(--canvas)] px-4 py-8">
        <div className="mx-auto max-w-3xl">

          <div className="rounded-xl border border-[var(--line)] bg-white p-10 text-center">

            <h1 className="text-xl font-semibold">
              Appointment not found
            </h1>

            <p className="mt-2 text-sm text-[var(--muted)]">
              We could not find the appointment details.
            </p>

            <button
              type="button"
              onClick={() => router.push("/patient")}
              className="mt-6 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
            >
              Go to dashboard
            </button>

          </div>

        </div>
      </main>
    );
  }

  // Demo appointment ID
  const appointmentId = "SCH-20260828-001";

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">

      <div className="mx-auto max-w-4xl">

        {/* HEADER */}

        <header className="flex items-center justify-between border-b border-[var(--line)] pb-6">

          <button
            type="button"
            onClick={() => router.push("/patient")}
            className="flex items-center gap-3"
          >
            <div className="grid size-10 place-items-center rounded-xl bg-[var(--brand)] font-serif text-xl text-white">
              S
            </div>

            <div className="text-left">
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
                {name}
              </p>

              <p className="text-xs text-[var(--muted)]">
                Patient
              </p>
            </div>

          </div>

        </header>

        {/* SUCCESS */}

        <section className="mt-10">

          <div className="rounded-xl border border-[var(--line)] bg-white p-6 text-center sm:p-10">

            {/* SUCCESS ICON */}

            <div className="mx-auto grid size-16 place-items-center rounded-full bg-emerald-100">

              <span className="text-3xl text-[var(--brand)]">
                ✓
              </span>

            </div>

            <p className="mt-5 text-sm font-medium text-[var(--brand)]">
              Appointment confirmed
            </p>

            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Your appointment is booked
            </h1>

            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">
              Your appointment with {doctor.name} has been successfully
              confirmed. We have saved your appointment details.
            </p>

            {/* APPOINTMENT ID */}

            <div className="mx-auto mt-6 w-fit rounded-lg bg-stone-50 px-5 py-3">

              <p className="text-xs text-[var(--muted)]">
                Appointment ID
              </p>

              <p className="mt-1 font-semibold tracking-wide">
                {appointmentId}
              </p>

            </div>

          </div>

        </section>

        {/* APPOINTMENT DETAILS */}

        <section className="mt-6 rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">

          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

            <div className="flex items-center gap-4">

              <div className="grid size-14 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
                {doctor.name
                  .replace("Dr. ", "")
                  .split(" ")
                  .map((part) => part[0])
                  .join("")}
              </div>

              <div>

                <h2 className="font-semibold">
                  {doctor.name}
                </h2>

                <p className="mt-1 text-sm text-[var(--muted)]">
                  {doctor.specialty}
                </p>

              </div>

            </div>

            <span className="w-fit rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-800 ring-1 ring-inset ring-emerald-200">
              Confirmed
            </span>

          </div>

          <div className="my-7 border-t border-[var(--line)]" />

          <div className="grid gap-6 sm:grid-cols-2">

            <div>
              <p className="text-xs text-[var(--muted)]">
                Date
              </p>

              <p className="mt-1 font-medium">
                Friday, 28 August
              </p>
            </div>

            <div>
              <p className="text-xs text-[var(--muted)]">
                Time
              </p>

              <p className="mt-1 font-medium">
                10:00 AM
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

            <div>
              <p className="text-xs text-[var(--muted)]">
                Consultation fee
              </p>

              <p className="mt-1 font-medium">
                ₹{doctor.fee}
              </p>
            </div>

          </div>

        </section>

        {/* PATIENT DETAILS */}

        <section className="mt-6 rounded-xl border border-[var(--line)] bg-white p-6 sm:p-8">

          <h2 className="font-semibold">
            Patient details
          </h2>

          <dl className="mt-5 grid gap-5 sm:grid-cols-2">

            <div>
              <dt className="text-xs text-[var(--muted)]">
                Patient
              </dt>

              <dd className="mt-1 text-sm font-medium">
                {name}
              </dd>
            </div>

            <div>
              <dt className="text-xs text-[var(--muted)]">
                Phone number
              </dt>

              <dd className="mt-1 text-sm font-medium">
                {phone || "Registered phone number"}
              </dd>
            </div>

          </dl>

        </section>

        {/* INFORMATION */}

        <div className="mt-6 rounded-xl border border-emerald-100 bg-emerald-50 p-5">

          <div className="flex gap-3">

            <span className="text-lg">
              ℹ
            </span>

            <div>

              <p className="text-sm font-medium text-[var(--brand-deep)]">
                Appointment confirmation
              </p>

              <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                Please arrive a few minutes before your scheduled
                appointment. Keep your appointment ID for reference.
              </p>

            </div>

          </div>

        </div>

        {/* ACTIONS */}

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">

          <button
            type="button"
            onClick={() => router.push("/patient/appointments")}
            className="rounded-lg bg-[var(--brand)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
          >
            View my appointments
          </button>

          <button
            type="button"
            onClick={() => router.push("/patient")}
            className="rounded-lg border border-[var(--line)] bg-white px-6 py-3 text-sm font-semibold hover:border-[var(--brand)] hover:text-[var(--brand)]"
          >
            Back to dashboard
          </button>

        </div>

      </div>

    </main>
  );
}