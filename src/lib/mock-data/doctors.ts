export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  experience: number;
  fee: number;
  available: boolean;
  about: string;
  languages: string[];
  consultationType: string;
};

export const doctors: Doctor[] = [
  {
    id: "doctor-1",
    name: "Dr. Anika Rao",
    specialty: "Gynecology",
    rating: 4.9,
    experience: 8,
    fee: 500,
    available: true,
    about:
      "Dr. Anika Rao is an experienced gynecologist providing consultation and women's healthcare services.",
    languages: ["English", "Hindi"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-2",
    name: "Dr. Martin Cole",
    specialty: "Ophthalmology",
    rating: 4.8,
    experience: 6,
    fee: 600,
    available: true,
    about:
      "Dr. Martin Cole specializes in comprehensive eye care and ophthalmology consultations.",
    languages: ["English"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-3",
    name: "Dr. Sarah Thomas",
    specialty: "Neurology",
    rating: 4.9,
    experience: 10,
    fee: 800,
    available: true,
    about:
      "Dr. Sarah Thomas provides neurological consultation and personalized treatment guidance.",
    languages: ["English", "Hindi"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-4",
    name: "Dr. James Wilson",
    specialty: "Cardiology",
    rating: 4.7,
    experience: 12,
    fee: 900,
    available: false,
    about:
      "Dr. James Wilson specializes in cardiovascular health and cardiac consultations.",
    languages: ["English"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-5",
    name: "Dr. Priya Sharma",
    specialty: "Dermatology",
    rating: 4.8,
    experience: 7,
    fee: 550,
    available: true,
    about:
      "Dr. Priya Sharma provides dermatology consultations for skin, hair and related conditions.",
    languages: ["English", "Hindi"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-6",
    name: "Dr. Rahul Mehta",
    specialty: "Orthopedics",
    rating: 4.8,
    experience: 11,
    fee: 700,
    available: true,
    about:
      "Dr. Rahul Mehta specializes in orthopedic care, joint problems and musculoskeletal conditions.",
    languages: ["English", "Hindi"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-7",
    name: "Dr. Emily Carter",
    specialty: "Cardiology",
    rating: 4.9,
    experience: 9,
    fee: 850,
    available: true,
    about:
      "Dr. Emily Carter provides comprehensive cardiac consultations and preventive heart care.",
    languages: ["English"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-8",
    name: "Dr. Arjun Kapoor",
    specialty: "Neurology",
    rating: 4.7,
    experience: 8,
    fee: 750,
    available: true,
    about:
      "Dr. Arjun Kapoor specializes in neurological evaluation and long-term neurological care.",
    languages: ["English", "Hindi"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-9",
    name: "Dr. Neha Verma",
    specialty: "Gynecology",
    rating: 4.8,
    experience: 6,
    fee: 500,
    available: true,
    about:
      "Dr. Neha Verma provides women's healthcare, gynecological consultations and preventive care.",
    languages: ["English", "Hindi"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-10",
    name: "Dr. Daniel Brooks",
    specialty: "Ophthalmology",
    rating: 4.6,
    experience: 5,
    fee: 550,
    available: true,
    about:
      "Dr. Daniel Brooks provides comprehensive eye examinations and ophthalmology consultations.",
    languages: ["English"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-11",
    name: "Dr. Kavya Iyer",
    specialty: "Dermatology",
    rating: 4.9,
    experience: 9,
    fee: 650,
    available: true,
    about:
      "Dr. Kavya Iyer specializes in clinical dermatology and personalized skin care consultations.",
    languages: ["English", "Hindi", "Tamil"],
    consultationType: "In-clinic",
  },

  {
    id: "doctor-12",
    name: "Dr. Michael Brown",
    specialty: "Orthopedics",
    rating: 4.7,
    experience: 13,
    fee: 800,
    available: false,
    about:
      "Dr. Michael Brown specializes in orthopedic consultations, sports injuries and joint care.",
    languages: ["English"],
    consultationType: "In-clinic",
  },
];