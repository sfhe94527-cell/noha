export default {
  async fetch(request, env) {
    const cors = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    };
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: cors });
    }
    if (request.method === "GET") {
      return Response.json({ status: "Noha is alive" }, { headers: cors });
    }
    try {
      const { message } = await request.json();
      const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + env.GROQ_API_KEY,
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: "You are Noha, a warm and helpful AI assistant. Reply in the same language the user writes in." },
            { role: "user", content: message },
          ],
        }),
      });
      const data = await res.json();
      const reply = data?.choices?.[0]?.message?.content || "Sorry, I could not reply.";
      return Response.json({ reply }, { headers: cors });
    } catch (e) {
      return Response.json({ error: String(e) }, { status: 500, headers: cors });
    }
  },
};
