import { Module } from "@/lib/types";
import { lesson01MeetingYourBroker } from "./lesson-01-meeting-your-broker";
import { lesson02HiddenDeal } from "./lesson-02-hidden-deal";

export const module13: Module = {
  id: "module-13",
  number: 13,
  title: "The Final Destination",
  description:
    "Exclusive content for members ready to take their next step into property ownership.",
  icon: "Handshake",
  color: "#F59E0B",
  gradient: "from-amber-500 to-orange-500",
  image: "/module_background_img/module13.png",
  free: true, // TODO: revert to false before prod
  exclusive: true,
  lessons: [lesson01MeetingYourBroker, lesson02HiddenDeal],
};
