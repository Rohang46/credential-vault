import { NextResponse } from "next/server";
import { connectionToDatabase } from "@/lib/mongoose";
import User from "@/models/User";

export async function GET(req) {
  try {
    await connectionToDatabase();

    const { searchParams } = new URL(req.url);
    const projectName = searchParams.get("projectName");

    if (!projectName) {
      return NextResponse.json(
        { message: "projectName is required" },
        { status: 400 }
      );
    }

    const userData = await User.findOne({ projectName });

    if (!userData) {
      return NextResponse.json(
        { message: "Project not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { message: "Data fetched successfully", data: userData },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching data", error: error.message },
      { status: 500 }
    );
  }
}
