
import { auth } from "@/lib/auth";
import DashboardClientPage from "./dashboard-client";
import { redirect } from "next/navigation";
import { headers } from "next/headers";

export default async function DashboardPage() {

  const session = await auth.api.getSession({
    headers: await headers()
  });

  if(!session){
    redirect('/auth')
  }
  return <DashboardClientPage session={session}/>;
}
