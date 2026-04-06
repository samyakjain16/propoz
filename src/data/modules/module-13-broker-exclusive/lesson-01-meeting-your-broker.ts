import { Lesson } from "@/lib/types";

export const lesson01MeetingYourBroker: Lesson = {
  id: "lesson-01-meeting-your-broker",
  title: "Meeting Your Broker",
  description:
    "What to expect in your first broker session and how to get the most out of it.",
  questions: [
    {
      id: "q1-broker-role",
      type: "card-picker",
      xp: 20,
      scenario:
        "You're about to meet your mortgage broker for the first time. Which approach gets you the best outcome?",
      cards: [
        {
          title: "Come Prepared",
          icon: "📋",
          color: "#10B981",
          stats: [
            { label: "Bring payslips & bank statements", value: "✓" },
            { label: "Know your deposit amount", value: "✓" },
            { label: "Have questions ready", value: "✓" },
          ],
        },
        {
          title: "Wing It",
          icon: "🤷",
          color: "#94A3B8",
          stats: [
            { label: "Rely on broker to ask questions", value: "✓" },
            { label: "Bring documents later", value: "Later" },
            { label: "Session mostly intro only", value: "⚠️" },
          ],
        },
      ],
      correctIndex: 0,
      explanation:
        "Coming prepared with payslips, bank statements, and your deposit figures means your broker can assess your borrowing power immediately — often giving you a conditional pre-approval in the same session.",
    },
  ],
};
