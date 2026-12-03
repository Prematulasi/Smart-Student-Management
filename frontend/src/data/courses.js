// Course catalog. `videoId` is the YouTube video that is played inside the course player.
export const COURSES = [
  {
    id: 1,
    title: "MERN Stack Development",
    trainer: "John Smith",
    lessons: 42,
    duration: "12 Weeks",
    category: "Web Development",
    videoId: "O3BUHwfHf84",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800",
  },
  {
    id: 2,
    title: "Java Full Stack",
    trainer: "David Wilson",
    lessons: 38,
    duration: "10 Weeks",
    category: "Programming",
    videoId: "5PdEmeopJVQ",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800",
  },
  {
    id: 3,
    title: "Data Structures & Algorithms",
    trainer: "Michael Scott",
    lessons: 30,
    duration: "8 Weeks",
    category: "Programming",
    videoId: "8hly31xKli0",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=800",
  },
  {
    id: 4,
    title: "Cloud Computing with AWS",
    trainer: "Robert James",
    lessons: 25,
    duration: "6 Weeks",
    category: "Cloud Computing",
    videoId: "3hLmDS179YE",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800",
  },
];

export const getCourse = (id) => COURSES.find((c) => c.id === Number(id));
