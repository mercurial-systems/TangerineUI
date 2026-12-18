const url = "https://api.groq.com/openai/v1/chat/completions";
function settings(key) {
  if (process.env.MODEL_URL && process.env.MODEL_ID)
    return {
      MODEL_URL: process.env.MODEL_URL,
      MODEL_ID: process.env.MODEL_ID,
      MODEL_KEY: process.env.MODEL_KEY,
      groq: false,
    };
  return {
    MODEL_URL: url,
    MODEL_ID: "openai/gpt-oss-120b",
    MODEL_KEY: key,
    groq: true,
  };
}
export function status(server, key = process.env.GROQ_API_KEY) {
  server.middlewares.use("/api/model-status", (_, res) => {
    const { groq, MODEL_KEY } = settings(key);
    res.setHeader("Content-Type", "application/json");
    res.setHeader("Cache-Control", "no-store");
    res.end(
      JSON.stringify({
        ready: groq ? !!MODEL_KEY : true,
        groq: groq && !!MODEL_KEY,
      }),
    );
  });
}
export function install(
  server,
  config,
  path = "/api/assistant",
  key = process.env.GROQ_API_KEY,
) {
  server.middlewares.use(path, async (req, res) => {
    function send(status, text) {
      res.writeHead(status, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      });
      res.end(text);
    }
    if (
      req.headers.origin &&
      req.headers.origin !== "http://" + req.headers.host &&
      req.headers.origin !== "https://" + req.headers.host
    )
      return send(403, "Invalid origin");
    if (
      req.method !== "POST" ||
      req.headers["content-type"] !== "application/json"
    )
      return send(403, "Invalid request");
    const { MODEL_URL, MODEL_ID, MODEL_KEY, groq } = settings(key);
    if (groq && !MODEL_KEY) return send(503, "Set GROQ_API_KEY on the server.");
    try {
      let raw = "";
      for await (const chunk of req.setEncoding("utf8")) {
        raw += chunk;
        if (raw.length > 40000) return send(413, "Shorten the input.");
      }
      const { text, messages } = JSON.parse(raw);
      const turns = Array.isArray(messages)
        ? messages
        : [{ role: "user", content: text }];
      if (
        !turns.length ||
        !turns.every(
          (x) =>
            x &&
            ["user", "assistant"].includes(x.role) &&
            typeof x.content === "string" &&
            x.content.trim(),
        )
      )
        return send(400, "Missing prompt");
      const controller = new AbortController();
      res.on("close", () => controller.abort());
      const input = [{ role: "system", content: config.instruction }, ...turns];
      const reply = await fetch(MODEL_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(MODEL_KEY ? { Authorization: "Bearer " + MODEL_KEY } : {}),
        },
        body: JSON.stringify({
          model: MODEL_ID,
          messages: input,
          stream: true,
          ...(groq
            ? { reasoning_effort: "low", include_reasoning: false }
            : {}),
        }),
        signal: AbortSignal.any([
          controller.signal,
          AbortSignal.timeout(60000),
        ]),
      });
      if (reply.status === 429)
        return send(
          429,
          "Model rate limit reached. Try again later or shorten your request.",
        );
      if (reply.status === 413)
        return send(
          413,
          "This prompt exceeds the provider’s token limit. Shorten it and retry.",
        );
      if (!reply.ok) return send(502, "Check the server model configuration.");
      if (groq) res.setHeader("X-Tangerine-Model", MODEL_ID);
      if (reply.headers.get("content-type")?.includes("application/json"))
        return send(200, (await reply.json()).choices[0].message.content);
      res.writeHead(200, {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      });
      let pending = "";
      for await (const chunk of reply.body.pipeThrough(
        new TextDecoderStream(),
      )) {
        const lines = (pending + chunk).split("\n");
        pending = lines.pop();
        for (const line of lines) {
          if (!line.startsWith("data:")) continue;
          const value = line.slice(5).trim();
          if (value === "[DONE]") return res.end();
          if (value) {
            const event = JSON.parse(value);
            if (event.error || event.choices?.[0]?.finish_reason === "length")
              throw Error("Incomplete generation");
            const content = event.choices?.[0]?.delta?.content;
            if (content) res.write(content);
          }
        }
      }
      if (pending.startsWith("data:")) {
        const value = pending.slice(5).trim();
        if (value && value !== "[DONE]")
          res.write(JSON.parse(value).choices?.[0]?.delta?.content || "");
      }
      res.end();
    } catch {
      if (!res.headersSent)
        send(502, "Model request failed. Check endpoint and credentials.");
      else res.destroy();
    }
  });
}
