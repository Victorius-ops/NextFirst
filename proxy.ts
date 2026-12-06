import { auth } from "@/auth";
import { NextResponse } from "next/server";

export const proxy = auth((request) => {
    if (!request.auth) {
        return NextResponse.redirect(
            new URL("/", request.url)
        )
    }
    return NextResponse.next()
})

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/profile/:path*",
        "/tasks/:path*",
        "/users/:path*"
    ]
}