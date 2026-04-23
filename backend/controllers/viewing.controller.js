import { parseViewingRequest, generateEmail } from "../services/ai/groq.service.js";
import { generateSlots } from "../services/scheduling/scheduler.service.js";

export const createViewingSlots = async (req, res, next) => {
  try {
    const { prompt } = req.body;

    const parsed = process.env.ENABLE_AI === "true"
      ? await parseViewingRequest(prompt)
      : { count: 3, dateRange: "next_week", timePreference: "evening" };

    const slots = generateSlots(parsed);

    const emails = await Promise.all(
      slots.map((slot) =>
        generateEmail({
          time: slot.time,
          location: "Dublin Property",
        })
      )
    );

    res.json({ parsed, slots, emails });
  } catch (err) {
    next(err);
  }
};