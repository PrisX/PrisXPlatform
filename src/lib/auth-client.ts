"use client";

import { createAuthClient } from "better-auth/react";

/** Same-origin client: the console and /api/auth are served from the same host. */
export const authClient = createAuthClient();

export const { signIn, signOut, useSession } = authClient;
