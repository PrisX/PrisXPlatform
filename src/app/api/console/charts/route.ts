import { createJob, serializeJob } from "@/lib/jobs";
import {
  apiBase,
  audioFrom,
  chartsFrom,
  consoleUserId,
  controlsFrom,
  handle,
  json,
  readForm,
  seedFrom,
  textFrom,
} from "../shared";

/**
 * POST /api/console/charts: create a chart job from the Playground. Same multipart fields as
 * POST /v1/charts (audio, charts or difficulty/level, title, artist, model, rerank, controls, seed),
 * authenticated by the session, and recorded without an API key. Responds 202 with the chart object.
 *
 * A route handler rather than a server action: server actions cap request bodies at 1 MB.
 */
export async function POST(request: Request) {
  return handle(async () => {
    const userId = await consoleUserId();
    const form = await readForm(request);
    const job = await createJob({
      userId,
      apiKeyId: null,
      file: audioFrom(form),
      title: textFrom(form, "title"),
      artist: textFrom(form, "artist"),
      model: textFrom(form, "model"),
      rerank: textFrom(form, "rerank"),
      charts: chartsFrom(form),
      controls: controlsFrom(form),
      seed: seedFrom(form),
    });
    return json(serializeJob(job, apiBase()), 202);
  });
}
