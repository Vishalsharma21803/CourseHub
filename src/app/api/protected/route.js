import { getUserFromRequest } from "@/lib/auth";

export async function GET(request) {
  try {
    const user = getUserFromRequest(request);

    return new Response(
      JSON.stringify({
        success: true,
        user,
        message: "Protected route accessed",
      }),
      { status: 200 }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({ error: "Unauthorized", details: err.message }),
      { status: 401 }
    );
  }
}
