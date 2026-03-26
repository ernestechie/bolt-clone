import { neon } from "@neondatabase/serverless";

const databaseURL = process.env.DATABASE_URL!;

export async function POST(request: Request) {
  const sql = neon(databaseURL); // Exposes the SQL neon query function;

  try {
    const { firstName, lastName, email, clerkId } = await request.json();

    if (!firstName || !lastName || !email || !clerkId) {
      return Response.json({ error: "Missing required fields", status: 400 });
    }

    const response = await sql`
      INSERT INTO users (
        "first_name",
        "last_name",
        "email",
        "clerk_id"
      )
      VALUES (
        ${firstName},
        ${lastName},
        ${email},
        ${clerkId}
      )
    `;

    return new Response(JSON.stringify(response), {
      status: 201,
      statusText: "User created successfully",
    });
    // const posts = await sql("SELECT * FROM posts");
  } catch (err) {
    console.error(err);
    return Response.json({
      status: 500,
      error: err,
    });
  }
}
