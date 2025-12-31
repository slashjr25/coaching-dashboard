import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { headers } from "next/headers";
import { hash } from "bcrypt"; // Note: better-auth usually handles this, but since we are manually updating, we might need a way to hash if better-auth doesn't expose a utility. Wait, better-auth doesn't use bcrypt by default potentially? It depends on config.
// Actually, better-auth handles password hashing internally. We should use better-auth's API to change password if possible.
// However, direct DB update requires hashing.
// Let's assume for now we use authClient on frontend for password change if available, OR we implement a simple update here assuming standard bcrypt/argon2 if we knew the algo.
// BUT! better-auth usually has a 'change-password' endpoint.
// Let's check if we can simply use better-auth client for password.
// If the user wants a custom profile page, we might just update Name and Email here. Password change is security sensitive.
// better-auth documentation says `authClient.changePassword`.
// So for password, we will use the client SDK in the UI.
// valid? Yes.
// So this API will only handle Name and Email updates which might be simpler via Prisma if consistent with better-auth.

export async function PATCH(req: Request) {
  try {
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { name, email } = body;

    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and Email are required" },
        { status: 400 }
      );
    }

    // Check if email is taken by another user
    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser && existingUser.id !== session.user.id) {
      return NextResponse.json(
        { error: "Email already in use" },
        { status: 400 }
      );
    }

    const updatedUser = await prisma.user.update({
      where: { id: session.user.id },
      data: {
        name,
        email,
      },
    });

    return NextResponse.json(updatedUser);
  } catch (error) {
    console.error("Error updating profile:", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
