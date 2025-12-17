const BASE_URL = "http://localhost:5000/api";

/**
 * Client: fetch own feedback + leader suggestions
 */
export const getMyFeedback = async (userId) => {
  const res = await fetch(`${BASE_URL}/client-feedback/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch feedback");
  return res.json();
};
