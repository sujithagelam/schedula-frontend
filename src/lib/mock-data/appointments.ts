export type Appointment = {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  patientName: string;
  phone: string;
  dateOfBirth: string;
  gender: string;
  reason: string;
  fee: number;
  status: "Confirmed" | "Pending" | "Cancelled";
  createdAt: string;
};

const STORAGE_KEY = "schedula_appointments";

export function getAppointments(): Appointment[] {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      return [];
    }

    return JSON.parse(stored);
  } catch {
    return [];
  }
}

export function saveAppointment(
  appointment: Appointment
): void {
  if (typeof window === "undefined") {
    return;
  }

  const existing = getAppointments();

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify([appointment, ...existing])
  );
}

export function clearAppointments(): void {
  if (typeof window === "undefined") {
    return;
  }

  localStorage.removeItem(STORAGE_KEY);
}