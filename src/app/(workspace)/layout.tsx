import { AppShell } from "@/components/app-shell";
import { AppStateProvider } from "@/lib/app-state";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  const aiMode = process.env.OPENAI_API_KEY ? "Live AI" : "Demo Mode";
  return <AppStateProvider><AppShell aiMode={aiMode}>{children}</AppShell></AppStateProvider>;
}
