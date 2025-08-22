import {connectDB } from "@/app/api/db/db.js";
import { Users } from "@/app/api/models/user.model";
import bcrypt from "bcrypt";
import {NextResponse} from "next/server";
import jwt from "jsonwebtoken";


export async function POST(request) {
    const { email, password } = await request.json()

    if(!email || !password){
        return NextResponse.json(
            {message: "Email and password are required"},
            {status: 400}
        )
    }

    await connectDB()

    const user = Users.findOne({ email })

     const isPasswordValid = await bcrypt.compare(password, user.password)

     if(!isPasswordValid) {
        return new Response(
            JSON.stringify({ success: false, message: "Invalidcredentials" }),
            { status: 401, headers: { "Content-Type": "application/json" } }
        )
     }

    if (!user) {
        return new Response(
            JSON.stringify({ success: false, message: "Invalidcredentials" }),
            { status: 401, headers: { "Content-Type": "application/json" } }
        )
    }

    const token ="fake-jwt-token"

    return new Response(
        JSON.stringify({ success: true, token }),
        { status: 200, headers: { "Content-Type": "application/json" } }
    )
}


