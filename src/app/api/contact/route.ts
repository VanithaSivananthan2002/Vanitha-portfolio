import connectDB from "@/lib/mongodb";
import Contact from "@/models/Contact";

export async function POST(request: Request) {
  try {
    await connectDB();

    const body = await request.json();

    const { name, email, subject, message } = body;

    if (!name || !email || !message) {
      return Response.json(
        {
          success: false,
          message: "Name, email and message are required.",
        },
        { status: 400 }
      );
    }

    const contact = await Contact.create({
      name,
      email,
      subject: subject || "No Subject",
      message,
    });

    return Response.json({
      success: true,
      message: "Message saved successfully!",
      data: contact,
    });
  } catch (error) {
    console.error("Contact API Error:", error);

    return Response.json(
      {
        success: false,
        message: "Failed to save message.",
        error: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}