import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { User } from '@/lib/models/User';
import bcrypt from 'bcryptjs';
import { login } from '@/lib/auth';

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 });
    }

    // Hardcoded Admin Override
    if (email === "admin" && password === "Vsaj@jln0") {
      await login({ id: "admin-id", email: "admin", role: "admin" });
      return NextResponse.json({ success: true, redirect: "/admin" });
    }

    try {
      await connectToDatabase();
    } catch (e) {
      console.error(e);
      // Wait, if no DB connection, they can still login as admin.
      return NextResponse.json({ error: "Database not connected. Contact Admin." }, { status: 500 });
    }
    
    const user = await User.findOne({ email });

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    await login({ id: user._id.toString(), email: user.email, role: user.role });
    return NextResponse.json({ success: true, redirect: "/dashboard" });
    
  } catch (error) {
    console.error("Login Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}
