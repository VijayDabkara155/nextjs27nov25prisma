import { prisma } from '@/lib/prisma';
// 1. Function defination
export async function GET(request) { // 2. Formal arguments

    const todos = await prisma.todo.findMany();
  // Every Function may return something
  return Response.json({ property: todos }); // 3. Return statement
}
