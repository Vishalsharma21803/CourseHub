export async function POST() {
  try {
    // Clear the authentication cookie
    return new Response(
      JSON.stringify({
        success: true,
        message: "Logout successful"
      }),
      {
        status: 200,
        headers: {
          "Set-Cookie": "token=; HttpOnly; Path=/; SameSite=Lax; Max-Age=0",
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Logout error:", error);
    return new Response(
      JSON.stringify({ error: "Internal server error" }),
      { status: 500 }
    );
  }
}
