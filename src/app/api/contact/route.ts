// Placeholder until Resend + server-side validation are wired up.
export async function POST() {
  return Response.json({ error: "Contact delivery is not configured yet." }, { status: 501 });
}
