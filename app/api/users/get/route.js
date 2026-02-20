import { NextResponse } from "next/server";
import { connectionToDatabase } from "@/lib/mongoose";
import User from "@/models/User";

export async function GET(req) {
  try {
    await connectionToDatabase();

    const users = await User.find(); // fetch all records

    return NextResponse.json(
      { message: "Data fetched successfully", data: users },
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(
      { message: "Error fetching data", error: error.message },
      { status: 500 }
    );
  }
}
