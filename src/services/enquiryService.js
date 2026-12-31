const API_URL = process.env.NEXT_PUBLIC_API_URL;

const ENQUIRY_ENDPOINT = `${API_URL}/enquiries`;

export const submitEnquiry = async (formData) => {
  if (!API_URL) {
    throw new Error("API URL is not configured.");
  }

  const response = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: formData.name.trim(),
      email: formData.email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    }),
    cache: "no-store",
  });

  const result = await response.json();

  if (!response.ok || result.success === false) {
    throw new Error(
      result.message || "Unable to submit your enquiry. Please try again.",
    );
  }

  return result;
};
