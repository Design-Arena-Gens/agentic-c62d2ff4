import { NextResponse } from "next/server";
import { getSupportReply } from "@/lib/responses";

export async function POST(request: Request) {
  try {
    const { question } = await request.json();

    const reply = getSupportReply(typeof question === "string" ? question : "");

    return NextResponse.json(reply);
  } catch (error) {
    console.error("Failed to process support request", error);
    return NextResponse.json(
      {
        heading: "Mercedes-Benz Assistance",
        body:
          "Our concierge team is momentarily unavailable. Please reach out through the official Mercedes-Benz contact channels for immediate assistance.",
        actions: [
          {
            label: "Contact Mercedes-Benz",
            description: "Speak directly with a Mercedes-Benz Customer Care representative.",
            href: "https://www.mercedes-benz.com/en/services/customer-support/",
          },
        ],
      },
      { status: 500 }
    );
  }
}

