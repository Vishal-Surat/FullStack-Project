const BASE_URL = "http://localhost:5000/api";

/**
 * Leader: fetch all client feedbacks
 */
export const getAllFeedbacks = async () => {
  const res = await fetch(`${BASE_URL}/leader/feedbacks`);
  if (!res.ok) throw new Error("Failed to fetch feedbacks");
  return res.json();
};

/**
 * Leader: fetch single client feedback
 */
export const getFeedbackById = async (id) => {
  const res = await fetch(`${BASE_URL}/leader/feedbacks/${id}`);
  if (!res.ok) throw new Error("Failed to fetch feedback");
  return res.json();
};
