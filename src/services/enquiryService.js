// Replace this demo adapter with an email, database, or WhatsApp integration when configured.
export async function submitAdmissionEnquiry(payload) {
  // Keep a real submission endpoint out of the frontend until one is supplied.
  void payload
  await new Promise((resolve) => window.setTimeout(resolve, 450))
  return { delivered: false, mode: 'demo' }
}
