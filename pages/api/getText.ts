import type { NextApiRequest, NextApiResponse } from "next";

export default function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // Exam-style texts with proper spaces
  const texts = [
    "India is known for its rich cultural heritage and diverse languages.",
    "The Constitution of India guarantees fundamental rights to all citizens.",
    "Mahatma Gandhi led India’s struggle for independence through non-violent methods.",
    "The Indian economy is diverse, with agriculture, industry, and services sectors.",
    "Yoga and meditation are widely practiced in India for mental and physical well-being.",
    "The Government of India conducts several competitive exams every year.",
    "Education and skill development are crucial for a prosperous nation.",
    "Science and technology play a vital role in modernizing India.",
    "The Indian judiciary ensures justice and equality under the law.",
    "Renewable energy sources are essential for sustainable development in India."
  ];

  // Pick a random text
  const randomText = texts[Math.floor(Math.random() * texts.length)];

  res.status(200).json({ text: randomText });
}
