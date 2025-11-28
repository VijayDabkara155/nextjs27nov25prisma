// import area
import { prisma } from "@/lib/prisma";
import React from 'react'

export default async function page() {
  //prisma.model.method(actualArguments,...)
  let todoList = await prisma.todo.findMany();
  // return statement
  return (
    <>
        <h1>This is a example of server side component</h1>
        <ul>
            {
                todoList.map((cv,idx,arr)=>{
                    return (
                        <li key={idx}>{cv.title}</li>
                    )
                })
            }
        </ul>
    </>
  )
}
