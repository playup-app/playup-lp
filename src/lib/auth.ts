import type { NextAuthOptions } from "next-auth";
import Google from "next-auth/providers/google";
import Facebook from "next-auth/providers/facebook";

export const authOptions: NextAuthOptions = {
  session: { strategy: "jwt" },
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID!,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
    }),
    Facebook({
      clientId: process.env.FACEBOOK_CLIENT_ID!,
      clientSecret: process.env.FACEBOOK_CLIENT_SECRET!,
    }),
  ],
  callbacks: {
    async jwt({ token, account, profile }: any) {
      if (account) {
        (token as any).provider = account.provider;
      }
      if (profile && typeof profile === "object") {
        const p = profile as Record<string, any>;
        token.name = p.name ?? token.name;
        token.picture = p.picture ?? token.picture;
      }
      return token;
    },
    async session({ session, token }: any) {
      if (session.user) {
        session.user.name = (token as any).name as string | null | undefined;
        session.user.image = (token as any).picture as string | null | undefined;
      }
      return session;
    },
  },
};
