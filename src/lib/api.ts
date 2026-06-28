interface ApiJson {
  reply?: string;
  error?: string;
  details?: string;
}

export async function parseApiResponse(response: Response): Promise<ApiJson> {
  const text = await response.text();

  if (!text.trim()) {
    throw new Error(
      "The AI server returned an empty response. Locally, run npm run dev; on Vercel, check that GEMINI_API_KEY is set and redeploy."
    );
  }

  try {
    return JSON.parse(text) as ApiJson;
  } catch {
    throw new Error(
      "The AI server returned an invalid response. If deployed on Vercel, ensure GEMINI_API_KEY is set and /api/chat is configured as a serverless function."
    );
  }
}
