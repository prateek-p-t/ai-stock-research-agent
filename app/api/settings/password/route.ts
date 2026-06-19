import bcrypt from "bcryptjs";
import { prisma } from "../../../../src/lib/db/prisma";
import { authOptions } from "../../../../src/lib/auth";
import { getServerSession } from "next-auth";

export async function PUT(request:Request){

  const session=await getServerSession(authOptions);

  if(!session?.user?.email){

    return Response.json(
      {error:"Unauthorized"},
      {status:401}
    );

  }

  const body=await request.json();

  const user=await prisma.user.findUnique({

    where:{
      email:session.user.email
    }

  });

  if(!user){

    return Response.json(
      {error:"User not found"},
      {status:404}
    );

  }

  const valid=await bcrypt.compare(
    body.currentPassword,
    user.password
  );

  if(!valid){

    return Response.json(
      {
        error:"Current password incorrect"
      },
      {
        status:400
      }
    );

  }

  const hashed=await bcrypt.hash(
    body.newPassword,
    10
  );

  await prisma.user.update({

    where:{
      email:user.email
    },

    data:{
      password:hashed
    }

  });

  return Response.json({
    success:true
  });

}