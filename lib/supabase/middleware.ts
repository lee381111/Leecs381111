import { createServerClient } from "@supabase/ssr"
import { NextResponse, type NextRequest } from "next/server"

export async function updateSession(request: NextRequest) {
  console.log("[v0] updateSession: Start")

  try {
    let supabaseResponse = NextResponse.next({
      request,
    })

    const supabase = createServerClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          getAll() {
            return request.cookies.getAll()
          },
          setAll(cookiesToSet) {
            cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value))
            supabaseResponse = NextResponse.next({
              request,
            })
            cookiesToSet.forEach(({ name, value, options }) => supabaseResponse.cookies.set(name, value, options))
          },
        },
      },
    )

    console.log("[v0] updateSession: Getting user")
    const {
      data: { user },
    } = await supabase.auth.getUser()

    console.log("[v0] updateSession: User", user ? "found" : "not found")
    console.log("[v0] updateSession: Returning response")

    return supabaseResponse
  } catch (error) {
    console.error("[v0] updateSession: Error", error)
    return NextResponse.next({
      request,
    })
  }
}
