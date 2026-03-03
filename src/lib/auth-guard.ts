/**
 * Auth guard helpers — kiểm tra session, role trong API routes
 */
import { auth } from "auth"
import type { Session } from "next-auth"
import type { UserRole } from "@/lib/models"
import { unauthorized, forbidden } from "@/lib/api-response"
import type { NextResponse } from "next/server"
import type { ApiResponse } from "@/lib/api-response"

type SessionUser = {
  id: string
  role: UserRole
  email?: string
}

export type AuthGuardResult =
  | { ok: true; session: Session; user: SessionUser }
  | { ok: false; response: NextResponse<ApiResponse> }

/* =========================
   Base check
========================= */
async function getSessionUser(): Promise<AuthGuardResult> {
  const session = await auth()

  if (!session?.user) {
    return {
      ok: false,
      response: unauthorized("Bạn cần đăng nhập."),
    }
  }

  const user = session.user as SessionUser

  if (!user.id) {
    return {
      ok: false,
      response: unauthorized("Session không hợp lệ."),
    }
  }

  return { ok: true, session: session as Session, user }
}

/* =========================
   Require login
========================= */
export async function requireAuth(): Promise<AuthGuardResult> {
  return getSessionUser()
}

/* =========================
   Require specific role
========================= */
export async function requireRole(
  ...roles: UserRole[]
): Promise<AuthGuardResult> {
  const result = await getSessionUser()
  if (!result.ok) return result

  if (!roles.includes(result.user.role)) {
    return {
      ok: false,
      response: forbidden("Bạn không có quyền thực hiện thao tác này."),
    }
  }

  return result
}