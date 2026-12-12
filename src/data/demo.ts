export type Milestone = {
  id: string;
  title: string;
  short: string;
  description: string;
  date: string;
  status: "completed" | "current" | "locked";
  detail: string;
  x: number;
  y: number;
};

export type Student = {
  id: string;
  name: string;
  initials: string;
  program: string;
  faculty: string;
  semester: number;
  gpa: number;
  average: number;
  progress: number;
  credits: number;
  badges: string[];
  milestones: Milestone[];
  avatarUrl?: string;
};

export const students: Student[] = [
  {
    id: "230142008",
    name: "Nurjamal Osmonalieva",
    initials: "NO",
    program: "Чыгармачыл өндүрүштүн негиздери · Bachelor",
    faculty: "Faculty of Engineering and Informatics",
    semester: 7,
    gpa: 3.24,
    average: 82.42,
    progress: 78,
    credits: 156,
    badges: [
      "International Academic Mobility · Hof University",
      "GameLab Club Member",
      "AIU Open Day Participant",
      "Startup: From Idea to Launch · A+",
      "Design Thinking · A+",
      "History of Kyrgyzstan · A+",
    ],
    milestones: [
      { id: "admission", title: "The beginning", short: "Your AIU story starts", description: "First day of a new chapter", date: "21 Jul 2023", status: "completed", detail: "Your registration and admission to AIU. Every big journey starts with one brave step.", x: 12, y: 56 },
      { id: "first-year", title: "First year", short: "New people, new ideas", description: "Learning the rhythm of university", date: "2023–2024", status: "completed", detail: "Your first academic year: new subjects, first projects and the start of your creative path.", x: 30, y: 30 },
      { id: "gamelab", title: "GameLab era", short: "Found your creative crew", description: "GameLab Club Member", date: "Mar–Jun 2025", status: "completed", detail: "You joined the GameLab community and explored creativity beyond the classroom.", x: 49, y: 57 },
      { id: "hof", title: "A little world tour", short: "Hof University, Germany", description: "International Academic Mobility", date: "2025–2026", status: "completed", detail: "An international academic mobility experience at Hof University, Germany.", x: 68, y: 29 },
      { id: "next", title: "The next chapter", short: "More dreams loading…", description: "Your story is still being written", date: "2026–2027", status: "current", detail: "Keep collecting experiences, ideas and people. Your next milestone is waiting.", x: 87, y: 56 },
    ],
  },
];

export const memories = [
  { date: "Apr 2025", title: "AIU Open Day", note: "A campus day worth remembering.", sticker: "🌸" },
  { date: "Mar–Jun 2025", title: "GameLab Club", note: "Creative ideas, teamwork and new friends.", sticker: "🎮" },
  { date: "2025–2026", title: "Hof University, Germany", note: "A new place, a new perspective.", sticker: "✈️" },
];

export const campusPlaces = [
  { id: "main", name: "Main Building", x: 48, y: 36, emoji: "🏫", note: "Where your campus story unfolds." },
  { id: "faculty", name: "Faculty of Engineering", x: 61, y: 48, emoji: "💻", note: "Ideas, technology and creative problem-solving." },
  { id: "library", name: "Library", x: 20, y: 24, emoji: "📚", note: "Quiet corner, big ideas." },
  { id: "gamelab", name: "GameLab", x: 73, y: 24, emoji: "🎮", note: "Make something playful." },
  { id: "student", name: "Student Center", x: 27, y: 72, emoji: "🧋", note: "Meet, relax and recharge." },
  { id: "garden", name: "Campus Garden", x: 76, y: 70, emoji: "🌷", note: "Take a tiny break." },
  { id: "international", name: "International Office", x: 23, y: 82, emoji: "🌍", note: "Your window to international opportunities." },
  { id: "cafeteria", name: "Campus Cafeteria", x: 52, y: 62, emoji: "🍜", note: "A cozy place for lunch, warm tea and little breaks with friends." },
];
