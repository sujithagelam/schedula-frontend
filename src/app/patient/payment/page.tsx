"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { doctors } from "@/lib/mock-data/doctors";
import { saveAppointment } from "@/lib/mock-data/appointments";

export default function PaymentPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // ============================
  // GET BOOKING DATA
  // ============================

  const doctorId = searchParams.get("doctorId");

  const name = searchParams.get("name") || "Maya Patel";
  const phone = searchParams.get("phone") || "";
  const dateOfBirth = searchParams.get("dateOfBirth") || "";
  const gender = searchParams.get("gender") || "";
  const reason = searchParams.get("reason") || "";

  // IMPORTANT:
  // These were missing in your code.
  const date = searchParams.get("date") || "2026-08-28";
  const time = searchParams.get("time") || "10:00 AM";

  const doctor = doctors.find(
    (item) => String(item.id) === String(doctorId)
  );

  const [paymentMethod, setPaymentMethod] = useState("upi");
  const [upiId, setUpiId] = useState("");
  const [processing, setProcessing] = useState(false);

  // ============================
  // DOCTOR NOT FOUND
  // ============================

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

  // ============================
  // HANDLE PAYMENT
  // ============================

  const handlePayment = () => {
    if (processing) return;

    // Optional UPI validation
    if (paymentMethod === "upi" && !upiId.trim()) {
      alert("Please enter your UPI ID.");
      return;
    }

    setProcessing(true);

    // ============================
    // SAVE APPOINTMENT
    // ============================

    saveAppointment({
      id: `APT-${Date.now()}`,

      doctorId: String(doctor.id),

      doctorName: doctor.name,

      specialty: doctor.specialty,

      date: date,

      time: time,

      patientName: name,

      phone: phone,

      dateOfBirth: dateOfBirth,

      gender: gender,

      reason: reason,

      fee: Number(doctor.fee),

      status: "Confirmed",

      createdAt: new Date().toISOString(),
    });

    // ============================
    // GO TO MY APPOINTMENTS
    // ============================

    router.push("/patient/appointments");
  };

  // ============================
  // FORMAT DATE
  // ============================

  const formattedDate = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "long",
        year: "numeric",
      })
    : "Not provided";

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">

      <div className="mx-auto max-w-5xl">

        {/* ================= HEADER ================= */}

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

        {/* ================= HEADING ================= */}

        <section className="py-8">

          <button
            type="button"
            onClick={() => router.back()}
            className="mb-5 text-sm font-medium text-[var(--muted)] hover:text-[var(--brand)]"
          >
            ← Back to review
          </button>

          <p className="text-sm font-medium text-[var(--brand)]">
            Step 3 of 3
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Complete payment
          </h1>

          <p className="mt-2 max-w-2xl text-[var(--muted)]">
            Pay the consultation fee to confirm your appointment.
          </p>

        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">

          {/* ================= PAYMENT ================= */}

          <section className="rounded-xl border border-[var(--line)] bg-white p-6 sm:p-7">

            <h2 className="font-semibold">
              Payment method
            </h2>

            <p className="mt-1 text-sm text-[var(--muted)]">
              Choose how you would like to pay.
            </p>

            {/* PAYMENT OPTIONS */}

            <div className="mt-6 space-y-3">

              {/* UPI */}

              <button
                type="button"
                onClick={() => setPaymentMethod("upi")}
                className={`flex w-full items-center gap-4 rounded-lg border p-4 text-left ${
                  paymentMethod === "upi"
                    ? "border-[var(--brand)] bg-emerald-50"
                    : "border-[var(--line)] hover:border-[var(--brand)]"
                }`}
              >

                <span className="grid size-10 place-items-center rounded-lg bg-white text-lg">
                  U
                </span>

                <div className="flex-1">
                  <p className="text-sm font-semibold">
                    UPI
                  </p>

                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    Google Pay, PhonePe, Paytm and other UPI apps
                  </p>
                </div>

                <span
                  className={`grid size-5 place-items-center rounded-full border ${
                    paymentMethod === "upi"
                      ? "border-[var(--brand)]"
                      : "border-stone-300"
                  }`}
                >
                  {paymentMethod === "upi" && (
                    <span className="size-2.5 rounded-full bg-[var(--brand)]" />
                  )}
                </span>

              </button>

              {/* CARD */}

              <button
                type="button"
                onClick={() => setPaymentMethod("card")}
                className={`flex w-full items-center gap-4 rounded-lg border p-4 text-left ${
                  paymentMethod === "card"
                    ? "border-[var(--brand)] bg-emerald-50"
                    : "border-[var(--line)] hover:border-[var(--brand)]"
                }`}
              >

                <span className="grid size-10 place-items-center rounded-lg bg-white text-lg">
                  ▣
                </span>

                <div className="flex-1">

                  <p className="text-sm font-semibold">
                    Credit / Debit Card
                  </p>

                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    Visa, Mastercard, RuPay and other cards
                  </p>

                </div>

                <span
                  className={`grid size-5 place-items-center rounded-full border ${
                    paymentMethod === "card"
                      ? "border-[var(--brand)]"
                      : "border-stone-300"
                  }`}
                >
                  {paymentMethod === "card" && (
                    <span className="size-2.5 rounded-full bg-[var(--brand)]" />
                  )}
                </span>

              </button>

              {/* NET BANKING */}

              <button
                type="button"
                onClick={() => setPaymentMethod("netbanking")}
                className={`flex w-full items-center gap-4 rounded-lg border p-4 text-left ${
                  paymentMethod === "netbanking"
                    ? "border-[var(--brand)] bg-emerald-50"
                    : "border-[var(--line)] hover:border-[var(--brand)]"
                }`}
              >

                <span className="grid size-10 place-items-center rounded-lg bg-white text-lg">
                  B
                </span>

                <div className="flex-1">

                  <p className="text-sm font-semibold">
                    Net Banking
                  </p>

                  <p className="mt-0.5 text-xs text-[var(--muted)]">
                    Pay securely using your bank account
                  </p>

                </div>

                <span
                  className={`grid size-5 place-items-center rounded-full border ${
                    paymentMethod === "netbanking"
                      ? "border-[var(--brand)]"
                      : "border-stone-300"
                  }`}
                >
                  {paymentMethod === "netbanking" && (
                    <span className="size-2.5 rounded-full bg-[var(--brand)]" />
                  )}
                </span>

              </button>

            </div>

            {/* UPI INPUT */}

            {paymentMethod === "upi" && (
              <div className="mt-6">

                <label
                  htmlFor="upi"
                  className="mb-2 block text-sm font-medium"
                >
                  UPI ID
                </label>

                <input
                  id="upi"
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  placeholder="example@upi"
                  className="w-full rounded-lg border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                />

                <p className="mt-2 text-xs text-[var(--muted)]">
                  Example: name@oksbi or name@ybl
                </p>

              </div>
            )}

            {/* CARD MESSAGE */}

            {paymentMethod === "card" && (
              <div className="mt-6 rounded-lg border border-[var(--line)] bg-stone-50 p-4">

                <p className="text-sm font-medium">
                  Secure card payment
                </p>

                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                  You will be redirected to our secure payment gateway to
                  enter your card details.
                </p>

              </div>
            )}

            {/* NET BANKING MESSAGE */}

            {paymentMethod === "netbanking" && (
              <div className="mt-6 rounded-lg border border-[var(--line)] bg-stone-50 p-4">

                <p className="text-sm font-medium">
                  Secure bank payment
                </p>

                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                  You will be redirected to your selected bank through the
                  secure payment gateway.
                </p>

              </div>
            )}

            {/* SECURITY */}

            <div className="mt-7 flex gap-3 rounded-lg bg-emerald-50 p-4">

              <span className="text-sm">
                🔒
              </span>

              <div>

                <p className="text-sm font-medium text-[var(--brand-deep)]">
                  Secure payment
                </p>

                <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
                  Your payment information is processed securely through
                  our payment provider.
                </p>

              </div>

            </div>

          </section>

          {/* ================= ORDER SUMMARY ================= */}

          <aside className="h-fit rounded-xl border border-[var(--line)] bg-white p-5 lg:sticky lg:top-6">

            <p className="text-sm font-medium text-[var(--muted)]">
              Appointment summary
            </p>

            <div className="mt-5">

              <p className="font-semibold">
                {doctor.name}
              </p>

              <p className="mt-1 text-sm text-[var(--muted)]">
                {doctor.specialty}
              </p>

            </div>

            <div className="my-5 border-t border-[var(--line)]" />

            <dl className="space-y-4 text-sm">

              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">
                  Patient
                </dt>

                <dd className="text-right font-medium">
                  {name}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">
                  Date
                </dt>

                <dd className="font-medium">
                  {formattedDate}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">
                  Time
                </dt>

                <dd className="font-medium">
                  {time}
                </dd>
              </div>

              <div className="flex justify-between gap-4">
                <dt className="text-[var(--muted)]">
                  Consultation
                </dt>

                <dd className="font-medium">
                  {doctor.consultationType}
                </dd>
              </div>

            </dl>

            <div className="my-5 border-t border-[var(--line)]" />

            <div className="flex justify-between">

              <span className="text-sm text-[var(--muted)]">
                Consultation fee
              </span>

              <span className="text-sm font-medium">
                ₹{doctor.fee}
              </span>

            </div>

            <div className="mt-3 flex justify-between">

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
                Total payable
              </span>

              <span className="text-xl font-semibold">
                ₹{doctor.fee}
              </span>

            </div>

            {/* ================= PAY BUTTON ================= */}

            <button
              type="button"
              disabled={processing}
              onClick={handlePayment}
              className="mt-6 w-full rounded-lg bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-deep)] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {processing
                ? "Processing payment..."
                : `Pay ₹${doctor.fee}`}
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-[var(--muted)]">
              By continuing, you agree to the appointment and payment
              terms.
            </p>

          </aside>

        </div>

      </div>

    </main>
  );
}