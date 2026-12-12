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
      { id: "gamelab", title: "GameLab era", short: "Found your creative crew", description: "GameLab Club Member", date: "Mar–Jun 2025", status: "completed", detail: "You joined the GameLab community and explored creativity beyond the classroom.", x: 75, y: 50 },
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
  { id: "main", name: "Ala-Too International University", x: 50, y: 48, emoji: "🏛️", note: "The beginning of your university chapter.", story: "Your AIU journey began with registration on 21 July 2023. You entered the Bachelor programme in Creative Industries Foundation at the Faculty of Engineering and Informatics. This is the starting point of the story: a new campus, new people and a field where creativity meets technology." },
  { id: "faculty", name: "Faculty of Engineering and Informatics", x: 72, y: 20, emoji: "💻", note: "Ideas, technology and creative problem-solving.", story: "This is your academic home: the Faculty of Engineering and Informatics. Your programme is Creative Industries Foundation, a Bachelor track taught in English. Your recorded academic profile shows 156 credits and a grand average of 82.42. The numbers are only one part of the story; the other part is learning to turn ideas into things people can use." },
  { id: "library", name: "Library", x: 28, y: 20, emoji: "📚", note: "Quiet corner, big ideas.", story: "AIU materials describe a library with more than 45,000 books and electronic resources. This chapter is for research, quiet study, co-working and connecting ideas. Your transcript highlights strong results in History of Kyrgyzstan (A+). Every project needs a little research before the creative chaos begins." },
  { id: "gamelab", name: "GameLab", x: 88, y: 58, emoji: "🎮", note: "Make something playful.", story: "In March–June 2025, you were a GameLab Club member. This chapter is about game design, coding, prototyping and playtesting. GameLab hosted the AlaToo Game Jam in April 2025 and a 48-hour GameLab Jam in May 2026. It is one of the milestones saved in your student journey." },
  { id: "student", name: "Student Center", x: 72, y: 43, emoji: "🧋", note: "Meet, relax and recharge.", story: "AIU describes academic, cultural and sports clubs. Your saved memory includes AIU Open Day in April 2025. This room celebrates meeting people, joining activities and finding your community. Your saved memories include taking part in AIU Open Day in April 2025." },
  { id: "garden", name: "Campus Garden", x: 72, y: 82, emoji: "🌷", note: "Take a tiny break.", story: "A pause between chapters. Your journey has included academic work, creative activities and international experience. Rest is part of a sustainable student life, not a bug in the schedule." },
  { id: "international", name: "International Office", x: 50, y: 84, emoji: "🌍", note: "Your window to international opportunities.", story: "One of your biggest milestones is International Academic Mobility at Hof University in Germany during 2025–2026. Studying in another country adds a new perspective: a different academic environment, new routines and the confidence that comes from navigating unfamiliar places." },
  { id: "cafeteria", name: "Campus Cafeteria", x: 50, y: 65, emoji: "🍜", note: "A cozy place for lunch, warm tea and little breaks with friends.", story: "This is your little reset point. Take a break, meet the campus cats and get ready for the next chapter. Your student story is still in progress, so the cafeteria is a good place to pause before heading back out." },
  { id: "arts", name: "Arts & Design Studio", x: 12, y: 38, emoji: "🎨", note: "A bright studio for sketches, prototypes and creative experiments.", story: "A creative studio for sketching, prototyping, testing and presenting ideas. An illustrative learning space, not a claim about a specific official room." },
  { id: "auditorium", name: "Grand Auditorium", x: 88, y: 38, emoji: "🎭", note: "Talks, showcases, performances and big campus moments.", story: "The auditorium is the campus stage: a place for presentations, events and sharing work with an audience. Your ideas deserve a room full of people." },
  { id: "student-services", name: "Student Services", x: 28, y: 58, emoji: "🏢", note: "A help desk for the practical side of student life.", story: "Student services represent the people and processes that help university life run smoothly. This is a demo location in the campus adventure, not a live AIU service portal." },
  { id: "sports", name: "Sports Hall", x: 28, y: 82, emoji: "🏀", note: "Move, play and reset between study sessions.", story: "AIU campus materials describe football, basketball, volleyball and tennis facilities, plus gym and dance spaces. This chapter is for practice, friendly matches and student tournaments." },
  { id: "residence", name: "Student Residence", x: 12, y: 62, emoji: "🏘️", note: "A little home base for campus life.", story: "A student residence is more than a building: it can become a place for friendships, routines and shared memories. This is a story-world location, not a representation of official AIU housing." },
];
