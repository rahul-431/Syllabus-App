interface ApiJson {
  reply?: string;
  error?: string;
  details?: string;
}

export async function parseApiResponse(response: Response): Promise<ApiJson> {
  const text = await response.text();

  if (!text.trim()) {
    throw new Error(
      "The AI server returned an empty response. Start the app with npm run dev (not vite alone) so /api/chat is available."
    );
  }

  try {
    return JSON.parse(text) as ApiJson;
  } catch {
    throw new Error(
      "Invalid response from the AI server. Make sure you started the app with npm run dev."
    );
  }
}
