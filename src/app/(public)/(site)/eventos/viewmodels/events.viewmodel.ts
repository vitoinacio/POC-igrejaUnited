import { schedules } from "@/constants/schedules";
import { scheduleImages, otherEvents } from "../events.data";

export function getEventsViewModel() {
  return {
    otherEvents,
    schedules: schedules.map((schedule, index) => ({
      ...schedule,
      label: `${schedule.day} · ${schedule.time}`,
      image: scheduleImages[index],
    })),
  };
}
