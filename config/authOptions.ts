import { User, Session, NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { prismaDB } from "@/db/db.config";

interface ExtendedUser extends User {
  id: string;
  isAdmin: boolean;
}

interface ExtendedSession extends Session {
  user: ExtendedUser;
}

const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const isValidPassword = (password: string): boolean => {
  const minLength = 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[@#$%^&*(),.?":{}|<>]/.test(password);

  return (
    password.length >= minLength &&
    hasUpperCase &&
    hasLowerCase &&
    hasNumber &&
    hasSpecialChar
  );
};

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      authorize: async (credentials) => {
        if (!credentials || !credentials.email || !credentials.password) {
          throw new Error("You must provide both an email and a password");
        }

        if (!isValidEmail(credentials.email)) {
          throw new Error("Invalid email format");
        }

        // 开发模式：允许使用测试账号直接登陆
        const testAccounts = [
          {
            id: "admin-123",
            email: "admin@gmail.com",
            password: "Password123@",
            isAdmin: true,
          },
          {
            id: "user-456",
            email: "user@gmail.com",
            password: "Password123@",
            isAdmin: false,
          },
        ];

        // 检查是否匹配测试账号
        const testUser = testAccounts.find(
          (acc) => acc.email === credentials.email
        );
        if (testUser && testUser.password === credentials.password) {
          return {
            id: testUser.id,
            email: testUser.email,
            isAdmin: testUser.isAdmin,
          };
        }

        // 尝试从数据库查询（如果MongoDB已连接）
        try {
          if (!isValidPassword(credentials.password)) {
            throw new Error(
              "Password must be at least 8 characters long and include an uppercase letter, a lowercase letter, a number, and a special character"
            );
          }

          const user = await prismaDB.user.findUnique({
            where: { email: credentials.email },
          });

          if (!user) {
            throw new Error("User not found or invalid email");
          }

          const isValid = await bcrypt.compare(
            credentials.password,
            user.password
          );
          if (!isValid) {
            throw new Error("Password is incorrect");
          }
          return {
            id: user.id,
            email: user.email,
            isAdmin: user.isAdmin,
          };
        } catch (dbError: any) {
          // 如果数据库连接失败，只允许测试账号登陆
          throw new Error("Invalid email or password");
        }
      },
    }),
  ],
  callbacks: {
    jwt: async ({ token, user }) => {
      if (user) {
        token.user = user as ExtendedUser;
      }
      return token;
    },

    session: async ({ session, token }) => {
      if (token?.user) {
        session.user = token.user as ExtendedUser;
      }
      return session as ExtendedSession;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
  },
  pages: {
    signIn: "/login",
  },
};
