/**
 * Placeholder image transform service.
 * In the original `.temp` project this called Gemini. Here we keep the
 * signature and return the input image so the UI flow and errors work
 * without requiring an API key or extra deps.
 */
export const transformImage = async (
  base64Image: string,
  prompt: string
): Promise<string> => {
  // If you later want to wire a real API, use NEXT_PUBLIC_GEMINI_API_KEY
  const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (!apiKey) {
    // Mirror the original error message to guide configuration
    throw new Error("API Key is missing. Please configure NEXT_PUBLIC_GEMINI_API_KEY.");
  }

  // TODO: replace this mock with a real API call.
  // For now we just echo the original image back after a short delay to
  // simulate work.
  await new Promise((resolve) => setTimeout(resolve, 1200));
  return base64Image;
};
