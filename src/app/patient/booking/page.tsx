"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { doctors } from "@/lib/mock-data/doctors";

export default function BookingPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // Data coming from doctor profile page
  const doctorId = searchParams.get("doctorId");
  const selectedDate =
    searchParams.get("date") || "";
  const selectedTime =
    searchParams.get("time") || "";

  const doctor = doctors.find(
    (item) => item.id === doctorId
  );

  // Patient information
  const [fullName, setFullName] =
    useState("Maya Patel");

  const [phone, setPhone] =
    useState("");

  const [dateOfBirth, setDateOfBirth] =
    useState("");

  const [gender, setGender] =
    useState("");

  const [reason, setReason] =
    useState("");

  const [error, setError] =
    useState("");

  /*
   * Doctor not found
   */
  if (!doctor) {
    return (
      <main className="min-h-screen bg-[var(--canvas)] px-4 py-8">
        <div className="mx-auto max-w-4xl">

          <button
            type="button"
            onClick={() =>
              router.push("/patient/doctors")
            }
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

  /*
   * Date/time validation
   */
  if (!selectedDate || !selectedTime) {
    return (
      <main className="min-h-screen bg-[var(--canvas)] px-4 py-8">
        <div className="mx-auto max-w-4xl">

          <button
            type="button"
            onClick={() =>
              router.push(
                `/patient/doctors/${doctor.id}`
              )
            }
            className="text-sm font-medium text-[var(--brand)]"
          >
            ← Back to doctor
          </button>

          <div className="mt-8 rounded-xl border border-[var(--line)] bg-white p-10 text-center">

            <h1 className="text-xl font-semibold">
              Select an appointment slot
            </h1>

            <p className="mt-2 text-sm text-[var(--muted)]">
              Please select a date and time before continuing.
            </p>

            <button
              type="button"
              onClick={() =>
                router.push(
                  `/patient/doctors/${doctor.id}`
                )
              }
              className="mt-5 rounded-lg bg-[var(--brand)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
            >
              Select date & time
            </button>

          </div>

        </div>
      </main>
    );
  }

  /*
   * Continue to review
   */
  function handleContinue() {

    setError("");

    if (!fullName.trim()) {
      setError(
        "Please enter your full name."
      );
      return;
    }

    if (!phone.trim()) {
      setError(
        "Please enter your phone number."
      );
      return;
    }

    /*
     * Simple phone validation
     */
    const phoneNumber =
      phone.replace(/\D/g, "");

    if (phoneNumber.length < 10) {
      setError(
        "Please enter a valid phone number."
      );
      return;
    }

    if (!dateOfBirth) {
      setError(
        "Please select your date of birth."
      );
      return;
    }

    if (!gender) {
      setError(
        "Please select your gender."
      );
      return;
    }

    if (!reason.trim()) {
      setError(
        "Please enter the reason for your visit."
      );
      return;
    }

    /*
     * Send all booking information
     * to review page.
     */
    const params = new URLSearchParams({
      doctorId: doctor.id,
      date: selectedDate,
      time: selectedTime,
      name: fullName,
      phone,
      dateOfBirth,
      gender,
      reason,
    });

    router.push(
      `/patient/booking/review?${params.toString()}`
    );
  }

  const initials = doctor.name
    .replace("Dr. ", "")
    .split(" ")
    .map((part) => part[0])
    .join("");

  return (
    <main className="min-h-screen bg-[var(--canvas)] px-4 py-5 sm:px-8 sm:py-8 lg:px-12">

      <div className="mx-auto max-w-5xl">

        {/* HEADER */}
        <header className="flex items-center justify-between border-b border-[var(--line)] pb-6">

          <button
            type="button"
            onClick={() =>
              router.push("/patient")
            }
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
            Step 1 of 3
          </p>

          <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            Book your appointment
          </h1>

          <p className="mt-2 text-[var(--muted)]">
            Confirm your appointment and enter your patient details.
          </p>

        </section>

        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">

          {/* LEFT */}
          <div className="space-y-6">

            {/* DOCTOR */}
            <section className="rounded-xl border border-[var(--line)] bg-white p-6">

              <h2 className="font-semibold">
                Selected doctor
              </h2>

              <div className="mt-5 flex items-center gap-4">

                <div className="grid size-14 place-items-center rounded-full bg-emerald-100 text-sm font-semibold text-[var(--brand-deep)]">
                  {initials}
                </div>

                <div>

                  <p className="font-semibold">
                    {doctor.name}
                  </p>

                  <p className="mt-1 text-sm text-[var(--muted)]">
                    {doctor.specialty}
                  </p>

                  <p className="mt-1 text-xs text-[var(--muted)]">
                    ⭐ {doctor.rating} ·{" "}
                    {doctor.experience} years experience
                  </p>

                </div>

              </div>

            </section>

            {/* APPOINTMENT */}
            <section className="rounded-xl border border-[var(--line)] bg-white p-6">

              <h2 className="font-semibold">
                Appointment details
              </h2>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">

                <div>
                  <p className="text-xs text-[var(--muted)]">
                    Date
                  </p>

                  <p className="mt-1 font-medium">
                    {selectedDate}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-[var(--muted)]">
                    Time
                  </p>

                  <p className="mt-1 font-medium">
                    {selectedTime}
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

            {/* PATIENT INFORMATION */}
            <section className="rounded-xl border border-[var(--line)] bg-white p-6">

              <h2 className="font-semibold">
                Patient information
              </h2>

              <p className="mt-1 text-sm text-[var(--muted)]">
                Please provide the details needed for your appointment.
              </p>

              <div className="mt-6 space-y-5">

                {/* NAME */}
                <div>

                  <label
                    htmlFor="fullName"
                    className="mb-2 block text-sm font-medium"
                  >
                    Full name
                  </label>

                  <input
                    id="fullName"
                    type="text"
                    value={fullName}
                    onChange={(e) =>
                      setFullName(e.target.value)
                    }
                    placeholder="Enter your full name"
                    className="w-full rounded-lg border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                  />

                </div>

                {/* PHONE */}
                <div>

                  <label
                    htmlFor="phone"
                    className="mb-2 block text-sm font-medium"
                  >
                    Phone number
                  </label>

                  <input
                    id="phone"
                    type="tel"
                    value={phone}
                    onChange={(e) =>
                      setPhone(e.target.value)
                    }
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full rounded-lg border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                  />

                </div>

                {/* DOB + GENDER */}
                <div className="grid gap-5 sm:grid-cols-2">

                  <div>

                    <label
                      htmlFor="dateOfBirth"
                      className="mb-2 block text-sm font-medium"
                    >
                      Date of birth
                    </label>

                    <input
                      id="dateOfBirth"
                      type="date"
                      value={dateOfBirth}
                      onChange={(e) =>
                        setDateOfBirth(e.target.value)
                      }
                      className="w-full rounded-lg border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                    />

                  </div>

                  <div>

                    <label
                      htmlFor="gender"
                      className="mb-2 block text-sm font-medium"
                    >
                      Gender
                    </label>

                    <select
                      id="gender"
                      value={gender}
                      onChange={(e) =>
                        setGender(e.target.value)
                      }
                      className="w-full rounded-lg border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                    >

                      <option value="">
                        Select gender
                      </option>

                      <option value="Female">
                        Female
                      </option>

                      <option value="Male">
                        Male
                      </option>

                      <option value="Other">
                        Other
                      </option>

                      <option value="Prefer not to say">
                        Prefer not to say
                      </option>

                    </select>

                  </div>

                </div>

                {/* REASON */}
                <div>

                  <label
                    htmlFor="reason"
                    className="mb-2 block text-sm font-medium"
                  >
                    Reason for visit
                  </label>

                  <textarea
                    id="reason"
                    value={reason}
                    onChange={(e) =>
                      setReason(e.target.value)
                    }
                    placeholder="Briefly describe the reason for your appointment"
                    rows={4}
                    className="w-full resize-none rounded-lg border border-[var(--line)] bg-white px-4 py-3 text-sm outline-none focus:border-[var(--brand)] focus:ring-2 focus:ring-emerald-100"
                  />

                </div>

              </div>

              {/* ERROR */}
              {error && (
                <div className="mt-5 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </div>
              )}

            </section>

          </div>

          {/* RIGHT SIDE */}
          <aside className="h-fit rounded-xl border border-[var(--line)] bg-white p-5 lg:sticky lg:top-6">

            <p className="text-sm font-medium text-[var(--muted)]">
              Booking summary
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
                  Date
                </dt>

                <dd className="text-right font-medium">
                  {selectedDate}
                </dd>

              </div>

              <div className="flex justify-between gap-4">

                <dt className="text-[var(--muted)]">
                  Time
                </dt>

                <dd className="font-medium">
                  {selectedTime}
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

            <div className="flex items-center justify-between">

              <span className="text-sm text-[var(--muted)]">
                Consultation fee
              </span>

              <span className="text-lg font-semibold">
                ₹{doctor.fee}
              </span>

            </div>

            <button
              type="button"
              onClick={handleContinue}
              className="mt-6 w-full rounded-lg bg-[var(--brand)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--brand-deep)]"
            >
              Continue to review
            </button>

            <p className="mt-3 text-center text-xs leading-5 text-[var(--muted)]">
              You will review your appointment before making payment.
            </p>

          </aside>

        </div>

      </div>

    </main>
  );
}