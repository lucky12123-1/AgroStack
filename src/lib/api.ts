const WAITLIST_API_URL = import.meta.env.VITE_WAITLIST_API_URL;

export interface WaitlistData {
  name?: string;
  email: string;
  interest: string;
}

export async function submitWaitlist(data: WaitlistData): Promise<{ success: boolean; message: string }> {
  if (!WAITLIST_API_URL) {
    // Simulate success with a short delay
    await new Promise((resolve) => setTimeout(resolve, 1200));
    return { success: true, message: 'You have been added to the waitlist!' };
  }

  const response = await fetch(WAITLIST_API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Something went wrong. Please try again.');
  }

  return response.json();
}
