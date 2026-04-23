import dayjs from "dayjs";

export const generateSlots = ({ count, dateRange, timePreference }) => {
  const slots = [];

  let base =
    dateRange === "next_week"
      ? dayjs().add(1, "week").startOf("week")
      : dayjs().startOf("week");

  let hourMap = {
    morning: 10,
    afternoon: 14,
    evening: 18,
  };

  for (let i = 0; i < count; i++) {
    slots.push({
      id: `slot_${i}`,
      time: base.add(i, "day").hour(hourMap[timePreference]).toISOString(),
    });
  }

  return slots;
};