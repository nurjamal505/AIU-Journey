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
  characterStyle?: "girl" | "boy";
  internationalExperiences?: { kind: "exchange" | "dual-degree"; countryCode: string; countryName: string; institution: string; period: string }[];
};

export const students: Student[] = [
  {
    id: "230142008",
    name: "Nurjamal Osmonalieva",
    initials: "NO",
    program: "Чыгармачыл өндүрүштүн негиздери · Bachelor",
    faculty: "Faculty of Engineering and Informatics",
    semester: 7,
    characterStyle: "girl",
    internationalExperiences: [{ kind: "exchange", countryCode: "DE", countryName: "Германия", institution: "Hof University", period: "2025–2026" }],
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
      { id: "gamelab", title: "GameLab era", short: "Found your creative crew", description: "GameLab Club Member", date: "Mar–Jun 2025", status: "completed", detail: "You joined the GameLab community and explored creativity beyond the classroom.", x: 50, y: 18 },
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
  { id: "main", name: "Ala-Too International University · Main Block", x: 50, y: 51, emoji: "🏛️", note: "The central landmark and the beginning of your university chapter.", story: "Your AIU journey began with registration on 21 July 2023. This central campus landmark anchors the story. The campus is a stylized, research-informed game layout. Individual building footprints and internal paths are illustrative, not a surveyed architectural plan." },
  { id: "faculty", name: "Academic Blocks · Engineering & Informatics", x: 88, y: 33, emoji: "💻", note: "Academic buildings, computer labs and creative problem-solving.", story: "AIU's academic infrastructure includes teaching blocks, classrooms and computer laboratories. Your academic home is the Faculty of Engineering and Informatics, where creativity meets technology." },
  { id: "library", name: "University Library", x: 12, y: 33, emoji: "📚", note: "Reading rooms, research and a quiet place to focus.", story: "AIU materials describe a library with reading rooms and a large collection of printed and electronic resources. This chapter is for research, quiet study and connecting ideas." },
  { id: "gamelab", name: "GameLab & Computer Labs", x: 63, y: 33, emoji: "🎮", note: "Make something playful: design, code, prototype and test.", story: "In 2025, you were a GameLab Club member. This chapter celebrates game design, coding, prototyping and playtesting." },
  { id: "student", name: "Student Community Hub", x: 71, y: 51, emoji: "🧋", note: "Meet friends, find clubs and recharge between classes.", story: "AIU describes academic, cultural and sports clubs. This room celebrates meeting people, joining activities and finding your community." },
  { id: "garden", name: "Campus Garden", x: 62, y: 70, emoji: "🌷", note: "Green space and a tiny break between classes.", story: "A pause between chapters. Rest is part of a sustainable student life, not a bug in the schedule." },
  { id: "international", name: "International Office", x: 90, y: 51, emoji: "🌍", note: "Your window to international opportunities.", story: "One of your milestones is International Academic Mobility at Hof University in Germany during 2025–2026." },
  { id: "cafeteria", name: "Main Dining Hall", x: 85, y: 70, emoji: "🍜", note: "The main dining hall: lunch, warm tea and a break with friends.", story: "AIU campus information describes a main dining hall serving students at lunchtime. This illustrated interior is a game interpretation, not a live menu or exact floor plan." },
  { id: "canteen-winter", name: "Winter Canteen", x: 8, y: 87, emoji: "🥟", note: "One of the campus canteens described in university materials.", story: "AIU campus descriptions mention two canteens serving students in different seasons. This is an illustrative winter canteen location; its exact position has not been verified." },
  { id: "canteen-summer", name: "Summer Canteen", x: 92, y: 87, emoji: "🧋", note: "A casual snack stop for a sunny campus break.", story: "AIU campus descriptions mention two canteens. This is an illustrative summer canteen location; its exact position has not been verified." },
  { id: "arts", name: "Arts & Design Studio", x: 37, y: 33, emoji: "🎨", note: "Sketches, prototypes and creative experiments.", story: "A creative studio for sketching and prototyping. This is a story-world learning space, not a claim about a specific official room." },
  { id: "auditorium", name: "Conference & Event Hall", x: 38, y: 70, emoji: "🎭", note: "Talks, showcases, presentations and campus events.", story: "AIU campus materials describe conference and event facilities. This chapter is for presentations and sharing work with an audience." },
  { id: "student-services", name: "Student Services", x: 10, y: 51, emoji: "🏢", note: "A help desk for the practical side of student life.", story: "Student services represent the people and processes that help university life run smoothly. This is a demo location, not a live AIU service portal." },
  { id: "sports", name: "Sports Complex & Courts", x: 15, y: 70, emoji: "🏀", note: "Indoor sports hall and outdoor courts for games and movement.", story: "AIU materials describe indoor sports facilities and outdoor football, basketball, volleyball and tennis courts." },
  { id: "residence", name: "Student Residence · Story Area", x: 29, y: 51, emoji: "🏘️", note: "A story-world home base for campus life.", story: "A student residence is included as a fictional story location, not a verified representation of official AIU housing." },
  { id: "club-academic", name: "Academic Clubs & Research", x: 14, y: 14, emoji: "🔬", note: "Academic societies, research meetups and peer learning.", story: "AIU's student-life overview reports 12 academic clubs. This hub represents the academic-club category; individual club names and room assignments should be confirmed with the university." },
  { id: "club-culture", name: "Culture & Language Clubs", x: 38, y: 14, emoji: "🎭", note: "Culture, languages, performance and creative exchange.", story: "AIU's student-life overview reports 7 cultural clubs. This room is a category hub for cultural activities, not a verified list of club names." },
  { id: "club-sports", name: "Sports Clubs", x: 62, y: 14, emoji: "🏅", note: "Team sports, training and campus tournaments.", story: "AIU's student-life overview reports 7 sports clubs. The room represents the sports-club category; specific team names and schedules are illustrative." },
  { id: "student-council", name: "Student Council", x: 86, y: 14, emoji: "🤝", note: "Student representation, campus initiatives and events.", story: "AIU student-life coverage identifies the Student Council as an organizer of campus activities. This is an interactive story hub, not an official council office map." },
  { id: "extracurricular", name: "Center for Extracurricular Activities", x: 25, y: 87, emoji: "🎪", note: "Events, workshops and student activities.", story: "AIU campus coverage identifies the Center for Extracurricular Activities as a partner in student events. Exact room location is not publicly verified." },
  { id: "media-club", name: "Media & Creative Studio", x: 42, y: 87, emoji: "📸", note: "Photography, video, design and campus stories.", story: "A creative club space inspired by student media and event coverage. Its exact official club name and location need confirmation." },
  { id: "robotics-lab", name: "Robotics & Maker Lab", x: 58, y: 87, emoji: "🤖", note: "Prototypes, electronics and hands-on engineering.", story: "AIU reports computer laboratories and engineering study areas. This maker-room is an illustrative student project space, not a confirmed official lab name." },
  { id: "volunteer-club", name: "Volunteer & Community Club", x: 75, y: 87, emoji: "🌱", note: "Community projects, volunteering and campus initiatives.", story: "An illustrative community-service club hub. The university's published overview counts cultural, academic and sports clubs but does not provide a verified club-by-club directory here." },
];
