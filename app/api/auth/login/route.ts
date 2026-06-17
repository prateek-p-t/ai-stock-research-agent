import { prisma } from "../../../../src/lib/db/prisma";
import { LoginSchema } from "../../../../src/lib/validators/auth";
import { checkRateLimit } from "../../../../src/lib/check-rate-limit";

import bcrypt from "bcryptjs";

export async function POST(request: Request) {
  try {
    const rateLimitResponse =
      await checkRateLimit(request);

    if (rateLimitResponse) {
      return rateLimitResponse;
    }

    const body = await request.json();

    const parsed =
      LoginSchema.safeParse(body);

    if (!parsed.success) {
      return Response.json(
        {
          error: "Invalid input",
        },
        {
          status: 400,
        }
      );
    }

    const { email, password } =
      parsed.data;

    const user =
      await prisma.user.findUnique({
        where: { email },
        select: {
          id: true,
          email: true,
          name: true,
          password: true,
        },
      });

    if (!user) {
      return Response.json(
        {
          error:
            "Invalid credentials",
        },
        {
          status: 401,
        }
      );
    }

    const validPassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (!validPassword) {
      return Response.json(
        {
          error:
            "Invalid credentials",
        },
        {
          status: 401,
        }
      );
    }

    return Response.json({
      success: true,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
      },
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error: "Login failed",
      },
      {
        status: 500,
      }
    );
  }
}