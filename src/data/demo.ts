export type Milestone = {
  id: string;
  title: string;
  short: string;
  description: string;
  date: string;
  status: "completed" | "current" | "locked";
  detail: string;
  x: number;
  z: number;
};

export type Student = {
  id: string;
  name: string;
  initials: string;
  program: string;
  faculty: string;
  semester: number;
  gpa: number;
  progress: number;
  credits: number;
  badges: string[];
  milestones: Milestone[];
};

const journey = (statuses: Milestone["status"][]): Milestone[] => {
  const base = [
    ["admission", "Admission", "Your journey begins", "Welcome to AIU. Your university journey starts here.", "Sep 2024", "Your admission milestone records the beginning of your academic story.", -4, -3],
    ["first-semester", "First semester", "First steps on campus", "Your first semester and foundational courses.", "Jan 2025", "A milestone for completing the first semester and adapting to university life.", -2, 0],
    ["midpoint", "Academic growth", "Building momentum", "Courses, projects and new skills.", "Jun 2025", "Track your academic progress, course results and completed credits.", 0, -3],
    ["community", "Campus life", "Beyond the classroom", "Events, clubs and student activities.", "Oct 2025", "Your participation in university events and extracurricular activities appears here.", 2, 0],
    ["graduation", "Graduation", "The next chapter", "Your future destination.", "2028", "This milestone will unlock when the required academic stages are completed.", 4, -3],
  ] as const;
  return base.map((m, i) => ({
    id: m[0], title: m[1], short: m[2], description: m[3], date: m[4],
    status: statuses[i], detail: m[5], x: m[6], z: m[7],
  }));
};

export const students: Student[] = [
  {
    id: "student-001", name: "Amina Sadykova", initials: "AS", program: "Computer Science",
    faculty: "Engineering & Informatics", semester: 5, gpa: 3.72, progress: 68, credits: 96,
    badges: ["Early Explorer", "Consistent Learner", "Event Participant"],
    milestones: journey(["completed", "completed", "current", "completed", "locked"]),
  },
  {
    id: "student-002", name: "Daniel Kim", initials: "DK", program: "Software Engineering",
    faculty: "Engineering & Informatics", semester: 3, gpa: 3.18, progress: 42, credits: 54,
    badges: ["First Steps", "Team Player"],
    milestones: journey(["completed", "completed", "current", "locked", "locked"]),
  },
  {
    id: "student-003", name: "Meerim Asanova", initials: "MA", program: "Information Systems",
    faculty: "Engineering & Informatics", semester: 1, gpa: 3.91, progress: 16, credits: 18,
    badges: ["Welcome to AIU"],
    milestones: journey(["completed", "current", "locked", "locked", "locked"]),
  },
];
