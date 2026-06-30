export interface Book {
  id: string;
  title: string;
  author: string;
  category: string;
  description: string;
  coverUrl: string;
  rating: number;
  reviewCount: number;
  pages: number;
  language: string;
  publishedYear: number;
  available: boolean;
  downloadCount: number;
  content: string[];
}

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Bookmark {
  id: string;
  bookId: string;
  page: number;
  note?: string;
  createdAt: string;
}

export const categories = [
  "All",
  "Fiction",
  "Non-Fiction",
  "Science",
  "Technology",
  "Philosophy",
  "History",
  "Biography",
  "Self-Help",
  "Fantasy",
];

export const books: Book[] = [
  {
    id: "1",
    title: "The Art of Programming",
    author: "Donald Knuth",
    category: "Technology",
    description: "A comprehensive guide to the fundamental algorithms and data structures that form the backbone of modern computing. This masterpiece covers everything from basic sorting algorithms to complex graph theory, providing both theoretical foundations and practical implementations.",
    coverUrl: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=600&fit=crop",
    rating: 4.9,
    reviewCount: 2847,
    pages: 672,
    language: "English",
    publishedYear: 2023,
    available: true,
    downloadCount: 15420,
    content: [
      "Chapter 1: Introduction to Algorithms\n\nAlgorithms are the heart of computer science. They are step-by-step procedures for solving problems and performing computations. Understanding algorithms is essential for any programmer who wants to write efficient, elegant code.\n\nIn this chapter, we will explore the fundamental concepts that underpin all algorithmic thinking. We'll start with basic definitions and move on to more complex ideas about efficiency and correctness.",
      "Chapter 2: Data Structures\n\nData structures are ways of organizing and storing data so that it can be accessed and modified efficiently. The choice of data structure can have a significant impact on the performance of an algorithm.\n\nWe will cover arrays, linked lists, stacks, queues, trees, and graphs. Each structure has its own strengths and weaknesses, and knowing when to use each is a crucial skill.",
      "Chapter 3: Sorting and Searching\n\nSorting and searching are among the most fundamental operations in computer science. Efficient sorting algorithms can dramatically improve the performance of applications that need to organize data.\n\nWe'll examine bubble sort, merge sort, quicksort, and binary search, analyzing their time and space complexity.",
      "Chapter 4: Graph Algorithms\n\nGraphs are powerful data structures that can represent many real-world problems, from social networks to transportation systems. Understanding graph algorithms opens up a world of possibilities.\n\nTopics include depth-first search, breadth-first search, Dijkstra's algorithm, and minimum spanning trees.",
      "Chapter 5: Dynamic Programming\n\nDynamic programming is a powerful technique for solving complex problems by breaking them down into simpler subproblems. It's used in optimization, sequence alignment, and many other areas.\n\nWe'll learn how to identify problems that can be solved with dynamic programming and how to design efficient solutions.",
    ],
  },
  {
    id: "2",
    title: "Whispers of the Cosmos",
    author: "Elena Vance",
    category: "Science",
    description: "Journey through the mysteries of the universe in this captivating exploration of astrophysics and cosmology. From black holes to dark matter, discover the secrets that lie beyond our atmosphere.",
    coverUrl: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    rating: 4.7,
    reviewCount: 1923,
    pages: 456,
    language: "English",
    publishedYear: 2024,
    available: true,
    downloadCount: 8934,
    content: [
      "Prologue: Looking Up\n\nSince the dawn of humanity, we have looked up at the night sky with wonder. The stars have guided travelers, inspired poets, and sparked the imagination of scientists. Today, we continue that ancient tradition, but with powerful telescopes and sophisticated instruments.\n\nThis book is an invitation to explore the cosmos, from our own solar system to the farthest reaches of the observable universe.",
      "Chapter 1: Our Solar System\n\nOur cosmic neighborhood is more diverse and fascinating than early astronomers could have imagined. Eight planets, countless moons, asteroids, and comets all orbit our sun.\n\nWe'll explore each planet in detail, from the scorching surface of Mercury to the icy plains of Pluto.",
      "Chapter 2: Stars and Their Life Cycles\n\nStars are born in vast clouds of gas and dust, live for millions or billions of years, and die in spectacular explosions or quiet fades. Understanding stellar evolution helps us understand our own origins.\n\nThe elements that make up our bodies were forged in the hearts of stars that died long before our sun was born.",
      "Chapter 3: Black Holes\n\nBlack holes are among the most mysterious objects in the universe. With gravity so strong that nothing, not even light, can escape, they warp space and time in ways that challenge our understanding.\n\nWe'll explore what happens at the event horizon and what lies beyond.",
      "Chapter 4: The Expanding Universe\n\nThe universe is not static—it's expanding. This discovery revolutionized our understanding of cosmic history and destiny.\n\nFrom the Big Bang to the eventual heat death, we'll trace the story of our universe.",
    ],
  },
  {
    id: "3",
    title: "The Silent Mind",
    author: "Marcus Wei",
    category: "Philosophy",
    description: "An exploration of consciousness, meditation, and the nature of reality through the lens of both Eastern philosophy and modern neuroscience. Find inner peace and understanding.",
    coverUrl: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    rating: 4.8,
    reviewCount: 3156,
    pages: 324,
    language: "English",
    publishedYear: 2023,
    available: true,
    downloadCount: 12567,
    content: [
      "Introduction: The Quest for Stillness\n\nIn our modern world of constant stimulation, the quiet mind has become a rare treasure. Yet it is in silence that we find our deepest insights and most profound peace.\n\nThis book is a guide to cultivating inner stillness, drawing on ancient wisdom and contemporary science.",
      "Chapter 1: The Nature of Mind\n\nWhat is consciousness? This question has puzzled philosophers for millennia and continues to challenge neuroscientists today.\n\nWe'll explore different perspectives on the mind, from Buddhist psychology to cognitive science.",
      "Chapter 2: The Practice of Meditation\n\nMeditation is not about stopping thoughts—it's about changing our relationship to them. With regular practice, we can develop greater awareness, clarity, and equanimity.\n\nWe'll learn several meditation techniques, from breath awareness to loving-kindness practice.",
      "Chapter 3: Mindfulness in Daily Life\n\nThe benefits of meditation extend far beyond the cushion. Mindfulness can transform how we eat, work, communicate, and relate to others.\n\nWe'll explore practical ways to bring awareness into every moment.",
      "Chapter 4: The Science of Contemplation\n\nModern neuroscience has validated many claims made by contemplatives for thousands of years. Brain imaging studies show that meditation changes both the structure and function of the brain.\n\nWe'll review the latest research on the benefits of contemplative practice.",
    ],
  },
  {
    id: "4",
    title: "Kingdoms of Sand",
    author: "Sarah Mitchell",
    category: "Fantasy",
    description: "In a world where magic flows through ancient bloodlines and empires rise and fall with the desert winds, one young scribe discovers a secret that could reshape the balance of power forever.",
    coverUrl: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    rating: 4.6,
    reviewCount: 5621,
    pages: 528,
    language: "English",
    publishedYear: 2024,
    available: true,
    downloadCount: 23456,
    content: [
      "Prologue: The Prophecy\n\nThe sands remember everything. They remember the great empires that rose and fell, the heroes who fought and died, the secrets buried beneath the endless dunes.\n\nAnd they remember the prophecy—the words spoken by the last Oracle before she turned to dust.",
      "Chapter 1: The Scribe's Burden\n\nKira had always known she was different. While other children played in the market squares, she spent her days in the dusty archives, copying ancient texts she couldn't understand.\n\nBut understanding would come—sooner than she expected, and at a terrible price.",
      "Chapter 2: The City of Glass\n\nThe capital city of Solara was a marvel of magical engineering. Towers of crystallized sand rose hundreds of feet into the air, catching the light and casting rainbow shadows across the streets below.\n\nKira had never seen anything like it—but she had dreamed of it, many times.",
      "Chapter 3: The Order of the Veil\n\nThe monks who guarded the ancient library were sworn to silence, but their eyes spoke volumes. They knew why Kira had come, even if she didn't.\n\nThe truth she sought was buried deep—but not deep enough.",
      "Chapter 4: Awakening\n\nThe first time Kira touched the forbidden scroll, she felt the magic surge through her veins like liquid fire. The words on the page rearranged themselves, speaking directly to her mind.\n\nShe understood, now. She understood everything.",
    ],
  },
  {
    id: "5",
    title: "Digital Fortress",
    author: "James Chen",
    category: "Technology",
    description: "A comprehensive guide to cybersecurity in the modern age. Learn how to protect yourself and your organization from digital threats, from basic password hygiene to advanced encryption techniques.",
    coverUrl: "https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400&h=600&fit=crop",
    rating: 4.5,
    reviewCount: 1876,
    pages: 412,
    language: "English",
    publishedYear: 2024,
    available: true,
    downloadCount: 7823,
    content: [
      "Introduction: The Digital Battlefield\n\nEvery day, billions of attacks are launched against computers and networks around the world. Most are automated, probing for weaknesses. Some are targeted, sophisticated, and devastating.\n\nThis book will teach you how to defend against both.",
      "Chapter 1: Understanding Threats\n\nBefore you can defend against an attack, you need to understand how attackers think. We'll explore the motivations, methods, and tools of cybercriminals.\n\nFrom script kiddies to nation-state actors, the threat landscape is diverse and constantly evolving.",
      "Chapter 2: Security Fundamentals\n\nGood security starts with the basics: strong passwords, regular updates, and awareness of social engineering. These simple practices can prevent the majority of attacks.\n\nWe'll cover the essential practices that everyone should follow.",
      "Chapter 3: Encryption\n\nEncryption is the foundation of modern security. It protects our communications, our data, and our identities.\n\nWe'll explore symmetric and asymmetric encryption, hashing, and digital signatures.",
      "Chapter 4: Network Security\n\nNetworks are the highways of the digital world—and like highways, they need to be protected. Firewalls, intrusion detection systems, and VPNs are essential tools.\n\nWe'll learn how to design and implement secure network architectures.",
    ],
  },
  {
    id: "6",
    title: "The Last Lighthouse",
    author: "Emma Roberts",
    category: "Fiction",
    description: "A haunting tale of love, loss, and redemption set on a remote island off the coast of Maine. When a young woman inherits her grandmother's lighthouse, she discovers secrets that have been buried for generations.",
    coverUrl: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop",
    rating: 4.8,
    reviewCount: 4532,
    pages: 386,
    language: "English",
    publishedYear: 2023,
    available: true,
    downloadCount: 19234,
    content: [
      "Chapter 1: The Inheritance\n\nThe letter arrived on a Tuesday, unremarkable except for the return address: Keeper's Point, Maine. Clara hadn't heard that name in twenty years—not since her grandmother's funeral.\n\nBut here it was, summoning her back to the place she had tried so hard to forget.",
      "Chapter 2: The Island\n\nThe ferry ride to the island took three hours, long enough for Clara to reconsider a dozen times. The lighthouse rose from the fog like a ghost, its white tower streaked with salt and time.\n\nNo one had lived here for two decades. No one was supposed to.",
      "Chapter 3: The Keeper's Log\n\nIn the dusty keeper's quarters, Clara found her grandmother's journals—decades of meticulous records about weather, ships, and something else. Something that made no sense.\n\nThe entries spoke of lights in the water, of voices in the fog, of visitors who came and went without boats.",
      "Chapter 4: The Storm\n\nThe hurricane came without warning, cutting off all contact with the mainland. Alone in the lighthouse, Clara heard sounds she couldn't explain.\n\nAnd then she saw them—the figures in the water, walking toward the shore.",
      "Chapter 5: The Truth\n\nThe lighthouse wasn't built to guide ships. Clara understood that now. It was built to guard something—something ancient, something dangerous, something that her family had watched over for generations.\n\nAnd now, the duty was hers.",
    ],
  },
  {
    id: "7",
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self-Help",
    description: "Transform your life one small habit at a time. This groundbreaking book reveals how tiny changes can lead to remarkable results, backed by scientific research and practical strategies.",
    coverUrl: "https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=600&fit=crop",
    rating: 4.9,
    reviewCount: 8934,
    pages: 298,
    language: "English",
    publishedYear: 2022,
    available: true,
    downloadCount: 45678,
    content: [
      "Introduction: The Power of Tiny Gains\n\nIf you get one percent better each day for one year, you'll end up thirty-seven times better by the time you're done. This is the power of atomic habits—small, incremental improvements that compound over time.\n\nThis book will show you exactly how to build good habits and break bad ones.",
      "Chapter 1: The Surprising Power of Habits\n\nHabits are the compound interest of self-improvement. The same way that money multiplies through compound interest, the effects of your habits multiply as you repeat them.\n\nSmall changes often appear to make no difference until you cross a critical threshold.",
      "Chapter 2: How Habits Shape Your Identity\n\nThe most effective way to change your habits is to focus not on what you want to achieve, but on who you wish to become.\n\nYour identity emerges out of your habits. Every action is a vote for the type of person you wish to become.",
      "Chapter 3: The Four Laws of Behavior Change\n\nEvery habit can be broken down into a feedback loop: cue, craving, response, and reward. Understanding this loop is the key to creating good habits and breaking bad ones.\n\nWe'll explore the four laws that govern habit formation.",
      "Chapter 4: Make It Obvious\n\nThe first law of behavior change is to make the cue obvious. You don't need motivation—you need clarity.\n\nHabit stacking, environmental design, and implementation intentions are powerful tools for making good behaviors more obvious.",
    ],
  },
  {
    id: "8",
    title: "The Code of Kings",
    author: "Michael Stone",
    category: "History",
    description: "Explore the rise and fall of ancient empires through the codes of law that governed them. From Hammurabi to Justinian, discover how legal systems shaped civilizations.",
    coverUrl: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=600&fit=crop",
    rating: 4.4,
    reviewCount: 1234,
    pages: 534,
    language: "English",
    publishedYear: 2023,
    available: true,
    downloadCount: 6543,
    content: [
      "Introduction: Law and Civilization\n\nEvery great civilization has been built on a foundation of law. From the earliest written codes to modern constitutions, legal systems have defined how societies organize themselves and resolve disputes.\n\nThis book traces the evolution of law through history.",
      "Chapter 1: The Code of Hammurabi\n\nCarved into a black stone pillar nearly four thousand years ago, the Code of Hammurabi is one of the oldest deciphered writings of significant length in the world.\n\nIts principles of justice—and its harsh punishments—reveal much about ancient Babylonian society.",
      "Chapter 2: Roman Law\n\nThe Romans created a legal system so sophisticated that it forms the basis of law in much of the Western world today. From the Twelve Tables to the Corpus Juris Civilis, Roman law evolved over a thousand years.\n\nWe'll explore how Roman legal concepts still influence modern courts.",
      "Chapter 3: The Magna Carta\n\nIn 1215, a group of rebellious barons forced King John to sign a document that would change the course of history. The Magna Carta established the principle that no one, not even the king, was above the law.\n\nIts influence extends to constitutions around the world.",
      "Chapter 4: The Rights of Man\n\nThe Enlightenment brought new ideas about natural rights, equality, and the social contract. These ideas found expression in revolutionary documents like the Declaration of Independence and the French Declaration of the Rights of Man.\n\nWe'll explore how these documents shaped modern democracy.",
    ],
  },
];

export const reviews: Review[] = [
  {
    id: "1",
    bookId: "1",
    userId: "u1",
    userName: "Alex Thompson",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Alex",
    rating: 5,
    comment: "An absolute masterpiece for anyone serious about programming. The explanations are clear, and the examples are practical. This book changed how I think about code.",
    date: "2024-01-15",
  },
  {
    id: "2",
    bookId: "1",
    userId: "u2",
    userName: "Sarah Kim",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah",
    rating: 5,
    comment: "I've read many programming books, but this one stands out. The depth of knowledge combined with accessible writing makes it perfect for both beginners and experts.",
    date: "2024-02-20",
  },
  {
    id: "3",
    bookId: "2",
    userId: "u3",
    userName: "Michael Chen",
    userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Michael",
    rating: 4,
    comment: "A beautiful journey through the cosmos. Some sections are quite technical, but overall it's an engaging read that makes complex concepts accessible.",
    date: "2024-01-28",
  },
];
