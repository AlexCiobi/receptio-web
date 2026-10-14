/**
 * The events of a `text/event-stream` response, one parsed JSON object each.
 *
 * A frame can arrive split across two reads, so the text is buffered and only
 * what ends in a blank line is parsed; the tail waits for the next read. The
 * same rule as the website widget (recepta-api, app/static/widget.js).
 */
export async function* readEvents<T = Record<string, unknown>>(response: Response): AsyncGenerator<T> {
  if (!response.body) return;
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  while (true) {
    const { done, value } = await reader.read();
    buffer += done ? "" : decoder.decode(value, { stream: true });
    const frames = buffer.split("\n\n");
    buffer = done ? "" : (frames.pop() ?? "");
    for (const frame of frames) {
      const line = frame.split("\n").find((l) => l.startsWith("data:"));
      if (!line) continue;
      try {
        yield JSON.parse(line.slice(5)) as T;
      } catch {
        // A malformed frame is skipped, not fatal.
      }
    }
    if (done) return;
  }
}
