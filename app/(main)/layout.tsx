import { redirect } from "next/navigation";
import { MainLayout } from "@/components/layout/main-layout";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export default async function MainLayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createServerSupabaseClient();

  const {
    data: { session },
  } = await supabase.auth.getSession();

  if (!session) {
    redirect("/login");
  }

  return <MainLayout>{children}</MainLayout>;
}
