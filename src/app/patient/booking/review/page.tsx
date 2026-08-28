"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { doctors } from "@/lib/mock-data/doctors";

export default function ReviewBookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const doctorId = searchParams.get("doctorId");

  const name = searchParams.get("name") || "";
  const phone = searchParams.get("phone") || "";
  const dateOfBirth = searchParams.get("dateOfBirth") || "";
  const gender = searchParams.get("gender") || "";
  const reason = searchParams.get("reason") || "";

  const doctor = doctors.find(
    (item) => item.id === doctorId
  );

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
              We could not find the selected doctor.
            </p>
          </div>

        </div>
      </main>
    );
  }

  function formatDate(date: string) {
    if (!date) return "Not provided";

    const value = new Date(`${date}T00:00:00`);

    return value.toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  }

  function handlePayment() {
    const params = new URLSearchParams({
      doctorId: doctor.id,
      name,
      phone,
      dateOfBirth,
      gender,
      reason,
    });

    router.push(`/patient/payment?${params.toString()}`);
  }

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">

      <div className="mx-auto max-w-5xl">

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
                Maya Patel
              </p>

              <p className="text-xs text-[var(--muted)]">
                Patient
              </p>
            </div>

          </div>

        </header>

        {/* HEADING */}

        <section className="py-8">

          <button
            type="button"
            onClick={() => router.back()}
            className="mb-5 text-sm font-medium text-[var(--muted)] hover:text-[var(--brand)]"
          >
            ← Back
          </button>

          <p className="text-sm font-medium text-[var(--brand)]">
            Step 2 of 3
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Review your appointment
          </h1>

          <p className="mt-2 max-w-2xl text-[var(--muted)]">
            Please check your appointment and patient information before
            continuing to payment.
          </p>

        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">

          {/* MAIN CONTENT */}

          <div className="space-y-6">

            {/* DOCTOR */}

            <section className="rounded-xl border border-[var(--line)] bg-white p-6">

              <div className="flex items-center justify-between">

                <h2 className="font-semibold">
                  Doctor
                </h2>

                <button
                  type="button"
                  onClick={() => router.back()}
                  className="text-sm font-medium text-[var(--brand)] hover:underline"
                >
                  Change
                </button>

              </div>

              <div className="mt-5 flex items-center gap-4">

                <div className="grid size-14 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
                  {doctor.name
                    .replace("Dr. ", "")
                    .split(" ")
                    .map((part) => part[0])
                    .join("")}
                </div>

                <div>
                  <p className="font-semibold">
                    {doctor.name}
                  </p>

                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {doctor.specialty}
                  </p>

                  <p className="mt-1 text-sm text-[var(--muted)]">
                    ⭐ {doctor.rating} · {doctor.experience} years experience
                  </p>
                </div>

              </div>

            </section>

            {/* APPOINTMENT DETAILS */}

            <section className="rounded-xl border border-[var(--line)] bg-white p-6">

              <div className="flex items-center justify-between">

                <h2 className="font-semibold">
                  Appointment details
                </h2>

                <button
                  type="button"
                  onClick={() => router.back()}
                  className="text-sm font-medium text-[var(--brand)] hover:underline"
                >
                  Change
                </button>

              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">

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
                    Consultation type
                  </p>

                  <p className="mt-1 font-medium">
                    {doctor.consultationType}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[var(--muted)]">
                    Duration
                  </p>

                  <p className="mt-1 font-medium">
                    30 minutes
                  </p>
                </div>

              </div>

            </section>

            {/* PATIENT */}

            <section className="rounded-xl border border-[var(--line)] bg-white p-6">

              <div className="flex items-center justify-between">

                <h2 className="font-semibold">
                  Patient information
                </h2>

                <button
                  type="button"
                  onClick={() => router.back()}
                  className="text-sm font-medium text-[var(--brand)] hover:underline"
                >
                  Edit
                </button>

              </div>

              <dl className="mt-5 grid gap-x-6 gap-y-5 sm:grid-cols-2">

                <div>
                  <dt className="text-xs text-[var(--muted)]">
                    Full name
                  </dt>

                  <dd className="mt-1 text-sm font-medium">
                    {name || "Not provided"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[var(--muted)]">
                    Phone number
                  </dt>

                  <dd className="mt-1 text-sm font-medium">
                    {phone || "Not provided"}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[var(--muted)]">
                    Date of birth
                  </dt>

                  <dd className="mt-1 text-sm font-medium">
                    {formatDate(dateOfBirth)}
                  </dd>
                </div>

                <div>
                  <dt className="text-xs text-[var(--muted)]">
                    Gender
                  </dt>

                  <dd className="mt-1 text-sm font-medium">
                    {gender || "Not provided"}
                  </dd>
                </div>

              </dl>

              <div className="mt-6 border-t border-[var(--line)] pt-5">

                <p className="text-xs text-[var(--muted)]">
                  Reason for visit
                </p>

                <p className="mt-2 text-sm leading-6">
                  {reason || "Not provided"}
                </p>

              </div>

            </section>

          </div>

          {/* SUMMARY */}

          <aside className="h-fit rounded-xl border border-[var(--line)] bg-white p-5 lg:sticky lg:top-6">

            <p className="text-sm font-medium text-[var(--muted)]">
              Payment summary
            </p>

            <div className="mt-5">

              <p className="font-semibold">
                Consultation fee
              </p>

              <p className="mt-1 text-sm text-[var(--muted)]">
                {doctor.name}
              </p>

            </div>

            <div className="my-5 border-t border-[var(--line)]" />

            <div className="flex items-center justify-between">

              <span className="text-sm text-[var(--muted)]">
                Consultation
              </span>

              <span className="text-sm font-medium">
                ₹{doctor.fee}
              </span>

            </div>

            <div className="mt-3 flex items-center justify-between">

              <span className="text-sm text-[var(--muted)]">
                Booking fee
              </span>

              <span className="text-sm font-medium">
                ₹0
              </span>

            </div>

            <div className="my-5 border-t border-[var(--line)]" />

            <div className="flex items-center justify-between">

              <span className="font-semibold">
                Total
              </span>

              <span className="text-xl font-semibold">
                ₹{doctor.fee}
              </span>

            </div>

            <button
              type="button"
              onClick={handlePayment}
              className="mt-6 w-full rounded-lg bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
            >
              Continue to payment
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-[var(--muted)]">
              Your appointment will be confirmed after successful payment.
            </p>

          </aside>

        </div>

      </div>

    </main>
  );
}