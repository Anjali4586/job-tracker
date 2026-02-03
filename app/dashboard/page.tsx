

import { getSession } from "@/lib/auth/auth";
import connectDB from "@/lib/db";
import { board } from "@/lib/models";
import { redirect } from "next/navigation";
import KanbanBoard from  "../../components/Kanban-board";
import { Suspense } from "react";
import { headers } from "next/headers";

async function getBoard(userId: string) {
  "use cache";

  await connectDB();

  const boardDoc = await board.findOne({
    userId: userId,
    name: "Job Hunt",
  }).populate({
    path: "columns",
    populate: {
      path: "jobApplications",
    },
  });

  if (!boardDoc) return null;

  const boards = JSON.parse(JSON.stringify(boardDoc));

  return boards;
}

async function DashboardPage() {
 
  //  const h = await headers();  
   const session = await getSession(
    // new Headers(h)                         // ✅ convert
  );

  const board = await getBoard(session?.user.id ?? "");

  if (!session?.user) {
    redirect("/sign-in");
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container mx-auto p-6">
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-black">Job Hunt</h1>
          <p className="text-gray-600">Track your job applications</p>
        </div>
        <KanbanBoard board={board} userId={session.user.id} />
      </div>
    </div>
  );
}

export default async function Dashboard() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <DashboardPage />
    </Suspense>
  );
}