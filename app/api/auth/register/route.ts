import { prisma } from "../../../../src/lib/db/prisma";
import { RegisterSchema } from "../../../../src/lib/validators/auth";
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
      RegisterSchema.safeParse(body);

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

    const {
      email,
      password,
      name,
    } = parsed.data;

    const existingUser =
      await prisma.user.findUnique({
        where: {
          email,
        },
      });

    if (existingUser) {
      return Response.json(
        {
          error:
            "User already exists",
        },
        {
          status: 409,
        }
      );
    }

    const hashedPassword =
      await bcrypt.hash(password, 12);

    const user =
      await prisma.user.create({
        data: {
          email,
          password:
            hashedPassword,
          name,
        },
      });

    return Response.json({
      id: user.id,
      email: user.email,
      name: user.name,
    });
  } catch (error) {
    console.error(error);

    return Response.json(
      {
        error:
          "Registration failed",
      },
      {
        status: 500,
      }
    );
  }
}