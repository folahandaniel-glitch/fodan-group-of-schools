import { requireMe } from "@/lib/auth";
import { ChatApp } from "@/components/chat-app";

export const metadata = { title: "Messages" };
export const dynamic = "force-dynamic";

export default async function MessagesPage({ searchParams }: { searchParams: Promise<{ c?: string; m?: string }> }) {
  await requireMe();
  const sp = await searchParams;
  const uuid = (v?: string) => (v && /^[0-9a-f-]{36}$/i.test(v) ? v : undefined);
  return <ChatApp initialConversation={uuid(sp.c)} initialMessage={uuid(sp.m)} />;
}
