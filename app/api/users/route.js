import { connectionToDatabase } from "@/lib/mongoose";
import User from "@/models/User";
import { NextResponse } from "next/server";

export async function POST(request) {
  try {
    await connectionToDatabase();

    const { projectName, controlRoomUrl, username, password } =
      await request.json();

    const newUser = new User({
      projectName,
      controlRoomUrl,
      username,
      passwordEncrypted: password,
    });

    await newUser.save();

    return NextResponse.json(newUser, { status: 201 });
  } catch (err) {
    console.log(err);
    return NextResponse.json(
      { message: "Error", error: err.message },
      { status: 500 }
    );
  }
}
